import { User, PaginatedResponse } from '@/types';
import { apiClient } from '@/lib/api-client';

class UserService {
  /**
   * Get all users with pagination
   */
  async getAllUsers(page: number = 1, limit: number = 10): Promise<PaginatedResponse<User>> {
    try {
      const response = await apiClient.get<PaginatedResponse<User>>(
        `/users?page=${page}&limit=${limit}`
      );
      return response.data || { items: [], total: 0, page, limit, totalPages: 0 };
    } catch (error) {
      console.error('Failed to fetch users:', error);
      return { items: [], total: 0, page, limit, totalPages: 0 };
    }
  }

  /**
   * Get user by ID
   */
  async getUserById(userId: string): Promise<User | null> {
    try {
      const response = await apiClient.get<User>(`/users/${userId}`);
      return response.data || null;
    } catch (error) {
      console.error(`Failed to fetch user ${userId}:`, error);
      return null;
    }
  }

  /**
   * Update user profile
   */
  async updateUser(userId: string, data: Partial<User>): Promise<User | null> {
    try {
      const response = await apiClient.put<User>(`/users/${userId}`, data);
      
      // Update localStorage if it's the current user
      const currentUser = localStorage.getItem('user');
      if (currentUser) {
        const parsed = JSON.parse(currentUser);
        if (parsed.id === userId) {
          localStorage.setItem('user', JSON.stringify({ ...parsed, ...data }));
        }
      }
      
      return response.data || null;
    } catch (error) {
      console.error(`Failed to update user ${userId}:`, error);
      return null;
    }
  }

  /**
   * Delete user
   */
  async deleteUser(userId: string): Promise<boolean> {
    try {
      await apiClient.delete(`/users/${userId}`);
      return true;
    } catch (error) {
      console.error(`Failed to delete user ${userId}:`, error);
      return false;
    }
  }

  /**
   * Search users by name or email
   */
  async searchUsers(query: string): Promise<User[]> {
    try {
      const response = await apiClient.get<User[]>(`/users/search?q=${encodeURIComponent(query)}`);
      return response.data || [];
    } catch (error) {
      console.error('Failed to search users:', error);
      return [];
    }
  }

  /**
   * Upload user avatar
   */
  async uploadAvatar(userId: string, file: File): Promise<string | null> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await apiClient.post<{ url: string }>(
        `/users/${userId}/avatar`,
        formData
      );
      return response.data?.url || null;
    } catch (error) {
      console.error('Failed to upload avatar:', error);
      return null;
    }
  }
}

export const userService = new UserService();
