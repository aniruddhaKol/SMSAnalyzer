# Release builds are not debuggable. Use -DebugBuild for USB/WebView debugging on a test phone.
param([switch]$DebugBuild, [switch]$Bundle)
$ErrorActionPreference = 'Stop'
$version = '0.2.23'
$apkName = if ($DebugBuild) { "smsanalyzer-v$version-debug.apk" } else { "smsanalyzer-v$version.apk" }
$debugArgs = @(); if ($DebugBuild) { $debugArgs = @('--debug-mode') }
# Author: Aniruddha DuttaChowdhury · ADChowdhury
$sdkTask = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
if ($env:ANDROID_HOME) { $sdkTask = $env:ANDROID_HOME }
$buildToolsTask = Join-Path $sdkTask 'build-tools\36.0.0'
$jdkTask = 'C:\jdk-27'
$env:JAVA_HOME = $jdkTask
$env:SKIP_JDK_VERSION_CHECK = '1'
$env:JAVA_OPTS = '--enable-native-access=ALL-UNNAMED'
function CheckBuild([string]$step) { if ($LASTEXITCODE -ne 0) { throw "$step failed ($LASTEXITCODE)" } }

# Every build is also copied to releases\latest\ under a fixed name (version removed),
# so install commands never change. Versioned folders stay as they are.
function Publish-Latest([string]$file) {
    $latest = Join-Path $PSScriptRoot 'releases\latest'
    New-Item -ItemType Directory -Force -Path $latest | Out-Null
    $fixed = (Split-Path $file -Leaf) -replace '-v\d+(\.\d+)*', ''
    Copy-Item -Force -LiteralPath $file -Destination (Join-Path $latest $fixed)
    Write-Host "Latest: $(Join-Path $latest $fixed)"
}
Push-Location $PSScriptRoot
try {
 Copy-Item -Path (Join-Path $PSScriptRoot '..\ui\*') -Destination (Join-Path $PSScriptRoot 'assets\ui') -Recurse -Force
 New-Item -ItemType Directory -Force -Path work\classes,work\dex,signing,"releases\v$version" | Out-Null
 # Passwords live in signing\signing.properties (gitignored), never in this script.
 $props = 'signing\signing.properties'
 if (!(Test-Path -LiteralPath $props)) { throw "Missing $props (storePassword=..., keyPassword=...)" }
 $sp = ConvertFrom-StringData (Get-Content -Raw -LiteralPath $props)
 $storePass = $sp.storePassword; $keyPass = $sp.keyPassword
 if (!(Test-Path -LiteralPath 'signing\smsanalyzer-review.keystore')) {
  & "$jdkTask\bin\keytool.exe" -genkeypair -keystore 'signing\smsanalyzer-review.keystore' -alias smsanalyzer-review -keyalg RSA -keysize 2048 -validity 10000 -storepass $storePass -keypass $keyPass -dname 'CN=Aniruddha DuttaChowdhury, OU=ADChowdhury, O=ADChowdhury, C=IN'
  CheckBuild 'Create review signing key'
 }
 if ($Bundle) {
  # AAB: aapt2 owns the resource IDs, so R.java comes from the same link step.
  Remove-Item -Recurse -Force work\aab -ErrorAction SilentlyContinue
  New-Item -ItemType Directory -Force -Path work\aab\module | Out-Null
  & "$buildToolsTask\aapt2.exe" compile --dir res -o work\aab\res.zip
  CheckBuild 'Compile resources (aapt2)'
  & "$buildToolsTask\aapt2.exe" link --proto-format -o work\aab\proto.apk -I "$sdkTask\platforms\android-36\android.jar" --manifest AndroidManifest.xml -A assets --java src --auto-add-overlay work\aab\res.zip
  CheckBuild 'Link resources (aapt2)'
 } else {
  & "$buildToolsTask\aapt.exe" package -f -m -M AndroidManifest.xml -I "$sdkTask\platforms\android-36\android.jar" -S res -J src
  CheckBuild 'Generate resources'
 }
 & "$jdkTask\bin\javac.exe" --release 8 -classpath "$sdkTask\platforms\android-36\android.jar" -d work\classes (Get-ChildItem -LiteralPath src -Recurse -Filter '*.java' | ForEach-Object FullName)
 CheckBuild 'Compile Java'
 & "$buildToolsTask\d8.bat" --lib "$sdkTask\platforms\android-36\android.jar" --min-api 26 --output work\dex (Get-ChildItem -LiteralPath work\classes -Recurse -Filter '*.class' | ForEach-Object FullName)
 CheckBuild 'Compile DEX'
 if ($Bundle) {
  $aabName = "smsanalyzer-v$version.aab"
  $mod = 'work\aab\module'
  Push-Location $mod
  try { & "$jdkTask\bin\jar.exe" xf ..\proto.apk; CheckBuild 'Unpack proto APK' } finally { Pop-Location }
  New-Item -ItemType Directory -Force -Path "$mod\manifest","$mod\dex" | Out-Null
  Move-Item -Force "$mod\AndroidManifest.xml" "$mod\manifest\AndroidManifest.xml"
  Copy-Item work\dex\classes.dex "$mod\dex\classes.dex"
  & "$jdkTask\bin\jar.exe" cMf work\aab\base.zip -C $mod .
  CheckBuild 'Zip base module'
  Remove-Item -Force "releases\v$version\$aabName" -ErrorAction SilentlyContinue
  & "$jdkTask\bin\java.exe" -jar 'C:\workspace\tools\bundletool\bundletool-all-1.18.3.jar' build-bundle --modules=work\aab\base.zip --output="releases\v$version\$aabName"
  CheckBuild 'Build bundle'
  & "$jdkTask\bin\jarsigner.exe" -keystore signing\smsanalyzer-review.keystore -storepass $storePass -keypass $keyPass -sigalg SHA256withRSA -digestalg SHA-256 "releases\v$version\$aabName" smsanalyzer-review | Out-Null
  CheckBuild 'Sign bundle'
  & "$jdkTask\bin\jarsigner.exe" -verify "releases\v$version\$aabName"
  CheckBuild 'Verify bundle'
  Publish-Latest "releases\v$version\$aabName"
  return
 }
 & "$buildToolsTask\aapt.exe" package -f @debugArgs -M AndroidManifest.xml -I "$sdkTask\platforms\android-36\android.jar" -S res -A assets -F work\unsigned.apk
 CheckBuild 'Package APK'
 Push-Location work\dex
 try { & "$buildToolsTask\aapt.exe" add -f '..\unsigned.apk' classes.dex; CheckBuild 'Add DEX' } finally { Pop-Location }
 & "$buildToolsTask\zipalign.exe" -f -p 4 work\unsigned.apk work\aligned.apk
 CheckBuild 'Align APK'
 & "$buildToolsTask\apksigner.bat" sign --ks signing\smsanalyzer-review.keystore --ks-key-alias smsanalyzer-review --ks-pass "pass:$storePass" --key-pass "pass:$keyPass" --out "releases\v$version\$apkName" work\aligned.apk
 CheckBuild 'Sign APK'
 & "$buildToolsTask\apksigner.bat" verify --verbose --print-certs "releases\v$version\$apkName"
 CheckBuild 'Verify APK'
 Publish-Latest "releases\v$version\$apkName"
} finally { Pop-Location }










