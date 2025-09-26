import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, BookOpen, Briefcase, User, Mail, Phone, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type UserCategory = "school" | "college" | "worker" | null;

interface RegistrationData {
  id: string;
  email: string;
  phone: string;
  category: UserCategory;
  // School specific
  class?: string;
  marksheet?: File;
  // College specific
  degreeType?: string;
  department?: string;
  year?: string;
  // Worker specific
  experience?: string;
  jobRole?: string;
  interests?: string[];
}

const Registration = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<RegistrationData>({
    id: "",
    email: "",
    phone: "",
    category: null,
  });

  useEffect(() => {
    // Generate unique ID
    const uniqueId = `USER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setData(prev => ({ ...prev, id: uniqueId }));
  }, []);

  const handleCategorySelect = (category: UserCategory) => {
    setData(prev => ({ ...prev, category }));
    setStep(2);
  };

  const handleBasicInfoSubmit = () => {
    if (!data.email || !data.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    setStep(3);
  };

  const handleFinalSubmit = () => {
    // Save to localStorage for now (will be replaced with Supabase)
    localStorage.setItem("registrationData", JSON.stringify(data));
    
    toast({
      title: "Registration Complete!",
      description: "Redirecting to assessment...",
    });
    
    setTimeout(() => {
      navigate("/assessment");
    }, 1500);
  };

  const getCategoryConfig = () => {
    switch (data.category) {
      case "school":
        return {
          icon: BookOpen,
          color: "school",
          title: "School Student",
          description: "Discover your potential and future career paths"
        };
      case "college":
        return {
          icon: GraduationCap,
          color: "college", 
          title: "College Student",
          description: "Shape your career with personalized guidance"
        };
      case "worker":
        return {
          icon: Briefcase,
          color: "worker",
          title: "Working Professional",
          description: "Advance your career and explore new opportunities"
        };
      default:
        return null;
    }
  };

  const progress = (step / 3) * 100;
  const config = getCategoryConfig();

  return (
    <div className="min-h-screen relative overflow-hidden p-4">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(120,119,198,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,119,198,0.1),transparent_50%)]"></div>
        <div className="floating absolute top-20 right-20 w-24 h-24 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-xl"></div>
        <div className="floating absolute bottom-32 left-20 w-32 h-32 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-xl" style={{animationDelay: '2s'}}></div>
      </div>
      <div className="relative container mx-auto max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8 fade-in">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            Career Assessment Platform
          </h1>
          <p className="text-muted-foreground">Discover your ideal career path</p>
          <Badge variant="outline" className="mt-2">
            ID: {data.id}
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 slide-up">
          <Progress 
            value={progress} 
            className={`h-2 ${config ? `progress-${config.color}` : 'bg-primary'}`}
          />
          <p className="text-sm text-muted-foreground mt-2 text-center">
            Step {step} of 3
          </p>
        </div>

        {/* Step 1: Category Selection */}
        {step === 1 && (
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm scale-in">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <User className="h-6 w-6" />
                Choose Your Category
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={() => handleCategorySelect("school")}
                className="w-full h-20 btn-school"
                variant="outline"
              >
                <div className="flex items-center gap-4">
                  <BookOpen className="h-8 w-8" />
                  <div className="text-left">
                    <div className="font-semibold">School Student</div>
                    <div className="text-sm opacity-90">Class 9-12</div>
                  </div>
                </div>
              </Button>

              <Button
                onClick={() => handleCategorySelect("college")}
                className="w-full h-20 btn-college"
                variant="outline"
              >
                <div className="flex items-center gap-4">
                  <GraduationCap className="h-8 w-8" />
                  <div className="text-left">
                    <div className="font-semibold">College Student</div>
                    <div className="text-sm opacity-90">Undergraduate/Graduate</div>
                  </div>
                </div>
              </Button>

              <Button
                onClick={() => handleCategorySelect("worker")}
                className="w-full h-20 btn-worker"
                variant="outline"
              >
                <div className="flex items-center gap-4">
                  <Briefcase className="h-8 w-8" />
                  <div className="text-left">
                    <div className="font-semibold">Working Professional</div>
                    <div className="text-sm opacity-90">Career advancement</div>
                  </div>
                </div>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Basic Information */}
        {step === 2 && config && (
          <Card className={`card-${config.color} scale-in`}>
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <config.icon className="h-6 w-6" />
                {config.title}
              </CardTitle>
              <p className="text-muted-foreground">{config.description}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="pl-10"
                    value={data.email}
                    onChange={(e) => setData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="pl-10"
                    value={data.phone}
                    onChange={(e) => setData(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  Back
                </Button>
                <Button onClick={handleBasicInfoSubmit} className="flex-1">
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Category Specific Information */}
        {step === 3 && config && (
          <Card className={`card-${config.color} scale-in`}>
            <CardHeader className="text-center">
              <CardTitle>Additional Information</CardTitle>
              <p className="text-muted-foreground">Help us personalize your experience</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {data.category === "school" && (
                <>
                  <div className="space-y-2">
                    <Label>Select Class</Label>
                    <Select value={data.class} onValueChange={(value) => setData(prev => ({ ...prev, class: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="9">Class 9</SelectItem>
                        <SelectItem value="10">Class 10</SelectItem>
                        <SelectItem value="11">Class 11</SelectItem>
                        <SelectItem value="12">Class 12</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Upload Marksheet (Optional)</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                    </div>
                  </div>
                </>
              )}

              {data.category === "college" && (
                <>
                  <div className="space-y-2">
                    <Label>Degree Type</Label>
                    <Select value={data.degreeType} onValueChange={(value) => setData(prev => ({ ...prev, degreeType: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select degree type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="medical">Medical</SelectItem>
                        <SelectItem value="engineering">Engineering</SelectItem>
                        <SelectItem value="graduation">Graduation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Department</Label>
                    <Input
                      placeholder="e.g., Computer Science, Mechanical, etc."
                      value={data.department}
                      onChange={(e) => setData(prev => ({ ...prev, department: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Current Year</Label>
                    <Select value={data.year} onValueChange={(value) => setData(prev => ({ ...prev, year: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1st Year</SelectItem>
                        <SelectItem value="2">2nd Year</SelectItem>
                        <SelectItem value="3">3rd Year</SelectItem>
                        <SelectItem value="4">4th Year</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              {data.category === "worker" && (
                <>
                  <div className="space-y-2">
                    <Label>Years of Experience</Label>
                    <Input
                      placeholder="e.g., 3 years"
                      value={data.experience}
                      onChange={(e) => setData(prev => ({ ...prev, experience: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Current Job Role</Label>
                    <Input
                      placeholder="e.g., Software Developer, Marketing Manager"
                      value={data.jobRole}
                      onChange={(e) => setData(prev => ({ ...prev, jobRole: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Areas of Interest</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Technology", "Marketing", "Finance", "Healthcare", "Education", "Design"].map((interest) => (
                        <div key={interest} className="flex items-center space-x-2">
                          <Checkbox
                            id={interest}
                            checked={data.interests?.includes(interest)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setData(prev => ({ 
                                  ...prev, 
                                  interests: [...(prev.interests || []), interest] 
                                }));
                              } else {
                                setData(prev => ({ 
                                  ...prev, 
                                  interests: prev.interests?.filter(i => i !== interest) 
                                }));
                              }
                            }}
                          />
                          <Label htmlFor={interest} className="text-sm">{interest}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                  Back
                </Button>
                <Button onClick={handleFinalSubmit} className="flex-1">
                  Start Assessment
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Registration;