# firebase setup (one time, ~5 min)

the app won't run until you paste a real firebase config. here's the click path.

## 1. create the project
1. go to https://console.firebase.google.com → **Add project**
2. name it `copt` (or anything), accept defaults, create.

## 2. add a web app
1. on the project overview, click the **`</>`** (web) icon.
2. nickname `copt`, **don't** check hosting, click register.
3. it shows a `firebaseConfig = { ... }` object. keep this tab open.

## 3. paste the config
open `firebaseConfig.js` and replace the placeholder values with the ones from step 2:
```js
const firebaseConfig = {
  apiKey: '...',
  authDomain: '...',
  projectId: '...',
  storageBucket: '...',
  messagingSenderId: '...',
  appId: '...',
};
```

## 4. turn on email/password auth
1. left sidebar → **Build → Authentication → Get started**
2. **Sign-in method** tab → **Email/Password** → enable → save.

## 5. create the firestore database
1. left sidebar → **Build → Firestore Database → Create database**
2. start in **production mode**, pick a region, enable.
3. go to the **Rules** tab and paste this, then **Publish**:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
these rules mean: a logged-in user can only read/write their own `users/{uid}` doc. nobody can touch anyone else's data.

## 6. run it
```
npm install
npx expo start    # scan the QR with Expo Go
```
register → check the Firestore console, you'll see `users/{uid}` appear.

---

note: the firebase web `apiKey` is **not** a secret — it ships inside every client app and only identifies the project. your data is protected by the security rules in step 5, not by hiding the key. that's why it's fine to commit `firebaseConfig.js`.
