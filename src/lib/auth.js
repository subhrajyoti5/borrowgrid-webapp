import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  isSignInWithEmailLink,
  sendSignInLinkToEmail,
  signInWithEmailAndPassword,
  signInWithEmailLink,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from './firebase';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'https://api.app.borrowgrid.subhr.in/api/v1';

const EMAIL_STORAGE_KEY = 'emailForSignIn';

export async function syncWithBackend(firebaseUser) {
  if (!firebaseUser) return null;
  const idToken = await firebaseUser.getIdToken();
  const res = await fetch(`${API_BASE}/auth/sync`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      firebaseUid: firebaseUser.uid,
      email: firebaseUser.email,
      name: firebaseUser.displayName || firebaseUser.email?.split('@')[0],
      avatar: firebaseUser.photoURL || undefined,
    }),
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json.data || null;
}

export async function signInWithEmail(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  await syncWithBackend(cred.user).catch(() => {});
  return cred.user;
}

export async function registerWithEmail(email, password, name) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (name) {
    await updateProfile(cred.user, { displayName: name });
  }
  await syncWithBackend(cred.user).catch(() => {});
  return cred.user;
}

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(auth, provider);
  await syncWithBackend(cred.user).catch(() => {});
  return cred.user;
}

export async function sendEmailSignInLink(email) {
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://app.borrowgrid.subhr.in';
  const actionCodeSettings = {
    url: `${origin}/login`,
    handleCodeInApp: true,
  };
  await sendSignInLinkToEmail(auth, email, actionCodeSettings);
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(EMAIL_STORAGE_KEY, email);
  }
}

export async function completeEmailLinkSignIn() {
  if (typeof window === 'undefined') return null;
  if (!isSignInWithEmailLink(auth, window.location.href)) return null;

  let email = window.localStorage.getItem(EMAIL_STORAGE_KEY);
  if (!email) {
    email = window.prompt('Please provide your email for confirmation');
  }
  if (!email) return null;

  const cred = await signInWithEmailLink(auth, email, window.location.href);
  window.localStorage.removeItem(EMAIL_STORAGE_KEY);
  await syncWithBackend(cred.user).catch(() => {});
  return cred.user;
}

export async function logout() {
  await signOut(auth);
}
