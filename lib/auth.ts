import { create } from 'zustand';
import { auth } from './firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  AuthError,
  updateProfile
} from 'firebase/auth';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage key for persisting auth state
const AUTH_USER_KEY = '@auth_user';

// Define a type for additional user profile information
export interface UserProfile {
  displayName: string;
  role?: string;
  year?: string;
  photoURL?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, profile: UserProfile) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (profile: Partial<UserProfile>) => Promise<void>;
  clearError: () => void;
}

// Helper to persist user data
const persistUserData = async (user: User | null, profile: UserProfile | null) => {
  if (user) {
    try {
      // Serialize only what we need
      const userData = {
        uid: user.uid,
        email: user.email,
        emailVerified: user.emailVerified,
        displayName: user.displayName,
        photoURL: user.photoURL,
        userProfile: profile
      };
      await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(userData));
    } catch (error) {
      console.error('Error persisting user data:', error);
    }
  } else {
    try {
      await AsyncStorage.removeItem(AUTH_USER_KEY);
    } catch (error) {
      console.error('Error removing user data:', error);
    }
  }
};

// Helper to retrieve persisted user data
const getPersistedUserData = async () => {
  try {
    const userData = await AsyncStorage.getItem(AUTH_USER_KEY);
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Error retrieving user data:', error);
    return null;
  }
};

export const useAuth = create<AuthState>((set, get) => {
  // Initial state
  const initialState = {
    isAuthenticated: false,
    user: null,
    userProfile: null,
    loading: true,
    error: null
  };
  
  // Set initial state
  set(initialState);
  
  // Load the persisted user on initialization
  const initializeAuth = async () => {
    try {
      const userData = await getPersistedUserData();
      if (userData && userData.uid && userData.email) {
        console.log('Found persisted user data:', userData.email);
        // We have a persisted user - set state immediately to avoid flicker
        set({
          isAuthenticated: true,
          user: userData,
          userProfile: userData.userProfile,
          loading: false
        });
        
        // If we have a current user in Firebase, update our state
        if (auth.currentUser) {
          console.log('Firebase already has authenticated user:', auth.currentUser.email);
        } else {
          console.log('Waiting for Firebase auth state to update');
          // Firebase auth state will update via the onAuthStateChanged listener
        }
      } else {
        console.log('No persisted user found');
        set({ loading: false });
      }
    } catch (error) {
      console.error('Error initializing auth:', error);
      set({ loading: false });
    }
  };
  
  // Initialize auth
  initializeAuth();
  
  // Set up auth state listener
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    console.log('Auth state changed:', user?.email);
    
    // If user is null, check if we have persisted data
    if (!user) {
      const persistedUser = await getPersistedUserData();
      if (persistedUser && persistedUser.uid) {
        console.log('No Firebase user but found persisted user:', persistedUser.email);
        // Keep the persisted user in state but don't navigate
        set({
          user: persistedUser,
          userProfile: persistedUser.userProfile,
          isAuthenticated: true,
          loading: false
        });
        return;
      }
    }
    
    // Get current profile
    const currentProfile = get().userProfile;
    
    // Update state based on auth
    const newState = { 
      user, 
      isAuthenticated: !!user,
      userProfile: user ? {
        displayName: user.displayName || '',
        photoURL: user.photoURL || '',
        ...(currentProfile || {})
      } : null,
      loading: false,
      error: null 
    };
    
    // Update state
    set(newState);
    
    // Persist data
    persistUserData(user, newState.userProfile);
    
    // Navigate based on auth state
    if (user) {
      try {
        router.replace('/(tabs)');
      } catch (error) {
        console.error('Navigation error:', error);
      }
    } else {
      // If user is null and we don't have persisted data, redirect to login
      router.replace('/auth/login');
    }
  });

  return {
    ...initialState,
    login: async (email: string, password: string) => {
      try {
        set({ loading: true, error: null });
        await signInWithEmailAndPassword(auth, email, password);
        console.log('Login successful');
      } catch (error) {
        const authError = error as AuthError;
        console.error('Login error:', authError.message);
        set({ 
          error: authError.message,
          loading: false 
        });
      }
    },
    signup: async (email: string, password: string, profile: UserProfile) => {
      try {
        set({ loading: true, error: null });
        // Create the user account
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        console.log('Signup successful');
        
        // Update the user profile with additional details
        if (userCredential.user) {
          await updateProfile(userCredential.user, {
            displayName: profile.displayName,
            photoURL: profile.photoURL || ''
          });
          
          // Store additional profile info in state
          const newProfile = {
            ...profile
          };
          
          set({
            userProfile: newProfile
          });
          
          // Persist the user data with profile
          persistUserData(userCredential.user, newProfile);
        }
      } catch (error) {
        const authError = error as AuthError;
        console.error('Signup error:', authError.message);
        set({ 
          error: authError.message,
          loading: false 
        });
      }
    },
    updateUserProfile: async (profile: Partial<UserProfile>) => {
      try {
        set({ loading: true, error: null });
        const user = auth.currentUser;
        
        if (!user) {
          throw new Error('No user is signed in');
        }
        
        // Update Firebase profile
        await updateProfile(user, {
          displayName: profile.displayName || user.displayName,
          photoURL: profile.photoURL || user.photoURL
        });
        
        // Update local state
        const currentProfile = get().userProfile || { displayName: '', photoURL: '' };
        const newProfile = {
          ...currentProfile,
          ...profile
        };
        
        set({
          userProfile: newProfile,
          loading: false
        });
        
        // Persist updated profile
        persistUserData(user, newProfile);
        
        console.log('Profile updated successfully');
      } catch (error) {
        console.error('Profile update error:', error);
        set({
          error: error instanceof Error ? error.message : 'Failed to update profile',
          loading: false
        });
      }
    },
    logout: async () => {
      try {
        set({ loading: true, error: null });
        
        // Clear persisted data first
        await AsyncStorage.removeItem(AUTH_USER_KEY);
        
        // Then sign out from Firebase
        await signOut(auth);
        
        // Clear user state
        set({
          user: null,
          userProfile: null,
          isAuthenticated: false,
          loading: false,
          error: null
        });
        
        // Navigate to login screen
        console.log('Logout successful');
        router.replace('/auth/login');
      } catch (error) {
        const authError = error as AuthError;
        console.error('Logout error:', authError.message);
        set({ 
          error: authError.message,
          loading: false 
        });
        
        // Force clear on error as a backup
        await AsyncStorage.removeItem(AUTH_USER_KEY);
        set({
          user: null,
          userProfile: null,
          isAuthenticated: false
        });
      }
    },
    clearError: () => set({ error: null }),
  };
});