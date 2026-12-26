# AURIX — JavaScript music app starter

AURIX is a React Native Android/iOS app plus an Express/PostgreSQL backend.
It is a runnable starter foundation, not a claim that every commercial music
catalog can be streamed freely. Search results can include metadata and short
previews where providers expose them. Full Spotify playback is subject to
Spotify's own product, account, SDK and policy restrictions.

## Requirements
- Node.js 20+
- PostgreSQL 15+
- Android Studio + Android SDK (for Android builds)
- JDK 17
- A React Native CLI environment

## 1. Backend
```bash
cd backend
cp .env.example .env
# Edit DATABASE_URL and generate long random JWT secrets.
npm install
createdb aurix
psql "$DATABASE_URL" -f database/schema.sql
npm run dev
```
Backend defaults to `http://localhost:4000`. On a physical Android phone,
`localhost` means the phone itself. Set `API_URL` in `mobile/src/config.js`
to your computer's LAN IP, e.g. `http://192.168.1.20:4000/api`.
Do not expose the development server publicly without HTTPS and production
hardening.

## 2. Mobile app
Create the native React Native shell with the current official CLI:
```bash
npx @react-native-community/cli@latest init AurixMobile
```
Copy this folder's `mobile/App.js` and `mobile/src/` into the generated
project, replacing its App.js. Install dependencies:
```bash
cd AurixMobile
npm install @react-navigation/native @react-navigation/bottom-tabs \
  react-native-screens react-native-safe-area-context \
  react-native-track-player axios
```
Then configure Track Player's native setup using the library's current
Android/iOS installation guide, and run:
```bash
npx react-native run-android
```
This project cannot be built as an APK directly inside a normal browser.
A computer or a compatible cloud build environment is required.

## 3. OAuth setup
- Google: create an OAuth 2.0 Android client in Google Cloud Console. The app
  must obtain a Google ID token using a supported native Google Sign-In flow.
  Send that ID token to `POST /api/auth/google`.
- Spotify: register an app in Spotify Developer Dashboard, configure the
  redirect URI and scopes, and complete Authorization Code with PKCE in the
  mobile app. Send the returned authorization code to the backend only when
  your configured confidential-client flow requires it. Never ship a client
  secret in the mobile app.
- Keep `.env` private. Never commit it.

## Included now
- React Native app shell with glass-style dark UI
- Home, Search, Library and Profile screens
- iTunes Search API search (metadata + preview URLs when available)
- Preview playback through React Native Track Player
- Backend health endpoint, registration/login, Google ID-token verification,
  Spotify token exchange endpoint, playlist CRUD, favorites and catalog search
- PostgreSQL schema

## Production work still required
Configure native OAuth packages/redirect schemes, refresh-token rotation,
secure token storage (Keychain/Android Keystore), upload storage, rate limits,
HTTPS, request validation, account deletion/privacy flows, and verify provider
API access and current terms before release.
