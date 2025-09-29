import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/jharkhand-hero.jpg";
import { MapPin, Sparkles, Users } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-forest via-earth to-sunset">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent animate-pulse"></div>
      </div>
      
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 mix-blend-overlay"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <div className="mb-8">
          <h1 className="font-playfair text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-white via-tribal to-sunset bg-clip-text text-transparent drop-shadow-2xl">
            SAARTHI
          </h1>
          <p className="font-poppins text-lg md:text-xl text-white/90 font-medium tracking-widest uppercase">
            YOUR JHARKHAND JOURNEY BEGINS HERE
          </p>
        </div>
        
        <p className="font-poppins text-xl md:text-2xl mb-12 max-w-4xl mx-auto text-white/95 leading-relaxed font-light">
          Discover the untamed beauty of Jharkhand - from cascading waterfalls and ancient temples 
          to vibrant tribal culture and pristine wilderness. Let us guide you through an unforgettable journey.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" variant="default" className="font-poppins bg-gradient-to-r from-sunset to-forest hover:from-forest hover:to-sunset text-white border-none shadow-2xl transform hover:scale-105 transition-all duration-300">
            <MapPin className="w-5 h-5 mr-2" />
            Plan Your Journey
          </Button>
          <Button size="lg" variant="outline" className="font-poppins bg-gradient-to-r from-waterfall to-tribal border-none text-white hover:from-tribal hover:to-waterfall transform hover:scale-105 transition-all duration-300 shadow-2xl">
            <Users className="w-5 h-5 mr-2" />
            Connect with Guides
          </Button>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center backdrop-blur-sm bg-white/10 rounded-xl p-4">
            <div className="font-playfair text-3xl font-bold text-tribal">50+</div>
            <div className="font-poppins text-white/90 text-sm">Tourist Destinations</div>
          </div>
          <div className="text-center backdrop-blur-sm bg-white/10 rounded-xl p-4">
            <div className="font-playfair text-3xl font-bold text-tribal">500+</div>
            <div className="font-poppins text-white/90 text-sm">Verified Guides</div>
          </div>
          <div className="text-center backdrop-blur-sm bg-white/10 rounded-xl p-4">
            <div className="font-playfair text-3xl font-bold text-tribal">24/7</div>
            <div className="font-poppins text-white/90 text-sm">AI Assistance</div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;