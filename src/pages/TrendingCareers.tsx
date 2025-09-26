import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, Minus, DollarSign, Users, ChevronRight } from "lucide-react";
import Navigation from "@/components/Navigation";

const TrendingCareers = () => {
  const trendingCareers = [
    {
      title: "AI/ML Engineer",
      growth: "+35%",
      trend: "up",
      salary: "$95,000 - $180,000",
      demand: 95,
      description: "Design and implement machine learning models and AI systems",
      skills: ["Python", "TensorFlow", "PyTorch", "Data Science"],
      companies: ["OpenAI", "Google", "Meta", "Tesla"],
      remote: true,
      timeToHire: "2-4 weeks"
    },
    {
      title: "Cybersecurity Specialist",
      growth: "+28%",
      trend: "up",
      salary: "$75,000 - $140,000",
      demand: 89,
      description: "Protect organizations from digital threats and security breaches",
      skills: ["Network Security", "Penetration Testing", "Risk Assessment"],
      companies: ["CrowdStrike", "Palo Alto", "Cisco", "IBM"],
      remote: true,
      timeToHire: "3-5 weeks"
    },
    {
      title: "Cloud Architect",
      growth: "+25%",
      trend: "up",
      salary: "$110,000 - $200,000",
      demand: 92,
      description: "Design and manage cloud infrastructure and migration strategies",
      skills: ["AWS", "Azure", "Docker", "Kubernetes"],
      companies: ["Amazon", "Microsoft", "Google Cloud", "Salesforce"],
      remote: true,
      timeToHire: "4-6 weeks"
    },
    {
      title: "Data Scientist",
      growth: "+22%",
      trend: "up",
      salary: "$85,000 - $165,000",
      demand: 87,
      description: "Extract insights from data to drive business decisions",
      skills: ["Python", "R", "SQL", "Statistics"],
      companies: ["Netflix", "Spotify", "Uber", "Airbnb"],
      remote: true,
      timeToHire: "3-5 weeks"
    },
    {
      title: "DevOps Engineer",
      growth: "+20%",
      trend: "up",
      salary: "$80,000 - $150,000",
      demand: 85,
      description: "Streamline development and deployment processes",
      skills: ["CI/CD", "Docker", "Jenkins", "Infrastructure as Code"],
      companies: ["GitLab", "Docker", "Red Hat", "HashiCorp"],
      remote: true,
      timeToHire: "2-4 weeks"
    },
    {
      title: "UX/UI Designer",
      growth: "+18%",
      trend: "up",
      salary: "$65,000 - $120,000",
      demand: 78,
      description: "Create intuitive and engaging user experiences",
      skills: ["Figma", "Sketch", "User Research", "Prototyping"],
      companies: ["Adobe", "Figma", "Canva", "Dribbble"],
      remote: true,
      timeToHire: "2-3 weeks"
    },
    {
      title: "Traditional Marketing",
      growth: "-5%",
      trend: "down",
      salary: "$45,000 - $85,000",
      demand: 45,
      description: "Traditional advertising and marketing approaches",
      skills: ["Print Media", "Radio", "TV Advertising"],
      companies: ["WPP", "Omnicom", "Publicis"],
      remote: false,
      timeToHire: "6-8 weeks"
    },
    {
      title: "Manual QA Tester",
      growth: "-8%",
      trend: "down",
      salary: "$40,000 - $70,000",
      demand: 38,
      description: "Manual testing of software applications",
      skills: ["Manual Testing", "Bug Reporting", "Test Cases"],
      companies: ["Various Software Companies"],
      remote: false,
      timeToHire: "4-6 weeks"
    }
  ];

  const industries = [
    { name: "Technology", growth: "+32%", jobs: 24500 },
    { name: "Healthcare", growth: "+18%", jobs: 18200 },
    { name: "Finance", growth: "+15%", jobs: 12800 },
    { name: "Education", growth: "+12%", jobs: 9600 },
    { name: "Manufacturing", growth: "+8%", jobs: 15400 },
    { name: "Retail", growth: "-3%", jobs: 8900 }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="h-4 w-4 text-green-500" />;
      case "down": return <TrendingDown className="h-4 w-4 text-red-500" />;
      default: return <Minus className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up": return "text-green-500";
      case "down": return "text-red-500";
      default: return "text-yellow-500";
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
              📈 Market Insights
            </Badge>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              Trending Careers
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the hottest career opportunities based on market demand, salary trends, and industry growth.
            </p>
          </div>

          {/* Industry Overview */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Industry Growth Overview</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {industries.map((industry, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm scale-in">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold">{industry.name}</h3>
                      <span className={`font-bold ${industry.growth.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                        {industry.growth}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{industry.jobs.toLocaleString()} new jobs</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Trending Careers */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Career Opportunities</h2>
            <div className="space-y-6">
              {trendingCareers.map((career, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-300 slide-up">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl flex items-center gap-2">
                          {career.title}
                          {career.remote && <Badge variant="secondary" className="text-xs">Remote</Badge>}
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-2">
                          {getTrendIcon(career.trend)}
                          <span className={`font-bold ${getTrendColor(career.trend)}`}>{career.growth}</span>
                          <span className="text-sm text-muted-foreground">growth this year</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">{career.salary}</div>
                        <div className="text-sm text-muted-foreground">avg. salary</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{career.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Market Demand</span>
                        <span className="font-medium">{career.demand}%</span>
                      </div>
                      <Progress value={career.demand} className="h-2" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium mb-2">Required Skills:</p>
                        <div className="flex flex-wrap gap-1">
                          {career.skills.map((skill, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">{skill}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium mb-2">Top Hiring Companies:</p>
                        <div className="flex flex-wrap gap-1">
                          {career.companies.slice(0, 3).map((company, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">{company}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-border/50">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>Time to hire: {career.timeToHire}</span>
                        </div>
                      </div>
                      <Button variant="outline" className="group">
                        View Jobs
                        <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Ready to Start Your Career Journey?</h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Take our assessment to discover which trending careers align with your skills and interests.
                </p>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  Take Assessment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingCareers;