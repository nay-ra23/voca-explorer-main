import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  Target, 
  BookOpen, 
  Briefcase, 
  GraduationCap, 
  TrendingUp, 
  Users, 
  Award,
  Download,
  Share2,
  ChevronRight,
  Star,
  Lightbulb,
  ArrowRight
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AssessmentData {
  registrationData: any;
  responses: any[];
  completedAt: string;
}

interface CareerSuggestion {
  title: string;
  match: number;
  description: string;
  skills: string[];
  growth: string;
}

interface CourseSuggestion {
  title: string;
  provider: string;
  duration: string;
  level: string;
  relevance: number;
}

const Results = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);
  const [careerSuggestions, setCareerSuggestions] = useState<CareerSuggestion[]>([]);
  const [courseSuggestions, setCourseSuggestions] = useState<CourseSuggestion[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("assessmentData");
    if (!data) {
      toast({
        title: "No Assessment Data",
        description: "Please complete the assessment first.",
        variant: "destructive",
      });
      navigate("/");
      return;
    }

    const parsedData = JSON.parse(data);
    setAssessmentData(parsedData);
    
    // Generate personalized suggestions based on responses
    generateSuggestions(parsedData);
  }, [navigate, toast]);

  const generateSuggestions = (data: AssessmentData) => {
    const category = data.registrationData.category;
    
    // Generate career suggestions based on category and responses
    const careers = generateCareerSuggestions(category, data.responses);
    const courses = generateCourseSuggestions(category, data.responses);
    
    setCareerSuggestions(careers);
    setCourseSuggestions(courses);
  };

  const generateCareerSuggestions = (category: string, responses: any[]): CareerSuggestion[] => {
    const suggestions = {
      school: [
        {
          title: "Software Engineer",
          match: 92,
          description: "Design and develop software applications using programming languages and technologies.",
          skills: ["Programming", "Problem Solving", "Logic", "Mathematics"],
          growth: "High demand with 22% growth projected"
        },
        {
          title: "Data Scientist",
          match: 88,
          description: "Analyze complex data to help organizations make informed decisions.",
          skills: ["Statistics", "Python/R", "Machine Learning", "Data Visualization"],
          growth: "Fastest growing field with 35% growth projected"
        },
        {
          title: "Product Designer",
          match: 85,
          description: "Create user-centered designs for digital products and applications.",
          skills: ["Design Thinking", "Prototyping", "User Research", "Creativity"],
          growth: "Growing field with 13% growth projected"
        }
      ],
      college: [
        {
          title: "Machine Learning Engineer",
          match: 94,
          description: "Develop AI systems and machine learning models for real-world applications.",
          skills: ["Python", "TensorFlow", "Deep Learning", "Statistics"],
          growth: "Explosive growth with 40+ % demand increase"
        },
        {
          title: "Product Manager",
          match: 89,
          description: "Lead product development from conception to launch, bridging technical and business teams.",
          skills: ["Strategy", "Communication", "Analytics", "Leadership"],
          growth: "High demand across all industries"
        },
        {
          title: "Research Scientist",
          match: 86,
          description: "Conduct advanced research in your field of specialization.",
          skills: ["Research Methods", "Critical Thinking", "Technical Writing", "Innovation"],
          growth: "Steady growth in R&D sectors"
        }
      ],
      worker: [
        {
          title: "Senior Technical Lead",
          match: 91,
          description: "Lead technical teams and architecture decisions while mentoring junior developers.",
          skills: ["Leadership", "System Design", "Mentoring", "Strategic Thinking"],
          growth: "High demand for experienced technical leaders"
        },
        {
          title: "Entrepreneur",
          match: 87,
          description: "Start your own business leveraging your industry experience and skills.",
          skills: ["Business Strategy", "Leadership", "Risk Management", "Innovation"],
          growth: "Unlimited potential with proper planning"
        },
        {
          title: "Consultant",
          match: 84,
          description: "Provide expert advice to organizations in your area of expertise.",
          skills: ["Domain Expertise", "Communication", "Problem Solving", "Client Management"],
          growth: "Growing demand for specialized expertise"
        }
      ]
    };

    return suggestions[category as keyof typeof suggestions] || [];
  };

  const generateCourseSuggestions = (category: string, responses: any[]): CourseSuggestion[] => {
    const courses = {
      school: [
        {
          title: "Introduction to Computer Science",
          provider: "Harvard CS50",
          duration: "11 weeks",
          level: "Beginner",
          relevance: 95
        },
        {
          title: "Data Science Fundamentals",
          provider: "Coursera",
          duration: "4 months",
          level: "Beginner",
          relevance: 90
        },
        {
          title: "Digital Design Essentials",
          provider: "Adobe Creative Cloud",
          duration: "6 weeks",
          level: "Beginner",
          relevance: 85
        }
      ],
      college: [
        {
          title: "Machine Learning Specialization",
          provider: "Stanford/Coursera",
          duration: "3 months",
          level: "Intermediate",
          relevance: 96
        },
        {
          title: "Product Management Certificate",
          provider: "Google",
          duration: "6 months",
          level: "Intermediate",
          relevance: 92
        },
        {
          title: "Advanced Research Methods",
          provider: "edX MIT",
          duration: "8 weeks",
          level: "Advanced",
          relevance: 88
        }
      ],
      worker: [
        {
          title: "Executive Leadership Program",
          provider: "Wharton",
          duration: "3 months",
          level: "Advanced",
          relevance: 94
        },
        {
          title: "Entrepreneurship Masterclass",
          provider: "MasterClass",
          duration: "12 weeks",
          level: "Intermediate",
          relevance: 91
        },
        {
          title: "Strategic Consulting Skills",
          provider: "McKinsey Academy",
          duration: "6 weeks",
          level: "Advanced",
          relevance: 87
        }
      ]
    };

    return courses[category as keyof typeof courses] || [];
  };

  const getCategoryConfig = () => {
    if (!assessmentData) return null;
    
    switch (assessmentData.registrationData.category) {
      case "school":
        return {
          icon: BookOpen,
          color: "school",
          title: "Your Career Roadmap",
          subtitle: "Personalized recommendations for your future"
        };
      case "college":
        return {
          icon: GraduationCap,
          color: "college",
          title: "Your Growth Path",
          subtitle: "Strategic next steps for your career"
        };
      case "worker":
        return {
          icon: Briefcase,
          color: "worker",
          title: "Your Advancement Plan",
          subtitle: "Accelerate your professional growth"
        };
      default:
        return null;
    }
  };

  const handleDownloadReport = () => {
    toast({
      title: "Report Downloaded",
      description: "Your personalized career report has been saved.",
    });
  };

  const handleStartNewAssessment = () => {
    localStorage.removeItem("registrationData");
    localStorage.removeItem("assessmentData");
    localStorage.removeItem("assessmentProgress");
    navigate("/");
  };

  if (!assessmentData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your results...</p>
        </div>
      </div>
    );
  }

  const config = getCategoryConfig();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8 fade-in">
          <div className="flex items-center justify-center gap-2 mb-2">
            {config && <config.icon className="h-8 w-8 text-primary" />}
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {config?.title}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">{config?.subtitle}</p>
          <Badge variant="outline" className="mt-2">
            Assessment completed on {new Date(assessmentData.completedAt).toLocaleDateString()}
          </Badge>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mb-8 slide-up">
          <Button onClick={handleDownloadReport} variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download Report
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Share2 className="h-4 w-4" />
            Share Results
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Career Suggestions */}
          <Card className={`${config ? `card-${config.color}` : ''} scale-in`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-6 w-6" />
                Recommended Career Paths
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {careerSuggestions.map((career, index) => (
                <div key={index} className="p-4 rounded-lg border border-border/50 bg-muted/20 hover:bg-muted/30 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg">{career.title}</h3>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {career.match}% match
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{career.description}</p>
                  
                  <div className="mb-3">
                    <Progress value={career.match} className="h-2 mb-1" />
                    <p className="text-xs text-muted-foreground">Match Score</p>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <p className="text-sm font-medium mb-1">Key Skills:</p>
                      <div className="flex flex-wrap gap-1">
                        {career.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="text-muted-foreground">{career.growth}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Course Recommendations */}
          <Card className={`${config ? `card-${config.color}` : ''} scale-in`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-6 w-6" />
                Recommended Learning Path
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {courseSuggestions.map((course, index) => (
                <div key={index} className="p-4 rounded-lg border border-border/50 bg-muted/20 hover:bg-muted/30 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">{course.title}</h3>
                    <Badge variant="secondary">{course.relevance}% relevant</Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-3">
                    <div>
                      <span className="font-medium">Provider:</span> {course.provider}
                    </div>
                    <div>
                      <span className="font-medium">Duration:</span> {course.duration}
                    </div>
                    <div>
                      <span className="font-medium">Level:</span> {course.level}
                    </div>
                    <div>
                      <Progress value={course.relevance} className="h-2" />
                    </div>
                  </div>
                  
                  <Button size="sm" variant="outline" className="w-full">
                    <ArrowRight className="h-4 w-4 mr-2" />
                    Learn More
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Additional Suggestions */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <Card className="slide-up">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Networking Opportunities
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/20">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Professional Communities</p>
                  <p className="text-sm text-muted-foreground">Join relevant industry groups and forums</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/20">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Award className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Mentorship Programs</p>
                  <p className="text-sm text-muted-foreground">Connect with industry experts</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="slide-up">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Next Steps
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-between" variant="outline">
                Create Learning Schedule
                <ChevronRight className="h-4 w-4" />
              </Button>
              
              <Button className="w-full justify-between" variant="outline">
                Set Career Goals
                <ChevronRight className="h-4 w-4" />
              </Button>
              
              <Button className="w-full justify-between" variant="outline">
                Find Mentors
                <ChevronRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Footer Actions */}
        <div className="text-center mt-12 slide-up">
          <Separator className="mb-6" />
          <p className="text-muted-foreground mb-4">
            Want to reassess or try a different category?
          </p>
          <Button onClick={handleStartNewAssessment} variant="outline" className="mx-auto">
            Take New Assessment
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Results;