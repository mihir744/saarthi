import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mountain, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-background to-earth-light/20 border-t border-border/50">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-forest to-waterfall rounded-lg flex items-center justify-center">
                <Mountain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Jharkhand Tourism</h3>
                <Badge variant="secondary" className="text-xs">AI-Powered Platform</Badge>
              </div>
            </div>
            <p className="text-muted-foreground">
              Discover the beauty of Jharkhand with cutting-edge technology, 
              authentic experiences, and verified local guides.
            </p>
            <div className="flex gap-3">
              <Button variant="ghost" size="sm">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Youtube className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#" className="block text-muted-foreground hover:text-forest transition-colors">
                Destinations
              </a>
              <a href="#" className="block text-muted-foreground hover:text-forest transition-colors">
                AI Itinerary Planner
              </a>
              <a href="#" className="block text-muted-foreground hover:text-forest transition-colors">
                Verified Guides
              </a>
              <a href="#" className="block text-muted-foreground hover:text-forest transition-colors">
                Tribal Experiences
              </a>
              <a href="#" className="block text-muted-foreground hover:text-forest transition-colors">
                Marketplace
              </a>
            </div>
          </div>
          
          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Support</h4>
            <div className="space-y-2">
              <a href="#" className="block text-muted-foreground hover:text-forest transition-colors">
                Help Center
              </a>
              <a href="#" className="block text-muted-foreground hover:text-forest transition-colors">
                Safety Guidelines
              </a>
              <a href="#" className="block text-muted-foreground hover:text-forest transition-colors">
                Blockchain Verification
              </a>
              <a href="#" className="block text-muted-foreground hover:text-forest transition-colors">
                Community Guidelines
              </a>
              <a href="#" className="block text-muted-foreground hover:text-forest transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-forest" />
                <span className="text-muted-foreground text-sm">
                  Tourism Bhawan, Ranchi, Jharkhand
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-forest" />
                <span className="text-muted-foreground text-sm">
                  +91 651 224 4000
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-forest" />
                <span className="text-muted-foreground text-sm">
                  info@jharkhandt ourism.gov.in
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 Jharkhand Tourism Board. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-forest transition-colors">Terms</a>
            <a href="#" className="hover:text-forest transition-colors">Privacy</a>
            <a href="#" className="hover:text-forest transition-colors">Cookies</a>
            <a href="#" className="hover:text-forest transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;