// User Types
export interface User {
  id: string;
  email: string;
  phoneNumber: string;
  category: 'school' | 'college' | 'worker';
  createdAt: string;
  updatedAt: string;
}

export interface SchoolProfile {
  class: string;
  marksheetUrl?: string;
}

export interface CollegeProfile {
  degreeType: 'medical' | 'engineering' | 'graduation';
  department: string;
  year: string;
}

export interface WorkerProfile {
  yearsOfExperience: number;
  currentJobRole: string;
  interests: string[];
}

export type UserProfile = SchoolProfile | CollegeProfile | WorkerProfile;

// Assessment Types
export interface Question {
  id: string;
  text: string;
  options: string[];
  category: 'school' | 'college' | 'worker';
  type: 'single' | 'multiple';
}

export interface Answer {
  questionId: string;
  selectedOptions: string[];
}

export interface AssessmentProgress {
  userId: string;
  answers: Answer[];
  currentQuestionIndex: number;
  isCompleted: boolean;
  savedAt: string;
}

export interface AssessmentResult {
  userId: string;
  score: number;
  strengths: string[];
  recommendations: {
    careers: CareerRecommendation[];
    courses: CourseRecommendation[];
  };
  completedAt: string;
}

// Recommendation Types
export interface CareerRecommendation {
  id: string;
  title: string;
  description: string;
  matchPercentage: number;
  requiredSkills: string[];
  averageSalary: string;
  growthProspects: string;
  category: string;
}

export interface CourseRecommendation {
  id: string;
  title: string;
  provider: string;
  description: string;
  duration: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  price: string;
  rating: number;
  url: string;
  category: string;
}

// Contact Types
export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// File Upload Types
export interface FileUpload {
  id: string;
  userId: string;
  fileName: string;
  fileType: string;
  fileUrl: string;
  uploadedAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface ApiError {
  success: false;
  error: string;
  message: string;
}