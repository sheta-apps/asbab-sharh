#!/bin/bash
set -e
BT="$ANDROID_HOME/build-tools/33.0.2"
PLAT="$ANDROID_HOME/platforms/android-33/android.jar"
ROOT="$(pwd)"
mkdir -p apk/app/src/main/java/com/sheta/asbab apk/app/src/main/res/values
cp MainActivity.java KeepAliveService.java apk/app/src/main/java/com/sheta/asbab/
cp AndroidManifest.xml apk/app/src/main/AndroidManifest.xml
cp strings.xml apk/app/src/main/res/values/strings.xml
for d in mdpi:48 hdpi:72 xhdpi:96 xxhdpi:144 xxxhdpi:192; do
  D="apk/app/src/main/res/mipmap-${d%%:*}"; S="${d##*:}"
  mkdir -p "$D"
  convert -size "${S}x${S}" xc:'#12446f' -fill '#f59e0b' -draw "polygon $((S/2)),$((S/6)) $((S*5/6)),$((S/2)) $((S/2)),$((S*5/6)) $((S/6)),$((S/2))" "$D/ic_launcher.png"
done
mkdir -p apk/app/src/main/assets/www
rsync -a --exclude '.git' --exclude 'apk' --exclude '.github' --exclude ci --exclude "*.java" --exclude "*.sh" --exclude keystore.jks ./ apk/app/src/main/assets/www/
cd apk
rm -rf build && mkdir -p build/compiled build/classes build/gen
"$BT/aapt2" compile --dir app/src/main/res -o build/compiled/res.zip
"$BT/aapt2" link -o build/base.apk -I "$PLAT" --manifest app/src/main/AndroidManifest.xml -A app/src/main/assets --java build/gen build/compiled/res.zip --min-sdk-version 23 --target-sdk-version 33 --version-code 1 --version-name 1.0
javac -source 8 -target 8 -classpath "$PLAT" -d build/classes $(find build/gen app/src/main/java -name '*.java')
"$BT/d8" --lib "$PLAT" --min-api 23 --output build $(find build/classes -name '*.class')
(cd build && zip -q -j base.apk classes.dex)
"$BT/zipalign" -f 4 build/base.apk build/aligned.apk
"$BT/apksigner" sign --ks "$ROOT/keystore.jks" --ks-pass pass:asbab123 --key-pass pass:asbab123 --out build/asbab.apk build/aligned.apk
"$BT/apksigner" verify build/asbab.apk
ls -lh build/asbab.apk
