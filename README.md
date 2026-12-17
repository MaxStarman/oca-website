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

Run `npm ci` and `npm start`, then open http://localhost:4200. Angular's development server does not run the Vercel API functions, so the social feeds show their fallback state there. To test the complete deployment locally, install the Vercel CLI and run `vercel dev` with the environment variables below.

## Deploy to Vercel

Import the repository as an Angular project. The build command is `npm run build`; output is `dist/oca-website`. The included configuration handles client-side routes. Set these server-side environment variables in the Vercel project for each environment that needs the feeds:

- `YOUTUBE_API_KEY`: a YouTube Data API key, restricted to the required API and appropriate server use.
- `INSTAGRAM_ACCESS_TOKEN`: a valid token with access to the account's media.
- `INSTAGRAM_ACCOUNT_ID`: the Instagram account ID.

Redeploy after changing variables. The functions return a fallback error when credentials are missing or an upstream API fails. Tokens expire and require renewal; configure a renewal process. Do not put tokens in Angular environment files: those are bundled into the browser. Firebase analytics is optional and its public web configuration can be supplied in the Angular environment files.
