import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import { auth } from "../firebase/firebase";

// Register User
export const registerUser = async (email, password) => {
  return await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );
};

// Login User
export const loginUser = async (email, password) => {
  return await signInWithEmailAndPassword(
    auth,
    email,
    password
  );
};

// Google Login
export const googleLogin = async () => {
  const provider = new GoogleAuthProvider();

  return await signInWithPopup(auth, provider);
};

// Logout
export const logoutUser = async () => {
  return await signOut(auth);
};