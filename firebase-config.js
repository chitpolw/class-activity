import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDc5le1qUjiq77JHrTvJKLoxNQI3oLNmT0",
  authDomain: "class-activity-20702.firebaseapp.com",
  databaseURL: "https://class-activity-20702-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "class-activity-20702",
  storageBucket: "class-activity-20702.firebasestorage.app",
  messagingSenderId: "642209382468",
  appId: "1:642209382468:web:956abf908f40d079203c11"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);