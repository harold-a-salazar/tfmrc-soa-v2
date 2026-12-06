/*******************************************************************
 * TFMRC SOA Portal — config.js
 * Settings shared by index.html (the portal) and admin.html (admin tools).
 * Fill in the PASTE_HERE values by following the setup guide.
 *******************************************************************/
window.TFMRC_CONFIG = {

  // 1) Firebase console ▸ Project settings ▸ General ▸ Your apps ▸ (web app) ▸ SDK setup and configuration ▸ "Config"
  firebase: {
    apiKey: 'AIzaSyCve0jQ9E05VJyXJ_6575hVBdZ9KwyBdYA',
    authDomain: 'tfmrc-soa.firebaseapp.com',
    projectId: 'tfmrc-soa',
    storageBucket: '',              // not used (receipts stay in Google Drive)
    messagingSenderId: '289999469103',
    appId: '1:289999469103:web:f13603180462f0157fa4da'
  },

  // 2) Apps Script ▸ Deploy ▸ New deployment ▸ Web app — the URL that ends with /exec
  bridgeUrl: 'https://script.google.com/macros/s/AKfycbxAliT55aAiFTWXOs8ChR31S_DJup1y-wXBuN0USaqeevauKF9JnjEsoTy11QMShNJsSg/exec',

  // 3) Must be EXACTLY the same text as the BRIDGE_KEY script property in Apps Script
  bridgeKey: 'q-J-VOArPJ1URr15hdjex22KZQu1hRQv',

  // Employee numbers are stored scrambled (hashed) with this text.
  // Do NOT change it after the first import, or nobody will be able to log in.
  loginSalt: 'tfmrc-soa-2026',

  // Only SOAs created in the last N months are loaded when someone opens the portal
  // (keeps you far below the free daily read limit). 0 = load everything.
  monthsToLoad: 12
};
