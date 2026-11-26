# Pishpirik për Android (Google Play)

Aplikacion Android i vërtetë (Java, pa librari të jashtme). Loja është **brenda aplikacionit**
(`app/src/main/assets/www/index.html`, e njëjta lojë si web-i dhe TV-ja), hapet nga adresa e sigurt
`https://appassets.androidplatform.net/`, punon pa internet kundër kompjuterit dhe online përdor të njëjtin
Firebase → crossplay me web-in, telefonat dhe TV-të LG.

## Si del skedari .aab (në kompjuterin me Android Studio)
1. Hape këtë dosje në **Android Studio** (File → Open → dosja `android`), kliko **Trust Project**
   dhe prit sa të mbarojë “Gradle sync” herën e parë (shkarkon veglat, disa minuta).
2. Mbylle Android Studio-n (ose jo) dhe bëj **dy-klik `build-aab.bat`**.
3. Kur shkruan `GATI`, skedari **`Pishpirik-1.0.0.aab`** është në këtë dosje — ai ngarkohet në Google Play.

(Rruga tjetër brenda Android Studio: Terminal → `.\gradlew bundleRelease` →
`app\build\outputs\bundle\release\app-release.aab`.)

## Çelësi i nënshkrimit — RUAJE!
- `pishpirik-upload.jks` + `keystore.properties` (fjalëkalimi është brenda) = çelësi yt për Google Play.
- Ruaji në një vend të sigurt (USB, Google Drive privat). **Mos i fut në GitHub** (janë në .gitignore).
- Çdo përditësim duhet nënshkruar me të njëjtin çelës. Nëse humbet, Google mund ta ndërrojë
  (Play Console → App integrity → Request upload key reset), por merr disa ditë.

## Çka ka brenda
- `MainActivity.java` — dritarja e lojës: ekran i plotë skaj-më-skaj (Android 15/16), loja s'mbulohet nga shiritat,
  kamera apo tastiera; butoni Back (mbyll dritaren → del nga loja/lista → del nga aplikacioni); lidhjet e jashtme hapen
  në shfletues; nëse Android e mbyll motorin e faqes, loja rihapet pa u rrëzuar.
- `android.js` — logjika e butonit Back brenda lojës (si te TV-ja).
- `build_web.py` — e merr lojën nga `../index.html` (Firebase brenda faqes, pa kontrollin e versioneve të web-it,
  pamja e telefonit) dhe e fut te `assets/www`. Nise pas çdo ndryshimi të lojës.
- Gjuha: anglisht, përveç kur telefoni është në shqip (si TV-ja); ndryshohet te Cilësimet → Gjuha.
- `store/` — fotot për Google Play · `PLAY_STORE.md` — tekstet dhe përgjigjet për Play Console.
- Testet: `python3 android/build_web.py && node tools/android_test.js` (gjuha, loja, Back, fshirja e llogarisë, pamja)
  · `node tools/android_store.js` (fotot e dyqanit).
