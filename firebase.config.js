// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from '@react-native-async-storage/async-storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBaQKuMlPXtXXZ__1YicYBJ_x9oUqtiSjw",
  authDomain: "expo-project-1-1420.firebaseapp.com",
  projectId: "expo-project-1-1420",
  storageBucket: "expo-project-1-1420.firebasestorage.app",
  messagingSenderId: "278802008524",
  appId: "1:278802008524:web:6801648dd5133972ff7569"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//export const auth = getAuth(app);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
})

export const db = getFirestore(app);