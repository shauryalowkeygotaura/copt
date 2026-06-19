import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyAraXNKXObKaKPsE4cy5cY_pAC1U-7iF5I',
  authDomain: 'copt-b4122.firebaseapp.com',
  projectId: 'copt-b4122',
  storageBucket: 'copt-b4122.firebasestorage.app',
  messagingSenderId: '721392998423',
  appId: '1:721392998423:web:f23f51bbd1c94b2b336452',
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
