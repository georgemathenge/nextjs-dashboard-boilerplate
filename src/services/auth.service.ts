import { apiClient } from '@/lib/api-client';
import { LoginCredentials, SignUpCredentials, AuthResponse, User } from '@/types';

class AuthService {
  /**
   * Sign in user with email and password
   */
  async signIn(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/signin', credentials);
      
      if (response.data?.token) {
        localStorage.setItem('authToken', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data || { success: false, message: 'Sign in failed' };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Sign in failed',
      };
    }
  }

  /**
   * Sign up new user
   */
  async signUp(credentials: SignUpCredentials): Promise<AuthResponse> {
    try {
      const { confirmPassword, ...signUpData } = credentials;
      
      // Validation
      if (credentials.password !== confirmPassword) {
        return {
          success: false,
          message: 'Passwords do not match',
        };
      }

      const response = await apiClient.post<AuthResponse>('/auth/signup', signUpData);
      
      if (response.data?.token) {
        localStorage.setItem('authToken', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data || { success: false, message: 'Sign up failed' };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Sign up failed',
      };
    }
  }

  /**
   * Sign out current user
   */
  async signOut(): Promise<void> {
    try {
      await apiClient.post('/auth/signout', {});
    } finally {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  }

  /**
   * Get current user from localStorage
   */
  getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;
    
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('authToken');
  }

  /**
   * Get auth token
   */
  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('authToken');
  }

  /**
   * Refresh auth token
   */
  async refreshToken(): Promise<boolean> {
    try {
      const response = await apiClient.post<{ token: string }>('/auth/refresh', {});
      
      if (response.data?.token) {
        localStorage.setItem('authToken', response.data.token);
        return true;
      }
      return false;
    } catch {
      this.signOut();
      return false;
    }
  }
}

export const authService = new AuthService();
