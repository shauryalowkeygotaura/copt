# copt.

e-commerce app for exun appdev inductions.

## Quick start

```bash
git clone https://github.com/shauryalowkeygotaura/copt && cd copt && npm install && npx expo start
```

## week 2 (now)

those login/signup buttons that went nowhere in week 1? they work now. full auth + a real database behind them.

- **register** with name, email, age, city + password
- **log in** / **log out**, session sticks around after you close the app
- **profile** screen shows what we've got on you, lets you **edit** it or **delete** it
- all of it stored in **cloud firestore**, auth via **firebase auth**

CRUD, all four:
- **create** -> registering writes your `users/{uid}` doc
- **read** -> profile screen loads it
- **update** -> edit info
- **delete** -> delete my data

built with react native + expo, firebase web sdk (so it runs in expo go, no custom dev build needed).

### files i actually wrote
`App.js` (auth routing), `firebaseConfig.js`, `theme.js`, `authErrors.js`, and `screens/` (`Landing`, `Login`, `Register`, `Profile`). everything else is framework boilerplate.

## week 1

landing page. logo, tagline, fake product drops, a cart counter that just goes up. thats the whole economy.

## run it

```
npm install
```

then paste your firebase config -> see [SETUP-FIREBASE.md](SETUP-FIREBASE.md) (takes 5 min). then:

```
npx expo start
```

scan the qr with the expo go app.

## apk

`copt.apk` is in the repo, just install it on android.
