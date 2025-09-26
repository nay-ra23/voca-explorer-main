import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { 
  Home, 
  Phone, 
  User, 
  Star, 
  TrendingUp, 
  BookOpen,
  ArrowLeft,
  Menu
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Contact", path: "/contact", icon: Phone },
    { name: "Profile", path: "/profile", icon: User },
    { name: "Recommendations", path: "/recommendations", icon: Star },
    { name: "Trending Careers", path: "/trending-careers", icon: TrendingUp },
    { name: "Learning Technology", path: "/learning-technology", icon: BookOpen },
  ];

  const handleBack = () => {
    window.history.back();
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/20 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-lg">
      {/* Gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-purple-500/50 via-pink-500/50 to-cyan-500/50"></div>
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Back Button */}
        {location.pathname !== "/" && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBack}
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        )}

        {/* Logo/Brand */}
        <div className="flex items-center space-x-3">
          <div className="relative h-10 w-10 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 flex items-center justify-center pulse-glow">
            <span className="text-sm font-bold text-white">CA</span>
          </div>
          <div className="hidden sm:block">
            <span className="font-bold text-lg bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">Career Assessment</span>
            <div className="text-xs text-muted-foreground">Discover Your Path</div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navItems.map((item) => (
              <NavigationMenuItem key={item.path}>
                <NavigationMenuLink
                  className={cn(
                    "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
                    isActive(item.path) && "bg-accent text-accent-foreground"
                  )}
                  onClick={() => navigate(item.path)}
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.name}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border/20 bg-background/90 backdrop-blur-xl">
          <div className="container px-4 py-4">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  variant={isActive(item.path) ? "secondary" : "ghost"}
                  className="justify-start group hover:bg-purple-500/10 hover:text-white transition-all duration-300"
                  onClick={() => {
                    navigate(item.path);
                    setIsOpen(false);
                  }}
                >
                  <item.icon className="h-4 w-4 mr-3 group-hover:scale-110 transition-transform duration-200" />
                  {item.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;