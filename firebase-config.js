// Firebase 設定：建立 Firebase 專案後，把「網頁應用程式」的 firebaseConfig 貼到這裡。
// 這些值本來就會放在網頁裡給瀏覽器使用，不是密碼；資料的保護靠「同步碼」與 firestore.rules。
// 設為 null 時，網頁只把資料存在本機。
window.FIREBASE_CONFIG = null;
/* 範例：
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "xxx.firebaseapp.com",
  projectId: "xxx",
  storageBucket: "xxx.firebasestorage.app",
  messagingSenderId: "123",
  appId: "1:123:web:abc",
};
*/
