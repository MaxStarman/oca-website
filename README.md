# OCA Website

This repository contains the Angular application that powers the official website for **Oca band**, a four-piece
psychedelic rock band from Koper, Slovenia. The site is built with Angular 16 and styled with Bootstrap to deliver a
mobile-friendly experience for fans who want to follow the band, watch their latest videos, and explore upcoming news and
events.

## Features

- **Immersive landing page** with custom animations, a splash screen, and an overlay navigation menu that keeps the focus
  on the band's visuals and branding.
- **Instagram news feed** that fetches the latest media from the band's account, complete with video support and deep-link
  routing for individual posts.
- **YouTube integration** that surfaces the most recent uploads from the band's channel, including cached responses for
  faster repeat visits.
- **Modular component structure** (navigation, news, splash screen, YouTube videos, contact form, etc.) that keeps the
  codebase easy to extend.
- **Single-spa compatibility** so the site can run either as a standalone Angular application or be composed as part of a
  larger micro-frontend experience.

## Tech stack

- [Angular 16](https://angular.io/) with the Angular Router and Angular Animations
- [Bootstrap 5](https://getbootstrap.com/) and Font Awesome icons for styling
- [Firebase](https://firebase.google.com/) configuration for deployment
- Instagram Graph API and YouTube Data API integrations, with request caching handled in-browser


## Run locally

Run `npm ci` and `npm start`, then open http://localhost:4200. Angular's development server does not run the feed APIs, so the social feeds show their fallback state there.

## Firebase staging

Deploy `feat/design-upgrade` to a separate Firebase project on the Blaze plan. The `staging` alias in `.firebaserc` points to `oca-website-staging`. If you create the staging project under another ID, update that alias. `firebase.staging.json` connects Hosting to the two Cloud Functions and checks the target before deployment. The existing `firebase.json` is used for production Hosting.

Install the Firebase CLI or replace `firebase` in the commands below with `npx firebase-tools`. After signing in with `firebase login`, confirm the staging project in the Firebase console and set its feed credentials interactively.

```sh
firebase functions:secrets:set INSTAGRAM_ACCESS_TOKEN --project staging
firebase functions:secrets:set INSTAGRAM_ACCOUNT_ID --project staging
firebase functions:secrets:set YOUTUBE_API_KEY --project staging
```

Use staging credentials with their own quota where available. Build and deploy from the design branch.

```sh
npm ci
npm ci --prefix functions
npm run build
firebase deploy --config firebase.staging.json --project staging --only functions,hosting
```

Use the Hosting URL printed by the CLI. Check `/news`, `/music`, and both `/api` endpoints. For a local preview, put test values for the same three secrets in the ignored `functions/.secret.local` file, then run `firebase emulators:start --config firebase.staging.json --project demo-oca-staging --only hosting,functions` after building.

Redeploy the functions after rotating a feed secret. Keep credentials in Firebase Secret Manager. The Angular environment files are bundled into the browser.
