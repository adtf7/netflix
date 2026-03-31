import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyC7aeN3U0wlLQpvcLwsj9d82El5XzWbSiY",
  authDomain: "netflix-clone-d9489.firebaseapp.com",
  projectId: "netflix-clone-d9489",
  storageBucket: "netflix-clone-d9489.firebasestorage.app",
  messagingSenderId: "456174949926",
  appId: "1:456174949926:web:2ffedd133530f1f16e38e7"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
