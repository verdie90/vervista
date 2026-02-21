
'use client';

import { 
  Auth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut,
  updateProfile,
  User,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail
} from 'firebase/auth';
import { doc, setDoc, getDoc, Firestore } from 'firebase/firestore';

/**
 * Syncs the user's profile to Firestore.
 */
export async function syncUserProfile(db: Firestore, user: User) {
  const userDocRef = doc(db, 'users', user.uid);
  const userDoc = await getDoc(userDocRef);

  if (!userDoc.exists()) {
    await setDoc(userDocRef, {
      id: user.uid,
      email: user.email,
      displayName: user.displayName || 'User',
      preferredLanguage: 'en',
      themePreference: 'dark',
    }, { merge: true });
  }
}

/**
 * Signs up a new user and creates their profile in Firestore.
 */
export async function signUp(auth: Auth, db: Firestore, email: string, pass: string, name: string) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
  await updateProfile(userCredential.user, { displayName: name });
  await syncUserProfile(db, userCredential.user);
  return userCredential.user;
}

/**
 * Signs in an existing user and ensures their profile exists.
 */
export async function signIn(auth: Auth, db: Firestore, email: string, pass: string) {
  const userCredential = await signInWithEmailAndPassword(auth, email, pass);
  await syncUserProfile(db, userCredential.user);
  return userCredential.user;
}

/**
 * Signs in with Google and ensures their profile exists.
 */
export async function signInWithGoogle(auth: Auth, db: Firestore) {
  const provider = new GoogleAuthProvider();
  const userCredential = await signInWithPopup(auth, provider);
  await syncUserProfile(db, userCredential.user);
  return userCredential.user;
}

/**
 * Sends a password reset email.
 */
export async function sendPasswordReset(auth: Auth, email: string) {
  return sendPasswordResetEmail(auth, email);
}

/**
 * Signs out the current user.
 */
export async function signOut(auth: Auth) {
  return firebaseSignOut(auth);
}
