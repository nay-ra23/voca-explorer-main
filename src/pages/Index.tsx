import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Users, TrendingUp, Star, ArrowRight, CheckCircle } from "lucide-react";
import Navigation from "@/components/Navigation";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Target,
      title: "Personalized Assessment",
      description: "AI-powered questions tailored to your background and goals"
    },
    {
      icon: TrendingUp,
      title: "Career Insights",
      description: "Data-driven recommendations based on industry trends"
    },
    {
      icon: Users,
      title: "Expert Guidance",
      description: "Curated learning paths and mentorship opportunities"
    },
    {
      icon: Star,
      title: "Growth Tracking",
      description: "Monitor your progress and celebrate achievements"
    }
  ];

  const benefits = [
    "Discover hidden career opportunities",
    "Get personalized learning recommendations", 
    "Connect with industry professionals",
    "Track your skill development",
    "Access curated course suggestions",
    "Receive ongoing career guidance"
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(120,119,198,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,119,198,0.1),transparent_50%)]"></div>
        <div className="floating absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-xl"></div>
        <div className="floating absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-xl" style={{animationDelay: '1s'}}></div>
      </div>

      <Navigation />
      
      {/* Hero Section */}
      <div className="relative container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto mb-16 fade-in">
          <Badge variant="secondary" className="mb-4">
            🚀 AI-Powered Career Discovery
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-6">
            Discover Your Perfect Career Path
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Take our comprehensive assessment to unlock personalized career recommendations, 
            learning paths, and growth opportunities tailored specifically for you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => navigate("/registration")}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Start Your Assessment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 h-auto border-purple-500/50 hover:bg-purple-500/10"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 slide-up">
          {features.map((feature, index) => (
            <Card key={index} className="glass hover:scale-105 transition-all duration-500 group relative overflow-hidden">
              {/* Animated border */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
              <CardHeader className="text-center relative z-10">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4 pulse-glow group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-lg text-foreground group-hover:text-white transition-colors duration-300">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-sm text-muted-foreground text-center group-hover:text-white/80 transition-colors duration-300">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="scale-in">
            <h2 className="text-3xl font-bold mb-6">Why Choose Our Platform?</h2>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-muted-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          
          <Card className="glass relative overflow-hidden scale-in group">
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-pink-500/15 to-cyan-500/20 opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500"></div>
            
            <CardHeader className="relative z-10">
              <CardTitle className="text-2xl bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">Ready to Begin?</CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <p className="text-muted-foreground mb-6">
                Join thousands of professionals who have discovered their ideal career path through our platform.
              </p>
              <div className="space-y-3 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  <span>15-minute assessment</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  <span>Instant personalized results</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                  <span>Actionable recommendations</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-pink-400"></div>
                  <span>Ongoing support</span>
                </div>
              </div>
              <Button 
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                onClick={() => navigate("/registration")}
              >
                Get Started Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center slide-up">
          <h3 className="text-2xl font-bold mb-4">Start Your Career Journey Today</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Take the first step towards a fulfilling career that aligns with your interests, 
            skills, and aspirations.
          </p>
          <Button 
            size="lg"
            onClick={() => navigate("/registration")}
            className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-lg px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Begin Assessment
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
