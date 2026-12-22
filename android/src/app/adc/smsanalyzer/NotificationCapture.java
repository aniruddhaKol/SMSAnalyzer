package app.adc.smsanalyzer;

import android.app.Notification;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;
import java.util.regex.Pattern;
import org.json.JSONObject;

/**
 * Reads every posted notification and keeps only those that look like a money transaction.
 * Nothing else is stored. Kept rows join the SMS archive and are parsed like SMS; the analysis
 * then drops a notification when an SMS (or an earlier notification) reports the same transaction.
 */
public class NotificationCapture extends NotificationListenerService {

    static final String PREFS_PENDING = "notificationsPending";

    private static final Pattern AMOUNT = Pattern.compile(
        "(?:₹|\\bRs\\.?|\\bINR)\\s*[0-9][0-9,]*(?:\\.[0-9]{1,2})?",
        Pattern.CASE_INSENSITIVE
    );

    private static final Pattern MONEY_VERB = Pattern.compile(
        "\\b(?:debited|credited|paid|spent|sent|received|withdrawn|transferred|deducted|refunded|deposited)\\b",
        Pattern.CASE_INSENSITIVE
    );

    /** Set while the app is open so a captured transaction refreshes the screen at once. */
    static volatile Runnable liveListener;

    private SmsArchive archive;

    @Override
    public void onCreate() {
        super.onCreate();
        archive = new SmsArchive(this);
    }

    @Override
    public void onNotificationPosted(StatusBarNotification sbn) {
        try {
            capture(sbn);
        } catch (Exception ignored) {
            // A notification that cannot be read is skipped; it never affects the posting app.
        }
    }

    private void capture(StatusBarNotification sbn) throws Exception {
        if (getPackageName().equals(sbn.getPackageName())) {
            return;
        }
        Notification n = sbn.getNotification();
        if (n == null || (n.flags & Notification.FLAG_GROUP_SUMMARY) != 0) {
            return;
        }
        Bundle extras = n.extras;
        if (extras == null) {
            return;
        }
        String title = text(extras.getCharSequence(Notification.EXTRA_TITLE));
        String body = text(extras.getCharSequence(Notification.EXTRA_BIG_TEXT));
        if (body.isEmpty()) {
            body = text(extras.getCharSequence(Notification.EXTRA_TEXT));
        }
        if (body.isEmpty()) {
            return;
        }
        if (AMOUNT.matcher(body).find() == false || MONEY_VERB.matcher(body).find() == false) {
            return;
        }
        String appLabel = appLabel(sbn.getPackageName());
        JSONObject m = new JSONObject();
        m.put("id", "n:" + sbn.getPackageName());
        m.put("notificationKey", sbn.getKey());
        m.put("channel", "notification");
        m.put("app", sbn.getPackageName());
        m.put("appLabel", appLabel);
        m.put("sender", title.isEmpty() ? appLabel : title);
        m.put("body", body);
        m.put("date", sbn.getPostTime());
        if (archive.addNotification(m)) {
            getSharedPreferences("settings", 0).edit().putBoolean(PREFS_PENDING, true).apply();
            Runnable listener = liveListener;
            if (listener != null) {
                listener.run();
            }
        }
    }

    private String appLabel(String pkg) {
        try {
            PackageManager pm = getPackageManager();
            return String.valueOf(pm.getApplicationLabel(pm.getApplicationInfo(pkg, 0)));
        } catch (Exception e) {
            return pkg;
        }
    }

    private static String text(CharSequence value) {
        return value == null ? "" : value.toString().trim();
    }
}
