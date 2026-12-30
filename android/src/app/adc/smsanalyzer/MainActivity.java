package app.adc.smsanalyzer;

import android.app.Activity;
import android.os.Bundle;
import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.provider.Settings;
import android.webkit.*;
import org.json.*;

/** Author: Aniruddha DuttaChowdhury · ADChowdhury */
public class MainActivity extends Activity {
 private WebView web;
 private volatile boolean reading;
 // Bump only when parsing/classification semantics change, not for UI-only releases.
 private static final String ANALYSIS_VERSION="0.2.25.2";
 private SmsArchive archive;
 private CatalogueStore catalogue;
 @Override public void onCreate(Bundle b) {
  super.onCreate(b);
  archive=new SmsArchive(this);
  catalogue=new CatalogueStore(this);
  if(android.os.Build.VERSION.SDK_INT>=30)getWindow().setDecorFitsSystemWindows(true);
  getWindow().setStatusBarColor(0xff000000); getWindow().setNavigationBarColor(0xff000000);
  web=new WebView(this); setContentView(web);
  if(android.os.Build.VERSION.SDK_INT>=35){
   // Android 15+ draws edge to edge; keep content clear of system bars, cutouts and keyboard, with black behind the bars.
   getWindow().getDecorView().setBackgroundColor(0xff000000);
   findViewById(android.R.id.content).setOnApplyWindowInsetsListener((v,i)->{android.graphics.Insets s=i.getInsets(android.view.WindowInsets.Type.systemBars()|android.view.WindowInsets.Type.displayCutout()|android.view.WindowInsets.Type.ime());v.setPadding(s.left,s.top,s.right,s.bottom);return android.view.WindowInsets.CONSUMED;});
  }
  if(android.os.Build.VERSION.SDK_INT>=33){
   // Target 36: Android 16 no longer calls onBackPressed.
   getOnBackInvokedDispatcher().registerOnBackInvokedCallback(android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT,this::handleBack);
  }
  web.getSettings().setJavaScriptEnabled(true);
  web.getSettings().setAllowFileAccess(true);
  web.getSettings().setAllowContentAccess(false);
  web.getSettings().setAllowFileAccessFromFileURLs(false);
  web.getSettings().setAllowUniversalAccessFromFileURLs(false);
  // WebView DevTools exposes loaded SMS; allow it only in -DebugBuild APKs.
  WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags&android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE)!=0);
  web.addJavascriptInterface(new Bridge(),"Android");
  web.setWebViewClient(new WebViewClient(){
   @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest request){Uri uri=request.getUrl();if(!"https".equals(uri.getScheme())||!"appassets.androidplatform.net".equals(uri.getHost()))return null;String path=uri.getPath();if(path==null||!path.startsWith("/assets/ui/")||path.contains(".."))return new WebResourceResponse("text/plain","UTF-8",new java.io.ByteArrayInputStream(new byte[0]));try{String asset=path.substring("/assets/".length()),mime=asset.endsWith(".js")?"text/javascript":asset.endsWith(".css")?"text/css":asset.endsWith(".html")?"text/html":asset.endsWith(".svg")?"image/svg+xml":asset.endsWith(".gif")?"image/gif":asset.endsWith(".png")?"image/png":asset.endsWith(".ttf")?"font/ttf":asset.endsWith(".json")?"application/json":"application/octet-stream";return new WebResourceResponse(mime,"UTF-8",getAssets().open(asset));}catch(java.io.IOException e){return new WebResourceResponse("text/plain","UTF-8",new java.io.ByteArrayInputStream(new byte[0]));}}

   @Override public void onPageFinished(WebView v,String url){syncViewport();}
   @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r){
    Uri u=r.getUrl(); String s=u.getScheme();if("appassets.androidplatform.net".equals(u.getHost()))return false;
    if ("https".equals(s)||"mailto".equals(s)||"tel".equals(s)) {
     try { startActivity(new Intent("mailto".equals(s)?Intent.ACTION_SENDTO:"tel".equals(s)?Intent.ACTION_DIAL:Intent.ACTION_VIEW,u)); } catch(Exception e) { notifyError("No app available to open this link."); }
    }
    return true;
   }
  });
  web.addOnLayoutChangeListener((v,l,t,r,bottom,oldL,oldT,oldR,oldB)->syncViewport());
  web.loadUrl("https://appassets.androidplatform.net/assets/ui/index.html");
  // A transaction notification captured while the app is open refreshes the screen at once.
  NotificationCapture.liveListener = () -> runOnUiThread(() -> {
      if (started) {
          loadSms(true);
      }
  });
 }
 @Override protected void onDestroy() {
     NotificationCapture.liveListener = null;
     super.onDestroy();
 }
 /** True once the page has asked for its first load; native results cannot be delivered before that. */
 private volatile boolean started;
 /** Reads and clears the flag set by NotificationCapture when it stores a new transaction notification. */
 private boolean takePendingNotifications() {
     android.content.SharedPreferences prefs = getSharedPreferences("settings", 0);
     if (prefs.getBoolean(NotificationCapture.PREFS_PENDING, false) == false) {
         return false;
     }
     prefs.edit().putBoolean(NotificationCapture.PREFS_PENDING, false).commit();
     return true;
 }
 private boolean pendingNotifications() {
     return getSharedPreferences("settings", 0).getBoolean(NotificationCapture.PREFS_PENDING, false);
 }
 private boolean notificationAccessAllowed() {
     String enabled = Settings.Secure.getString(getContentResolver(), "enabled_notification_listeners");
     android.content.ComponentName own = new android.content.ComponentName(this, NotificationCapture.class);
     return enabled != null && (enabled.contains(own.flattenToString()) || enabled.contains(own.flattenToShortString()));
 }
 private void openNotificationAccess() {
     android.content.ComponentName own = new android.content.ComponentName(this, NotificationCapture.class);
     try {
         if (android.os.Build.VERSION.SDK_INT >= 30) {
             Intent detail = new Intent(Settings.ACTION_NOTIFICATION_LISTENER_DETAIL_SETTINGS);
             detail.putExtra(Settings.EXTRA_NOTIFICATION_LISTENER_COMPONENT_NAME, own.flattenToString());
             startActivity(detail);
             return;
         }
     } catch (Exception ignored) {
         // Some devices lack the detail page; fall back to the list below.
     }
     try {
         startActivity(new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS));
     } catch (Exception e) {
         notifyError("Notification access settings are not available on this phone.");
     }
 }
 private void syncViewport(){
  if(web==null||web.getHeight()<=0)return;
  float height=web.getHeight()/getResources().getDisplayMetrics().density;
  web.evaluateJavascript("document.documentElement&&document.documentElement.style.setProperty('--app-height','"+height+"px')",null);
 }
 /** The readable version prefix lets a stale snapshot be reused only by the same analysis version. */
 private String signature(String revision,String training,String version) throws Exception {return ANALYSIS_VERSION+":"+archive.analysisSignature(revision,training,version);}
 private boolean allowed(){return checkSelfPermission(Manifest.permission.READ_SMS)==PackageManager.PERMISSION_GRANTED;}
 private void notifyError(String s){runOnUiThread(()->web.evaluateJavascript("window.nativeError("+JSONObject.quote(s)+")",null));}
 private void loadSms(){loadSms(false);}
 private void loadSms(boolean startup){
  syncCatalogue();
  if(reading)return; reading=true;
  final boolean notified=takePendingNotifications();
  new Thread(()->{
   long started=android.os.SystemClock.elapsedRealtime();JSONArray data=new JSONArray();
   try{

    long[] marker=archive.readMarker();long scanStarted=System.currentTimeMillis(),highestId=marker[0];
    boolean canRead=allowed();
    if(canRead){
     String selection=marker[1]==0?null:"_id > ? OR date >= ?";
     String[] args=marker[1]==0?null:new String[]{String.valueOf(marker[0]),String.valueOf(Math.max(0,marker[1]-5000))};
     try(Cursor c=getContentResolver().query(Uri.parse("content://sms/inbox"),new String[]{"_id","address","body","date"},selection,args,"_id ASC")){
      if(c==null)throw new IllegalStateException("SMS provider unavailable");
      while(c.moveToNext()){
       JSONObject m=new JSONObject();long inboxId=c.getLong(0);highestId=Math.max(highestId,inboxId);
       m.put("id",inboxId);m.put("sender",c.isNull(1)?"Unknown":c.getString(1));m.put("body",c.isNull(2)?"":c.getString(2));m.put("date",c.getLong(3));data.put(m);
      }
     }
    }
    int added=canRead?archive.mergeNew(data,highestId,scanStarted):0;
    // A running WebView already has its results. Do not revisit archived SMS.
    if(marker[1]>0&&added==0&&!startup&&!notified){
     JSONObject meta=new JSONObject().put("unchanged",true).put("added",0).put("loadMs",android.os.SystemClock.elapsedRealtime()-started);
     runOnUiThread(()->web.evaluateJavascript("window.nativeInboxUnchanged("+meta.toString()+")",null));return;
    }
    String revision=archive.readMarkerRevision();if(revision==null)revision=archive.revision();
    String training=getSharedPreferences("settings",0).getString("training",""),catalogueRevision=catalogue.revision(),version=ANALYSIS_VERSION+"|"+catalogueRevision;
    long readStarted=android.os.SystemClock.elapsedRealtime();
    JSONObject snapshot=null;boolean stale=false;int[] sinceCache={0};String analysis="null";
    try{
     snapshot=archive.readAnalysis(signature(revision,training,version));
     if(snapshot==null){
      // Show the previous analysis at once and let the page re-analyse in the background.
      JSONObject previous=archive.readLatestAnalysis(ANALYSIS_VERSION+":");JSONArray merged=previous==null?null:archive.mergeSnapshot(previous.getJSONArray("raw"),sinceCache);
      if(merged!=null){snapshot=previous;data=merged;stale=true;}
     }
     if(snapshot!=null){
      if(!stale)data=snapshot.getJSONArray("raw");
      analysis=snapshot.getJSONArray("analysed").toString();
     }
    }catch(OutOfMemoryError tooLarge){
     // A saved analysis too large for this device's memory must not crash every launch: drop it and analyse afresh.
     snapshot=null;stale=false;sinceCache[0]=0;analysis="null";data=null;
     archive.clearAnalysis();
    }
    if(snapshot==null)data=archive.readAll();
    android.util.Log.i("SMSAnalyzerLoad","archiveReadMs="+(android.os.SystemClock.elapsedRealtime()-readStarted)+" cache="+(snapshot==null?"none":stale?"stale":"hit")+" sinceCache="+sinceCache[0]+" count="+data.length());
    String result=data.toString();JSONObject meta=new JSONObject();meta.put("catalogueRevision",catalogueRevision);meta.put("loadMs",android.os.SystemClock.elapsedRealtime()-started);meta.put("archiveRevision",revision);meta.put("cacheHit",snapshot!=null&&!stale);meta.put("stale",stale);meta.put("sinceCache",sinceCache[0]);meta.put("count",data.length());meta.put("added",added);meta.put("retention","indefinite");meta.put("encrypted",false);String summary=meta.toString();
    final String cachedAnalysis=analysis;runOnUiThread(()->web.evaluateJavascript("window.nativeMessages("+result+","+summary+","+cachedAnalysis+")",value->android.util.Log.i("SMSAnalyzerLoad","fullHomeReadyMs="+(android.os.SystemClock.elapsedRealtime()-started))));
    convertArchiveOnce();
   }catch(Exception e){notifyError("Could not load the SMS archive. Your stored messages were kept. Check available device storage and try again.");}
   finally{
       reading=false;
       // A notification stored during this read is shown by one more load.
       if(pendingNotifications())runOnUiThread(()->loadSms(true));
   }
  }).start();
 }
 private boolean converting;
 /** One-time background conversion of rows encrypted by earlier versions; Home is already on screen. */
 private synchronized void convertArchiveOnce(){
  if(converting)return;converting=true;
  new Thread(()->{long t=android.os.SystemClock.elapsedRealtime();int total=0;try{Thread.sleep(3000);for(int n;(n=archive.convertToPlain(250))>0;)total+=n;}catch(Exception ignored){/* Remaining rows stay readable and convert on a later start. */}
   if(total>0)android.util.Log.i("SMSAnalyzerLoad","convertedToPlain="+total+" ms="+(android.os.SystemClock.elapsedRealtime()-t));}).start();
 }
 private void syncCatalogue(){
  if(!catalogue.beginSync())return;
  new Thread(()->{try{String updated=catalogue.sync();if(updated!=null)runOnUiThread(()->web.evaluateJavascript("window.nativeCatalogueUpdated && window.nativeCatalogueUpdated("+updated+")",null));}catch(Exception ignored){/* Silent offline fallback. */}finally{catalogue.endSync();}}).start();
 }
 public class Bridge {
  @JavascriptInterface public String getCatalogue(){return catalogue.read();}
  @JavascriptInterface public void startup(){started=true;runOnUiThread(()->loadSms(true));}
  @JavascriptInterface public boolean hasNotificationAccess(){return notificationAccessAllowed();}
  @JavascriptInterface public void notificationAccess(){runOnUiThread(MainActivity.this::openNotificationAccess);}
  @JavascriptInterface public void saveAnalysisCache(String revision,String json){if(json==null||json.length()>16777216)return;final String training=getSharedPreferences("settings",0).getString("training","");new Thread(()->{try{if(!revision.equals(archive.revision()))return;String catalogueVersion=new JSONObject(json).optString("catalogueRevision","0");if(!catalogueVersion.equals(catalogue.revision()))return;String version=ANALYSIS_VERSION+"|"+catalogueVersion;archive.saveAnalysis(signature(revision,training,version),json);}catch(Exception ignored){/* Optional cache cannot prevent SMS loading. */}}).start();}

  @JavascriptInterface public boolean copySms(String text){if(text==null)return false;try{android.content.ClipboardManager clipboard=(android.content.ClipboardManager)getSystemService(CLIPBOARD_SERVICE);clipboard.setPrimaryClip(android.content.ClipData.newPlainText("SMS",text));return true;}catch(Exception e){return false;}}
  @JavascriptInterface public String getTraining(){return getSharedPreferences("settings",0).getString("training","");}
  @JavascriptInterface public void saveTrainingAsync(int id,String json){new Thread(()->{boolean saved=false;if(json!=null&&json.length()<=524288){try{new JSONObject(json);saved=getSharedPreferences("settings",0).edit().putString("training",json).commit();}catch(Exception ignored){}}final boolean ok=saved;runOnUiThread(()->web.evaluateJavascript("window.nativeTrainingSaved("+id+","+ok+")",null));}).start();}
  @JavascriptInterface public boolean saveTraining(String json){if(json==null||json.length()>524288)return false;try{new JSONObject(json);return getSharedPreferences("settings",0).edit().putString("training",json).commit();}catch(Exception e){return false;}}

  @JavascriptInterface public boolean hasPermission(){return allowed();}
  @JavascriptInterface public void requestSms(){runOnUiThread(()->{if(allowed())loadSms();else requestPermissions(new String[]{Manifest.permission.READ_SMS},7);});}
  @JavascriptInterface public boolean smsBlocked(){return !allowed()&&getSharedPreferences("settings",0).getBoolean("smsBlocked",false);}
  @JavascriptInterface public void refresh(){runOnUiThread(()->loadSms());}
  @JavascriptInterface public String getPreferences(){return getSharedPreferences("settings",0).getString("ui","{}");}
  @JavascriptInterface public void savePreferences(String json){if(json.length()<4096)getSharedPreferences("settings",0).edit().putString("ui",json).apply();}
  @JavascriptInterface public void appSettings(){runOnUiThread(()->startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,Uri.parse("package:"+getPackageName()))));}
 }
 @Override public void onRequestPermissionsResult(int r,String[] p,int[] g){super.onRequestPermissionsResult(r,p,g);if(r==7){boolean blocked=!allowed()&&!shouldShowRequestPermissionRationale(Manifest.permission.READ_SMS);getSharedPreferences("settings",0).edit().putBoolean("smsBlocked",blocked).apply();if(allowed())loadSms();else notifyError(blocked?"SMS access is off. Tap Open settings and allow SMS.":"SMS access is needed to analyse your messages.");}}
 @Override public void onBackPressed(){handleBack();}
 private void handleBack(){web.evaluateJavascript("window.goBack ? window.goBack() : false",result->{if("false".equals(result))finish();});}
 @Override protected void onResume(){
     super.onResume();
     if(web!=null)web.evaluateJavascript("window.checkAccess && window.checkAccess()",null);
     if(started&&pendingNotifications())loadSms(true);
 }
}

