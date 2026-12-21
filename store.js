import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
    getFirestore,
    collection,
    doc,
    getDoc,
    setDoc,
    onSnapshot,
    query,
    limit
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyDdWdno_pTr0ZSYP11i_OPC3Fep6HC66SQ",
  authDomain: "december-wishes.firebaseapp.com",
  projectId: "december-wishes",
  storageBucket: "december-wishes.firebasestorage.app",
  messagingSenderId: "15746541798",
  appId: "1:15746541798:web:ef18bcab7302160ac8b327"
}; // this is copy pasted from firebase 

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export function watchWishes(callback, onError) {
    const wishes = query(collection(db, "wishes"), limit(150));

    onSnapshot(wishes, snapshot => {
        callback(snapshot.docs.map(item => item.data()));
    }, onError);
}

export async function saveWish(wish) {
    await auth.authStateReady();

    const user = auth.currentUser ||
        (await signInAnonymously(auth)).user;

    const reference = doc(db, "wishes", user.uid);

    if ((await getDoc(reference)).exists()) {
        throw new Error("You've already left a wish!");
    }

    await setDoc(reference, wish);
}