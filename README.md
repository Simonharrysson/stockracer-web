# StockRacer website

The website for [StockRacer](https://stockracer.app), a fantasy game for the stock market. Players draft stocks in themed categories and compete on how their portfolios perform in real time. The game is on the App Store and Google Play.

This repository is the public site. The app and its backend are in a private repository.

## Pages

- `/` the landing page
- `/stocks` live stock prices
- `/insights` draft statistics: most picked stocks and sector breakdown
- `/privacy`, `/terms`, `/support`

## How it is built

React 19, TypeScript, Vite and Tailwind CSS v4, with Supabase for the live data. Deployed on Vercel.

## Run it

```bash
yarn
yarn dev
```
