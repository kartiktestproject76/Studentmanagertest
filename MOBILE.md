# Student Manager on Android and iPhone

## Option 1 (fastest, free, both phones): install it from the website
No store, no cost. It gets its own icon, opens full screen and opens instantly.
- Android: open your Vercel address in Chrome, tap the menu (three dots), then Install app (or Add to Home screen). The login page also shows an "Install app on this phone" button.
- iPhone and iPad: open your Vercel address in Safari (not Chrome), tap Share, then Add to Home Screen, then Add.
Updates arrive by themselves whenever you update the website on GitHub and Vercel.

## Option 2: real Android app (APK), free, built online
1. Put these on GitHub (repository root, next to the backend and frontend folders): package.json, capacitor.config.json, the assets folder and the file .github/workflows/android-apk.yml.
   (If your computer hides the .github folder: GitHub > Add file > Create new file, type .github/workflows/android-apk.yml as the name and paste the file's text.)
2. GitHub > Actions > Build Android app (APK) > Run workflow. It takes about 5 to 10 minutes.
3. Open the finished run and download student-manager-apk (a zip with app-debug.apk inside).
4. Send the APK to the phones (WhatsApp, Drive, cable). On each phone open it and allow Install unknown apps when asked.
Google Play Store needs a signed release build and a one-time Google Play developer fee.

## Option 3: real iPhone app (needs a Mac)
Apple only allows building iPhone apps with Xcode on a Mac.
1. On the Mac install Node 22, Xcode and CocoaPods.
2. In the project folder run: npm install, then npx cap add ios, then npm run icons:ios, then npx cap sync ios, then npx cap open ios.
3. In Xcode choose your Apple ID team under Signing, plug in the iPhone, press Run. A free Apple ID works on your own phone for 7 days at a time.
4. For other people's phones (TestFlight or App Store) you need the paid Apple Developer Program (per year).
Until then, Option 1 works on every iPhone.

## After changing the website
Option 1 updates by itself. Options 2 and 3: run the build again (Android) or npx cap sync ios and Run (iPhone).

## Notes
- The server (Render) now also accepts the app's own address, so nothing new to set. Update backend/server.js on GitHub so Render redeploys.
- PDF reports in the app open the phone's Share sheet (save to Files, WhatsApp, Drive).
- WhatsApp links open through the in-app browser, which hands over to the WhatsApp app.
