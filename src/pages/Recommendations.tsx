import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Star, ExternalLink, Clock, Users, Target, BookOpen, Award } from "lucide-react";
import Navigation from "@/components/Navigation";

const Recommendations = () => {
  const courses = [
    {
      title: "Full Stack Web Development",
      provider: "TechEd Academy",
      duration: "12 weeks",
      rating: 4.8,
      students: 15420,
      price: "$299",
      level: "Intermediate",
      match: 95,
      skills: ["React", "Node.js", "MongoDB", "Express"],
      description: "Master modern web development with hands-on projects and real-world applications."
    },
    {
      title: "Data Science with Python",
      provider: "DataLearn",
      duration: "16 weeks",
      rating: 4.9,
      students: 12350,
      price: "$399",
      level: "Beginner",
      match: 88,
      skills: ["Python", "Pandas", "Machine Learning", "SQL"],
      description: "Learn data analysis, visualization, and machine learning with Python."
    },
    {
      title: "Digital Marketing Mastery",
      provider: "Marketing Pro",
      duration: "8 weeks",
      rating: 4.7,
      students: 8960,
      price: "$199",
      level: "Beginner",
      match: 82,
      skills: ["SEO", "Social Media", "Google Ads", "Analytics"],
      description: "Comprehensive digital marketing course covering all major platforms and strategies."
    },
    {
      title: "Cloud Computing with AWS",
      provider: "CloudMaster",
      duration: "10 weeks",
      rating: 4.6,
      students: 9870,
      price: "$349",
      level: "Intermediate",
      match: 78,
      skills: ["AWS", "Docker", "Kubernetes", "DevOps"],
      description: "Master cloud infrastructure and deployment with Amazon Web Services."
    }
  ];

  const careerPaths = [
    {
      title: "Software Engineer",
      match: 92,
      salary: "$75,000 - $120,000",
      growth: "High",
      description: "Design and develop software applications and systems",
      requirements: ["Programming skills", "Problem-solving", "Team collaboration"],
      companies: ["Google", "Microsoft", "Apple", "Amazon"]
    },
    {
      title: "Data Analyst",
      match: 85,
      salary: "$55,000 - $85,000",
      growth: "Very High",
      description: "Analyze data to help businesses make informed decisions",
      requirements: ["Statistical analysis", "SQL", "Data visualization"],
      companies: ["Netflix", "Uber", "Airbnb", "Tesla"]
    },
    {
      title: "UX Designer",
      match: 78,
      salary: "$60,000 - $95,000",
      growth: "High",
      description: "Create user-friendly interfaces and improve user experience",
      requirements: ["Design thinking", "Prototyping", "User research"],
      companies: ["Adobe", "Spotify", "Slack", "Figma"]
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner": return "bg-green-500/20 text-green-700 border-green-500/50";
      case "Intermediate": return "bg-yellow-500/20 text-yellow-700 border-yellow-500/50";
      case "Advanced": return "bg-red-500/20 text-red-700 border-red-500/50";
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
              🎯 Personalized for You
            </Badge>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              Your Recommendations
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Based on your assessment results, here are the best courses and career paths tailored for your interests and goals.
            </p>
          </div>

          {/* Career Paths Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Target className="h-6 w-6 text-primary" />
              Recommended Career Paths
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careerPaths.map((career, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-300 scale-in">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-lg">{career.title}</CardTitle>
                      <Badge variant="outline" className="bg-green-500/20 text-green-700 border-green-500/50">
                        {career.match}% match
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Match Score</span>
                        <span className="font-medium">{career.match}%</span>
                      </div>
                      <Progress value={career.match} className="h-2" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{career.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Salary Range</span>
                        <span className="text-sm text-primary">{career.salary}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Growth</span>
                        <Badge variant="outline" className="text-xs">{career.growth}</Badge>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Key Requirements:</p>
                      <div className="flex flex-wrap gap-1">
                        {career.requirements.map((req, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">{req}</Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Top Companies:</p>
                      <div className="flex flex-wrap gap-1">
                        {career.companies.slice(0, 3).map((company, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">{company}</Badge>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full mt-4" variant="outline">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Courses Section */}
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              Recommended Courses
            </h2>
            <div className="grid lg:grid-cols-2 gap-6">
              {courses.map((course, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-300 slide-up">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <CardTitle className="text-lg mb-1">{course.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">{course.provider}</p>
                      </div>
                      <Badge variant="outline" className="bg-blue-500/20 text-blue-700 border-blue-500/50">
                        {course.match}% match
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Course Match</span>
                        <span className="font-medium">{course.match}%</span>
                      </div>
                      <Progress value={course.match} className="h-2" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{course.description}</p>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Badge className={getLevelColor(course.level)}>{course.level}</Badge>
                        <span className="text-2xl font-bold text-primary">{course.price}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <Clock className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">{course.duration}</p>
                      </div>
                      <div>
                        <Star className="h-4 w-4 mx-auto mb-1 text-yellow-500" />
                        <p className="text-xs text-muted-foreground">{course.rating}</p>
                      </div>
                      <div>
                        <Users className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">{course.students.toLocaleString()}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Skills you'll learn:</p>
                      <div className="flex flex-wrap gap-1">
                        {course.skills.map((skill, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">{skill}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                        <Award className="h-4 w-4 mr-2" />
                        Enroll Now
                      </Button>
                      <Button variant="outline" size="icon">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;