import { Injectable } from '@angular/core';
import { initializeApp, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  deleteUser,
  updateProfile
} from 'firebase/auth';
import {
  getFirestore,
  Firestore,
  collection,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  deleteDoc,
  DocumentData
} from 'firebase/firestore';
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
  FirebaseStorage
} from 'firebase/storage';
import { environment } from '../environments/environment';
import { BehaviorSubject, Observable } from 'rxjs';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  username: string;
  instagramId: string;
  address: string;
  mobileNumber: string;
  profession: string;
  photoURL: string;
}

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private app: FirebaseApp;
  private auth: Auth;
  private firestore: Firestore;
  private storage: FirebaseStorage;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    this.app = initializeApp(environment.firebase);
    this.auth = getAuth(this.app);
    this.firestore = getFirestore(this.app);
    this.storage = getStorage(this.app);

    onAuthStateChanged(this.auth, (user) => {
      this.currentUserSubject.next(user);
    });
  }

  async signUp(email: string, password: string): Promise<User> {
    const credential = await createUserWithEmailAndPassword(this.auth, email, password);
    return credential.user;
  }

  async signIn(email: string, password: string): Promise<User> {
    const credential = await signInWithEmailAndPassword(this.auth, email, password);
    return credential.user;
  }

  async signOut(): Promise<void> {
    await signOut(this.auth);
  }

  getCurrentUser(): User | null {
    return this.auth.currentUser;
  }

  async createUserProfile(uid: string, profile: Partial<UserProfile>): Promise<void> {
    const userDoc = doc(this.firestore, 'users', uid);
    await setDoc(userDoc, {
      ...profile,
      uid,
      createdAt: new Date().toISOString()
    });
  }

  async getUserProfile(uid: string): Promise<UserProfile | null> {
    const userDoc = doc(this.firestore, 'users', uid);
    const docSnap = await getDoc(userDoc);

    if (docSnap.exists()) {
      return docSnap.data() as UserProfile;
    }
    return null;
  }

  async updateUserProfile(uid: string, profile: Partial<UserProfile>): Promise<void> {
    const userDoc = doc(this.firestore, 'users', uid);
    await updateDoc(userDoc, {
      ...profile,
      updatedAt: new Date().toISOString()
    });
  }

  async uploadProfilePhoto(uid: string, file: File): Promise<string> {
    const storageRef = ref(this.storage, `profile-photos/${uid}`);
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    return downloadURL;
  }

  async deleteProfilePhoto(uid: string): Promise<void> {
    const storageRef = ref(this.storage, `profile-photos/${uid}`);
    try {
      await deleteObject(storageRef);
    } catch (error) {
      console.log('No profile photo to delete');
    }
  }

  async deleteAccount(): Promise<void> {
    const user = this.auth.currentUser;
    if (!user) throw new Error('No user logged in');

    await this.deleteProfilePhoto(user.uid);
    const userDoc = doc(this.firestore, 'users', user.uid);
    await deleteDoc(userDoc);
    await deleteUser(user);
  }
}
