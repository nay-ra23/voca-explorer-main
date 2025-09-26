// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

// API Service for backend communication
class ApiService {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // User Registration
  async registerUser(userData: any): Promise<{ userId: string; message: string }> {
    return this.request('/users/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  // Get User by ID
  async getUserById(userId: string): Promise<any> {
    return this.request(`/users/${userId}`);
  }

  // Update User Profile
  async updateUserProfile(userId: string, profileData: any): Promise<any> {
    return this.request(`/users/${userId}/profile`, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  // Save Assessment Progress
  async saveAssessmentProgress(userId: string, assessmentData: any): Promise<any> {
    return this.request(`/assessments/${userId}/progress`, {
      method: 'POST',
      body: JSON.stringify(assessmentData),
    });
  }

  // Get Assessment Progress
  async getAssessmentProgress(userId: string): Promise<any> {
    return this.request(`/assessments/${userId}/progress`);
  }

  // Submit Complete Assessment
  async submitAssessment(userId: string, assessmentData: any): Promise<any> {
    return this.request(`/assessments/${userId}/submit`, {
      method: 'POST',
      body: JSON.stringify(assessmentData),
    });
  }

  // Get Assessment Results
  async getAssessmentResults(userId: string): Promise<any> {
    return this.request(`/assessments/${userId}/results`);
  }

  // Get Career Recommendations
  async getCareerRecommendations(userId: string): Promise<any> {
    return this.request(`/recommendations/${userId}/careers`);
  }

  // Get Course Recommendations
  async getCourseRecommendations(userId: string): Promise<any> {
    return this.request(`/recommendations/${userId}/courses`);
  }

  // Get Trending Careers
  async getTrendingCareers(): Promise<any> {
    return this.request('/careers/trending');
  }

  // Get Learning Technologies
  async getLearningTechnologies(): Promise<any> {
    return this.request('/learning-technologies');
  }

  // File Upload
  async uploadFile(file: File, userId: string, fileType: string): Promise<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('userId', userId);
    formData.append('fileType', fileType);

    return this.request('/files/upload', {
      method: 'POST',
      headers: {}, // Remove Content-Type to let browser set it for FormData
      body: formData,
    });
  }

  // Contact Form Submission
  async submitContactForm(contactData: any): Promise<any> {
    return this.request('/contact', {
      method: 'POST',
      body: JSON.stringify(contactData),
    });
  }
}

export const apiService = new ApiService();
export default apiService;