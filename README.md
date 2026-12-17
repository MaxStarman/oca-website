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

Install dependencies with `npm ci`, then run `npm start` and open http://localhost:4200.
The checked-in configuration starts without Firebase or social API credentials. Firebase analytics is disabled when its configuration is empty; the Instagram and YouTube feeds require valid credentials in `src/enviroments/enviroment.ts`. This file is included in browser builds, so do not put secrets in it. Instagram access tokens require a server-side integration before use on a public site. Restrict any browser-facing YouTube API key by website and API.

## Vercel

Import the repository as an Angular project. The build command is `npm run build`, and the output directory is `dist/oca-website`. `vercel.json` sends client-side routes to the Angular app. The social feeds and optional Firebase analytics still need appropriate configuration; Vercel environment variables alone are not wired into this Angular build. Angular 16 is old, so verify the build with the Node version configured in Vercel.
