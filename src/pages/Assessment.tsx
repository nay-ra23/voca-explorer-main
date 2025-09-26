import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { BookOpen, GraduationCap, Briefcase, Clock, Save, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Question {
  id: string;
  text: string;
  options: string[];
  category: string;
}

interface RegistrationData {
  id: string;
  category: "school" | "college" | "worker";
  [key: string]: any;
}

interface AssessmentResponse {
  questionId: string;
  answer: string;
}

const Assessment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [registrationData, setRegistrationData] = useState<RegistrationData | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<AssessmentResponse[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState("");

  useEffect(() => {
    // Load registration data
    const data = localStorage.getItem("registrationData");
    if (!data) {
      toast({
        title: "Registration Required",
        description: "Please complete registration first.",
        variant: "destructive",
      });
      navigate("/");
      return;
    }

    const parsedData = JSON.parse(data);
    setRegistrationData(parsedData);
    
    // Generate questions based on category
    setQuestions(generateQuestions(parsedData.category));
  }, [navigate, toast]);

  const generateQuestions = (category: string): Question[] => {
    const baseQuestions = {
      school: [
        {
          id: "school_1",
          text: "Which subject do you find most interesting?",
          options: ["Mathematics", "Science", "Literature", "History", "Arts"],
          category: "interests"
        },
        {
          id: "school_2", 
          text: "What type of activities do you enjoy most?",
          options: ["Problem solving", "Creative projects", "Group discussions", "Research", "Hands-on experiments"],
          category: "preferences"
        },
        {
          id: "school_3",
          text: "When working on a project, you prefer to:",
          options: ["Work alone and focus", "Lead a team", "Follow instructions", "Brainstorm with others", "Research thoroughly first"],
          category: "workstyle"
        },
        {
          id: "school_4",
          text: "Your ideal career would involve:",
          options: ["Helping people", "Creating something new", "Solving complex problems", "Working with technology", "Teaching others"],
          category: "career_aspirations"
        },
        {
          id: "school_5",
          text: "What motivates you most?",
          options: ["Making a difference", "Financial success", "Recognition", "Learning new things", "Stability"],
          category: "motivation"
        }
      ],
      college: [
        {
          id: "college_1",
          text: "What aspect of your field interests you most?",
          options: ["Theoretical concepts", "Practical applications", "Research opportunities", "Industry connections", "Innovation potential"],
          category: "specialization"
        },
        {
          id: "college_2",
          text: "How do you prefer to learn new skills?",
          options: ["Online courses", "Hands-on practice", "Mentorship", "Group projects", "Self-study"],
          category: "learning_style"
        },
        {
          id: "college_3",
          text: "What type of work environment appeals to you?",
          options: ["Corporate office", "Startup atmosphere", "Remote work", "Laboratory", "Field work"],
          category: "work_environment"
        },
        {
          id: "college_4",
          text: "Which industry excites you most?",
          options: ["Technology", "Healthcare", "Finance", "Education", "Entertainment"],
          category: "industry_preference"
        },
        {
          id: "college_5",
          text: "Your ideal internship would focus on:",
          options: ["Real project work", "Networking", "Skill development", "Research", "Leadership opportunities"],
          category: "experience_goals"
        }
      ],
      worker: [
        {
          id: "worker_1",
          text: "How satisfied are you with your current career path?",
          options: ["Very satisfied", "Somewhat satisfied", "Neutral", "Somewhat dissatisfied", "Very dissatisfied"],
          category: "job_satisfaction"
        },
        {
          id: "worker_2",
          text: "What aspect of your job do you enjoy most?",
          options: ["Problem solving", "Team collaboration", "Leadership opportunities", "Creative freedom", "Skill development"],
          category: "job_aspects"
        },
        {
          id: "worker_3",
          text: "What would you like to improve in your career?",
          options: ["Technical skills", "Leadership abilities", "Industry knowledge", "Network connections", "Work-life balance"],
          category: "improvement_areas"
        },
        {
          id: "worker_4",
          text: "In the next 5 years, you want to:",
          options: ["Advance in current role", "Switch careers", "Start your own business", "Gain expertise", "Achieve better balance"],
          category: "future_goals"
        },
        {
          id: "worker_5",
          text: "What new area interests you most?",
          options: ["Artificial Intelligence", "Digital Marketing", "Data Science", "Project Management", "Entrepreneurship"],
          category: "new_interests"
        }
      ]
    };

    return baseQuestions[category as keyof typeof baseQuestions] || [];
  };

  const getCategoryConfig = () => {
    if (!registrationData) return null;
    
    switch (registrationData.category) {
      case "school":
        return {
          icon: BookOpen,
          color: "school",
          title: "School Assessment",
          description: "Discovering your interests and potential"
        };
      case "college":
        return {
          icon: GraduationCap,
          color: "college",
          title: "College Assessment", 
          description: "Shaping your academic and career journey"
        };
      case "worker":
        return {
          icon: Briefcase,
          color: "worker",
          title: "Professional Assessment",
          description: "Advancing your career path"
        };
      default:
        return null;
    }
  };

  const handleAnswerChange = (value: string) => {
    setCurrentAnswer(value);
  };

  const handleNext = () => {
    if (!currentAnswer) {
      toast({
        title: "Please select an answer",
        description: "Choose one option to continue.",
        variant: "destructive",
      });
      return;
    }

    // Save response
    const newResponse: AssessmentResponse = {
      questionId: questions[currentQuestionIndex].id,
      answer: currentAnswer
    };

    const updatedResponses = [...responses];
    const existingIndex = updatedResponses.findIndex(r => r.questionId === newResponse.questionId);
    
    if (existingIndex >= 0) {
      updatedResponses[existingIndex] = newResponse;
    } else {
      updatedResponses.push(newResponse);
    }
    
    setResponses(updatedResponses);

    // Move to next question or finish
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentAnswer("");
    } else {
      // Complete assessment
      const assessmentData = {
        registrationData,
        responses: updatedResponses,
        completedAt: new Date().toISOString()
      };
      
      localStorage.setItem("assessmentData", JSON.stringify(assessmentData));
      
      toast({
        title: "Assessment Complete!",
        description: "Generating your personalized results...",
      });
      
      setTimeout(() => {
        navigate("/results");
      }, 1500);
    }
  };

  const handleSaveProgress = () => {
    const progressData = {
      registrationData,
      responses,
      currentQuestionIndex,
      currentAnswer,
      savedAt: new Date().toISOString()
    };
    
    localStorage.setItem("assessmentProgress", JSON.stringify(progressData));
    
    toast({
      title: "Progress Saved",
      description: "You can continue later from where you left off.",
    });
  };

  if (!registrationData || questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading assessment...</p>
        </div>
      </div>
    );
  }

  const config = getCategoryConfig();
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen relative overflow-hidden p-4">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(120,119,198,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,119,198,0.1),transparent_50%)]"></div>
        <div className="floating absolute top-32 left-10 w-20 h-20 bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-full blur-xl"></div>
        <div className="floating absolute bottom-20 right-16 w-28 h-28 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-xl" style={{animationDelay: '1.5s'}}></div>
      </div>
      <div className="relative container mx-auto max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8 fade-in">
          <div className="flex items-center justify-center gap-2 mb-2">
            {config && <config.icon className="h-8 w-8 text-primary" />}
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {config?.title}
            </h1>
          </div>
          <p className="text-muted-foreground">{config?.description}</p>
          <Badge variant="outline" className="mt-2">
            User ID: {registrationData.id}
          </Badge>
        </div>

        {/* Progress */}
        <div className="mb-8 slide-up">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Question {currentQuestionIndex + 1} of {questions.length}</span>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
          </div>
          <Progress 
            value={progress} 
            className={`h-3 ${config ? `progress-${config.color}` : 'bg-primary'}`}
          />
        </div>

        {/* Question Card */}
        <Card className={`${config ? `card-${config.color}` : ''} mb-6 scale-in glass relative overflow-hidden`}>
          {/* Progress indicator on top */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
          
          <CardHeader className="relative">
            <CardTitle className="text-xl leading-relaxed bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent">
              {currentQuestion.text}
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <RadioGroup value={currentAnswer} onValueChange={handleAnswerChange} className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <div key={index} className="group flex items-center space-x-3 p-4 rounded-xl border border-border/30 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300 cursor-pointer">
                  <RadioGroupItem value={option} id={`option-${index}`} className="group-hover:scale-110 transition-transform duration-200" />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="flex-1 cursor-pointer text-sm leading-relaxed group-hover:text-white transition-colors duration-300"
                  >
                    {option}
                  </Label>
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-between slide-up">
          <Button 
            variant="outline" 
            onClick={handleSaveProgress}
            className="flex items-center gap-2"
          >
            <Save className="h-4 w-4" />
            Save Progress
          </Button>
          
          <div className="flex gap-2">
            {currentQuestionIndex > 0 && (
              <Button 
                variant="outline" 
                onClick={() => {
                  setCurrentQuestionIndex(currentQuestionIndex - 1);
                  setCurrentAnswer(responses.find(r => r.questionId === questions[currentQuestionIndex - 1].id)?.answer || "");
                }}
              >
                Previous
              </Button>
            )}
            
            <Button 
              onClick={handleNext}
              className="flex items-center gap-2"
              disabled={!currentAnswer}
            >
              {currentQuestionIndex === questions.length - 1 ? "Complete Assessment" : "Next Question"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Time Indicator */}
        <div className="flex items-center justify-center gap-2 mt-6 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>Estimated time remaining: {Math.max(1, questions.length - currentQuestionIndex - 1)} minutes</span>
        </div>
      </div>
    </div>
  );
};

export default Assessment;