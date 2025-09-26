import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Code, 
  Database, 
  Globe, 
  Smartphone, 
  Cloud, 
  Shield, 
  Brain, 
  Palette,
  ExternalLink,
  Star,
  Clock,
  Users,
  Play
} from "lucide-react";
import Navigation from "@/components/Navigation";

const LearningTechnology = () => {
  const technologies = [
    {
      category: "Frontend Development",
      icon: Globe,
      color: "from-blue-500 to-cyan-500",
      technologies: [
        { name: "React", popularity: 95, difficulty: "Intermediate", demand: "Very High" },
        { name: "Vue.js", popularity: 78, difficulty: "Beginner", demand: "High" },
        { name: "Angular", popularity: 68, difficulty: "Advanced", demand: "High" },
        { name: "Svelte", popularity: 45, difficulty: "Intermediate", demand: "Growing" }
      ]
    },
    {
      category: "Backend Development",
      icon: Database,
      color: "from-green-500 to-emerald-500",
      technologies: [
        { name: "Node.js", popularity: 92, difficulty: "Intermediate", demand: "Very High" },
        { name: "Python", popularity: 89, difficulty: "Beginner", demand: "Very High" },
        { name: "Java", popularity: 75, difficulty: "Intermediate", demand: "High" },
        { name: "Go", popularity: 55, difficulty: "Advanced", demand: "Growing" }
      ]
    },
    {
      category: "Mobile Development",
      icon: Smartphone,
      color: "from-purple-500 to-pink-500",
      technologies: [
        { name: "React Native", popularity: 85, difficulty: "Intermediate", demand: "High" },
        { name: "Flutter", popularity: 78, difficulty: "Intermediate", demand: "Growing" },
        { name: "Swift", popularity: 65, difficulty: "Advanced", demand: "High" },
        { name: "Kotlin", popularity: 58, difficulty: "Intermediate", demand: "High" }
      ]
    },
    {
      category: "Cloud & DevOps",
      icon: Cloud,
      color: "from-orange-500 to-red-500",
      technologies: [
        { name: "AWS", popularity: 88, difficulty: "Intermediate", demand: "Very High" },
        { name: "Docker", popularity: 82, difficulty: "Intermediate", demand: "High" },
        { name: "Kubernetes", popularity: 65, difficulty: "Advanced", demand: "High" },
        { name: "Terraform", popularity: 45, difficulty: "Advanced", demand: "Growing" }
      ]
    },
    {
      category: "AI & Machine Learning",
      icon: Brain,
      color: "from-violet-500 to-purple-500",
      technologies: [
        { name: "TensorFlow", popularity: 78, difficulty: "Advanced", demand: "Very High" },
        { name: "PyTorch", popularity: 72, difficulty: "Advanced", demand: "Very High" },
        { name: "Scikit-learn", popularity: 65, difficulty: "Intermediate", demand: "High" },
        { name: "OpenAI APIs", popularity: 85, difficulty: "Intermediate", demand: "Very High" }
      ]
    },
    {
      category: "Cybersecurity",
      icon: Shield,
      color: "from-red-500 to-pink-500",
      technologies: [
        { name: "Penetration Testing", popularity: 68, difficulty: "Advanced", demand: "High" },
        { name: "Network Security", popularity: 75, difficulty: "Intermediate", demand: "High" },
        { name: "Ethical Hacking", popularity: 58, difficulty: "Advanced", demand: "Growing" },
        { name: "Security Auditing", popularity: 52, difficulty: "Advanced", demand: "High" }
      ]
    }
  ];

  const courses = [
    {
      title: "Complete React Developer Course",
      provider: "TechEd Pro",
      rating: 4.9,
      students: 45620,
      duration: "40 hours",
      level: "Beginner to Advanced",
      price: "$89",
      technologies: ["React", "Redux", "JavaScript", "CSS"],
      description: "Master React from basics to advanced concepts with real-world projects."
    },
    {
      title: "Python for Data Science",
      provider: "DataMaster",
      rating: 4.8,
      students: 38540,
      duration: "35 hours",
      level: "Beginner",
      price: "$79",
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib"],
      description: "Learn Python programming specifically for data science applications."
    },
    {
      title: "AWS Cloud Practitioner",
      provider: "CloudAcademy",
      rating: 4.7,
      students: 29340,
      duration: "25 hours",
      level: "Beginner",
      price: "$99",
      technologies: ["AWS", "EC2", "S3", "Lambda"],
      description: "Get started with Amazon Web Services and cloud computing fundamentals."
    },
    {
      title: "Machine Learning Bootcamp",
      provider: "AI Institute",
      rating: 4.9,
      students: 22180,
      duration: "60 hours",
      level: "Intermediate",
      price: "$149",
      technologies: ["Python", "TensorFlow", "Scikit-learn", "Keras"],
      description: "Comprehensive machine learning course with hands-on projects."
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-500/20 text-green-700 border-green-500/50";
      case "Intermediate": return "bg-yellow-500/20 text-yellow-700 border-yellow-500/50";
      case "Advanced": return "bg-red-500/20 text-red-700 border-red-500/50";
      default: return "bg-gray-500/20 text-gray-700 border-gray-500/50";
    }
  };

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case "Very High": return "bg-green-500/20 text-green-700 border-green-500/50";
      case "High": return "bg-blue-500/20 text-blue-700 border-blue-500/50";
      case "Growing": return "bg-purple-500/20 text-purple-700 border-purple-500/50";
      default: return "bg-gray-500/20 text-gray-700 border-gray-500/50";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-900/50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 fade-in">
            <Badge variant="secondary" className="mb-4">
              💻 Tech Learning Hub
            </Badge>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              Learning Technology
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Master the most in-demand technologies with our curated learning paths and comprehensive courses.
            </p>
          </div>

          <Tabs defaultValue="technologies" className="space-y-8">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="technologies">Tech Stack Explorer</TabsTrigger>
              <TabsTrigger value="courses">Featured Courses</TabsTrigger>
            </TabsList>

            <TabsContent value="technologies" className="space-y-8">
              <div className="grid gap-6">
                {technologies.map((category, index) => (
                  <Card key={index} className="bg-card/50 backdrop-blur-sm slide-up">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <div className={`h-10 w-10 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center`}>
                          <category.icon className="h-5 w-5 text-white" />
                        </div>
                        {category.category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {category.technologies.map((tech, techIndex) => (
                          <Card key={techIndex} className="bg-background/50 hover:bg-background/70 transition-colors">
                            <CardContent className="p-4 space-y-3">
                              <div className="flex justify-between items-center">
                                <h4 className="font-semibold">{tech.name}</h4>
                                <Badge className={getDemandColor(tech.demand)} variant="outline">
                                  {tech.demand}
                                </Badge>
                              </div>
                              
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">Popularity</span>
                                  <span className="font-medium">{tech.popularity}%</span>
                                </div>
                                <Progress value={tech.popularity} className="h-2" />
                              </div>
                              
                              <Badge className={getDifficultyColor(tech.difficulty)} variant="outline">
                                {tech.difficulty}
                              </Badge>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="courses" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                {courses.map((course, index) => (
                  <Card key={index} className="bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-300 scale-in">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <CardTitle className="text-lg">{course.title}</CardTitle>
                          <p className="text-sm text-muted-foreground">{course.provider}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">{course.price}</div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{course.description}</p>
                      
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <Star className="h-4 w-4 mx-auto mb-1 text-yellow-500" />
                          <p className="text-xs text-muted-foreground">{course.rating}</p>
                        </div>
                        <div>
                          <Clock className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                          <p className="text-xs text-muted-foreground">{course.duration}</p>
                        </div>
                        <div>
                          <Users className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                          <p className="text-xs text-muted-foreground">{course.students.toLocaleString()}</p>
                        </div>
                      </div>

                      <div>
                        <Badge className={getDifficultyColor(course.level)} variant="outline">
                          {course.level}
                        </Badge>
                      </div>

                      <div>
                        <p className="text-sm font-medium mb-2">Technologies covered:</p>
                        <div className="flex flex-wrap gap-1">
                          {course.technologies.map((tech, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">{tech}</Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2 pt-4">
                        <Button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                          <Play className="h-4 w-4 mr-2" />
                          Start Learning
                        </Button>
                        <Button variant="outline" size="icon">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Call to Action */}
          <div className="mt-12">
            <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
              <CardContent className="p-8 text-center">
                <Code className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="text-2xl font-bold mb-4">Ready to Level Up Your Skills?</h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Join millions of developers who are advancing their careers with our comprehensive technology courses.
                </p>
                <div className="flex justify-center gap-4">
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                    Browse All Courses
                  </Button>
                  <Button variant="outline">
                    Take Assessment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningTechnology;