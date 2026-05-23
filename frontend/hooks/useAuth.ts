import { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import toast from 'react-hot-toast';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

/**
 * Simple authentication hook for development
 * Uses mock authentication data
 */
export function useAuth() {
  const setUserId = useStore((state) => state.setUserId);
  
  useEffect(() => {
    // Set mock user data for development
    const mockUserId = 'dev_user_123';
    setUserId(mockUserId);
    localStorage.setItem('jwt_token', 'dev_token_placeholder');
    localStorage.setItem('jwt_expiry', (Date.now() + (24 * 60 * 60 * 1000)).toString());
    
    console.log('✅ Mock authentication initialized');
  }, [setUserId]);
  
  return {
    user: { 
      id: 'dev_user_123', 
      fullName: 'Development User',
      firstName: 'Dev',
      primaryEmailAddress: { emailAddress: 'dev@example.com' }
    },
    isLoaded: true,
    isSignedIn: true,
    userId: 'dev_user_123',
  };
}
