// import firebase from "firebase/compat/app";
// import "firebase/compat/auth";
// import "firebase/compat/firestore";
// import "firebase/compat/database";
// firebase.initializeApp({
//     apiKey: "AIzaSyA__xrKW8gtQ5D9naIDjaV-zC-KHq9gtlY",
//     authDomain: "pab-week-13.firebaseapp.com",
//     databaseURL: "https://pab-week-13-default-rtdb.firebaseio.com",
//     projectId: "pab-week-13",
//     storageBucket: "pab-week-13.firebasestorage.app",
//     messagingSenderId: "732076994508",
//     appId: "1:732076994508:web:92bf33809d68ebf1fd3769",
//     measurementId: "G-7KZHE9EHES"
// });
// const FIREBASE = firebase;
// export default FIREBASE;

import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/database";

// ⛔ JANGAN initialize berulang
if (!firebase.apps.length) {
    firebase.initializeApp({
        apiKey: "AIzaSyA__xrKW8gtQ5D9naIDjaV-zC-KHq9gtlY",
        authDomain: "pab-week-13.firebaseapp.com",
        databaseURL: "https://pab-week-13-default-rtdb.firebaseio.com",
        projectId: "pab-week-13",
        storageBucket: "pab-week-13.appspot.com",
        messagingSenderId: "732076994508",
        appId: "1:732076994508:web:92bf33809d68ebf1fd3769",
    });
}

const FIREBASE = firebase;
export default FIREBASE;