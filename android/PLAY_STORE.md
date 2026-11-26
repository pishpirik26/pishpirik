# Pishpirik në Google Play — çka me shkru te secila faqe

Paketa: **al.pishpirik.game** · Versioni **1.0.0** (code 1) · Android 7.0+ (API 24), target Android 16 (API 36)
Skedari: `Pishpirik-1.0.0.aab` (del me `build-aab.bat`, shih README.md)

## 1. Krijo aplikacionin (Play Console → Create app)
- App name: **Pishpirik**
- Default language: **English (United States) – en-US** (shqipja shtohet si përkthim, shih pikën 3)
- App or game: **Game** · Free or paid: **Free**
- Pranoji deklaratat (Developer Program Policies, US export laws).

## 2. Store settings
- Category: **Game → Card**
- Tags: Card, Board/Classic (ato që i ofron Play)
- Contact e-mail: e-maili yt i zhvilluesit · Website: https://pishpirik26.github.io/pishpirik/

## 3. Main store listing
**English (en-US)**
- App name (≤30): `Pishpirik – Card Game`
- Short description (≤80): `Classic Albanian card game: vs the computer or friends online – phone, PC & TV.`
- Full description:

```
Pishpirik is the classic Albanian café card game for two players, now on your phone.

• Play against the computer – no account, no internet needed. Three levels: easy, normal and hard.
• Play Online – one tap and you are matched with a random player. Phones, computers and LG TVs all play together.
• Play with friends – create an account, add friends by username, send game invites and chat during the game with quick phrases and emoji.
• Choose how many rounds to play (1 to 10). Whoever wins more rounds wins the game.
• 10 card designs (Classic, Royal, Neon, Art Deco, Wood, Albanian Kilim and more) and 5 sound styles.
• Hints that show which cards can capture, smooth animations, portrait and landscape.
• English and Albanian (Settings → Language).

How to play: each player gets 4 cards. Capture the pile with a card of the same rank, or with a Jack. Capture a single card with the same rank and you score a Pishpirik: 10 points, or 20 for a Jack on a Jack. Most cards, Aces, Jacks, the 2 of clubs and the 10 of diamonds give extra points.

No ads. No in-app purchases.
```

**Shqip (sq) — Add translation → Albanian**
- App name: `Pishpirik – Lojë me letra`
- Short description: `Loja shqipe me letra: kundër kompjuterit ose online me shokët – në telefon e TV.`
- Full description:

```
Pishpirik – loja e njohur me letra e kafeneve shqiptare, për dy lojtarë, tash në telefonin tënd.

• Luaj kundër kompjuterit – pa llogari dhe pa internet. Tri nivele: lehtë, normal, vështirë.
• Luaj me dikë – me një prekje gjen një lojtar të rastit. Telefonat, kompjuterët dhe TV-të LG luajnë bashkë.
• Luaj me shokët – krijo llogari, shto shokët me emrin e përdoruesit, dërgo ftesa dhe bisedo gjatë lojës me fjali të shpejta dhe emoji.
• Zgjidh sa raunde (1 deri në 10). Fiton kush fiton më shumë raunde.
• 10 dizajne kartash (Klasike, Mbretërore, Neon, Art Deco, Dru, Qilim shqiptar e të tjera) dhe 5 stile zëri.
• Ndihma që tregon cilat karta marrin, animacione të buta, telefoni drejt ose shtrirë.
• Shqip dhe anglisht (Cilësimet → Gjuha).

Si luhet: secili lojtar merr 4 karta. Merr grumbullin me kartë të njëjtë ose me Fant. Nëse merr një kartë të vetme me të njëjtën kartë, bën Pishpirik: 10 pikë, ose 20 kur Fant mbi Fant. Më shumë karta, Asat, Fantët, 2 spathi dhe 10 karo japin pikë shtesë.

Pa reklama. Pa blerje brenda lojës.
```

**Fotot** (dosja `store/`)
- App icon 512×512: `play-icon-512.png`
- Feature graphic 1024×500: `feature-graphic-1024x500.png`
- Phone screenshots: anglisht `phone-en-1…5.png` · shqip `phone-sq-1…5.png`
- Tablet (7" dhe 10"): `tablet-en-1.png`, `tablet-en-2.png`

## 4. App content (Policy → App content)
- **Privacy policy:** `https://pishpirik26.github.io/pishpirik/privacy.html`
- **Ads:** No, my app does not contain ads.
- **App access:** All functionality is available without special access
  (llogaria krijohet falas brenda lojës; testuesit mund ta krijojnë vetë).
- **Content rating** (IARC): e-maili yt · Category: **Game** (not casino) →
  - Violence / Fear / Sexuality / Language / Drugs: **No** te të gjitha
  - Gambling / simulated gambling: **No** (s'ka baste, para apo çmime)
  - Users can interact or exchange content: **Yes** (chat brenda lojës)
  - Shares user's location: **No** · Digital purchases: **No** · Unrestricted internet/web browsing: **No**
- **Target audience:** **13–15, 16–17, 18+** (jo nën 13) · Appeals to children: **No**
- **News app:** No · **COVID-19:** No · **Government app:** No · **Financial features:** None · **Health:** None
- **Data safety:**
  - Does your app collect or share user data? **Yes** · Encrypted in transit: **Yes**
  - Account creation: **Username and password** · Delete account URL: `https://pishpirik26.github.io/pishpirik/privacy.html#delete`
  - Data collected (asnjë **shared**, të gjitha *Optional*, qëllimi **App functionality** + **Account management**):
    - Personal info → **User IDs** (emri i përdoruesit, ID e llogarisë)
    - Messages → **Other in-app messages** (chat-i i lojës)
    - App activity → **Other user-generated content** (lista e shokëve, rezultatet, lojërat)
  - Is data processed ephemerally? **No** · Can users request deletion? **Yes**

## 5. Testing → Release
- Nëse llogaria e Play është **personale dhe e re**: Google kërkon **Closed testing me 12 testues për 14 ditë**
  para se ta lejojë “Production”. Ngarko `.aab` te Closed testing, shto testuesit (e-mailat e tyre), prit 14 ditë.
- Përndryshe: **Production → Create new release** → ngarko `Pishpirik-1.0.0.aab`
  → **Play App Signing: Use Google-generated key** (rekomandohet) → Release name `1.0.0`
  → Release notes:
  - en-US: `First release of Pishpirik for Android.`
  - sq: `Versioni i parë i Pishpirikut për Android.`
- Countries: zgjidh vendet (si te LG: XK, AL, MK, ME, DE, CH, AT, IT, GB, BE, SE, FR, NL, NO, DK, FI, GR, SI, HR, LU, US, CA — ose të gjitha).

## Përditësimet më vonë
1. Ndrysho lojën në web (index.html) si zakonisht.
2. `python3 android/build_web.py` (fut lojën e re në aplikacion).
3. Në `app/build.gradle.kts` rrit `versionCode` (2, 3, …) dhe `versionName` (1.0.1, …).
4. `build-aab.bat` → ngarko `.aab` e re te Play.
Gjithmonë me të njëjtin çelës (`pishpirik-upload.jks` + `keystore.properties`).
