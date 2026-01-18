import 'zone.js';  // Required for Angular zone-based change detection

import { provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideStorage, getStorage } from '@angular/fire/storage';


// Angular Material + Animations
import { MatCardModule } from '@angular/material/card';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { importProvidersFrom } from '@angular/core';


// Paste your Firebase config here
const firebaseConfig = {
  apiKey: "AIzaSyAMQ4pfhrjAMRxlMSULNgD-A0DIxoa7Lqk",
  authDomain: "v-shopping-fd0ff.firebaseapp.com",
  projectId: "v-shopping-fd0ff",
  storageBucket: "v-shopping-fd0ff.firebasestorage.app",
  messagingSenderId: "919462202100",
  appId: "1:919462202100:web:a1a964572e164d0c9aeca1",
  measurementId: "G-5WNJ9W9YFC"
};



bootstrapApplication(App, {
  ...appConfig,
  providers: [
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore()),
    provideStorage(() => getStorage()),
    provideZoneChangeDetection(),
    importProvidersFrom(
      MatCardModule,
      MatSidenavModule,
      MatToolbarModule,
      MatButtonModule,
  
      
    ),

    ...appConfig.providers
  ]
}).catch((err) => console.error(err));
