import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mountain, Menu, User, Settings } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-forest to-waterfall rounded-lg flex items-center justify-center">
              <Mountain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">SAARTHI</h1>
              <p className="text-xs text-muted-foreground">Your Travel Companion</p>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#destinations" className="text-foreground hover:text-forest transition-colors">
              Destinations
            </a>
            <a href="#experiences" className="text-foreground hover:text-forest transition-colors">
              Experiences
            </a>
            <a href="#marketplace" className="text-foreground hover:text-forest transition-colors">
              Marketplace
            </a>
            <a href="#guides" className="text-foreground hover:text-forest transition-colors">
              Guides
            </a>
          </nav>
          
          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden md:flex">
              <User className="w-4 h-4 mr-2" />
              Sign In
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-forest to-waterfall text-white border-none">
              Get Started
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;