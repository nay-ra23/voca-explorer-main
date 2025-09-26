# Database Schema for Career Assessment Platform

## MySQL Database Tables

### 1. Users Table
```sql
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone_number VARCHAR(20) NOT NULL,
    category ENUM('school', 'college', 'worker') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2. User Profiles Table
```sql
CREATE TABLE user_profiles (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    profile_data JSON NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 3. Questions Table
```sql
CREATE TABLE questions (
    id VARCHAR(36) PRIMARY KEY,
    text TEXT NOT NULL,
    options JSON NOT NULL,
    category ENUM('school', 'college', 'worker') NOT NULL,
    question_type ENUM('single', 'multiple') DEFAULT 'single',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Assessment Progress Table
```sql
CREATE TABLE assessment_progress (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    answers JSON NOT NULL,
    current_question_index INT DEFAULT 0,
    is_completed BOOLEAN DEFAULT FALSE,
    saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 5. Assessment Results Table
```sql
CREATE TABLE assessment_results (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    score DECIMAL(5,2) NOT NULL,
    strengths JSON NOT NULL,
    career_recommendations JSON NOT NULL,
    course_recommendations JSON NOT NULL,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 6. Career Recommendations Table
```sql
CREATE TABLE career_recommendations (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    required_skills JSON NOT NULL,
    average_salary VARCHAR(100),
    growth_prospects TEXT,
    category VARCHAR(100),
    is_trending BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 7. Course Recommendations Table
```sql
CREATE TABLE course_recommendations (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    provider VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    duration VARCHAR(100),
    level ENUM('beginner', 'intermediate', 'advanced'),
    price VARCHAR(100),
    rating DECIMAL(2,1),
    url VARCHAR(500),
    category VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 8. File Uploads Table
```sql
CREATE TABLE file_uploads (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_type VARCHAR(100) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 9. Contact Messages Table
```sql
CREATE TABLE contact_messages (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 10. Learning Technologies Table
```sql
CREATE TABLE learning_technologies (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100),
    difficulty_level ENUM('beginner', 'intermediate', 'advanced'),
    prerequisites TEXT,
    learning_path JSON,
    resources JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Spring Boot Entities

### User Entity
```java
@Entity
@Table(name = "users")
public class User {
    @Id
    private String id;
    
    @Column(nullable = false, unique = true)
    private String email;
    
    @Column(name = "phone_number", nullable = false)
    private String phoneNumber;
    
    @Enumerated(EnumType.STRING)
    private UserCategory category;
    
    @CreationTimestamp
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Getters and setters
}
```

### Assessment Progress Entity
```java
@Entity
@Table(name = "assessment_progress")
public class AssessmentProgress {
    @Id
    private String id;
    
    @Column(name = "user_id", nullable = false)
    private String userId;
    
    @Column(columnDefinition = "JSON")
    private String answers;
    
    @Column(name = "current_question_index")
    private Integer currentQuestionIndex = 0;
    
    @Column(name = "is_completed")
    private Boolean isCompleted = false;
    
    @UpdateTimestamp
    @Column(name = "saved_at")
    private LocalDateTime savedAt;
    
    // Getters and setters
}
```

## Required Spring Boot Dependencies

```xml
<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
        <groupId>mysql</groupId>
        <artifactId>mysql-connector-java</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-validation</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-actuator</artifactId>
    </dependency>
</dependencies>
```

## API Endpoints to Implement

### User Management
- POST `/api/users/register` - Register new user
- GET `/api/users/{userId}` - Get user details
- PUT `/api/users/{userId}/profile` - Update user profile

### Assessment
- POST `/api/assessments/{userId}/progress` - Save assessment progress
- GET `/api/assessments/{userId}/progress` - Get assessment progress
- POST `/api/assessments/{userId}/submit` - Submit complete assessment
- GET `/api/assessments/{userId}/results` - Get assessment results

### Recommendations
- GET `/api/recommendations/{userId}/careers` - Get career recommendations
- GET `/api/recommendations/{userId}/courses` - Get course recommendations

### General Data
- GET `/api/careers/trending` - Get trending careers
- GET `/api/learning-technologies` - Get learning technologies

### File Management
- POST `/api/files/upload` - Upload files

### Contact
- POST `/api/contact` - Submit contact form