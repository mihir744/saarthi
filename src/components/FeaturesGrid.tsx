import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Bot, 
  Shield, 
  Map, 
  Navigation, 
  Store, 
  BarChart3,
  Camera,
  MessageSquare,
  Star,
  Globe,
  Wallet,
  Eye
} from "lucide-react";

const features = [
  {
    icon: <Bot className="w-8 h-8" />,
    title: "AI-Powered Itinerary Planning",
    description: "Personalized travel plans based on your preferences, budget, and time constraints",
    badge: "AI-Driven",
    color: "text-waterfall"
  },
  {
    icon: <MessageSquare className="w-8 h-8" />,
    title: "Multilingual Chatbot",
    description: "24/7 assistance in Hindi, English, and regional tribal languages",
    badge: "Multilingual",
    color: "text-sunset"
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Blockchain Verification",
    description: "Secure transactions and verified guide certifications using blockchain technology",
    badge: "Secure",
    color: "text-forest"
  },
  {
    icon: <Camera className="w-8 h-8" />,
    title: "AR/VR Previews",
    description: "Immersive previews of destinations before you visit using augmented reality",
    badge: "Immersive",
    color: "text-tribal"
  },
  {
    icon: <Navigation className="w-8 h-8" />,
    title: "Real-time Transport Info",
    description: "Live updates on buses, trains, and local transport with GPS integration",
    badge: "Live Updates",
    color: "text-waterfall"
  },
  {
    icon: <Store className="w-8 h-8" />,
    title: "Local Marketplace",
    description: "Authentic tribal handicrafts, homestays, and ecotourism experiences",
    badge: "Local",
    color: "text-earth"
  },
  {
    icon: <Star className="w-8 h-8" />,
    title: "AI Sentiment Analysis",
    description: "Continuous improvement through intelligent feedback analysis",
    badge: "Smart",
    color: "text-sunset"
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: "Analytics Dashboard",
    description: "Tourism officials can monitor trends, visitor patterns, and economic impact",
    badge: "Analytics",
    color: "text-forest"
  }
];

const FeaturesGrid = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-earth-light/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            <Globe className="w-4 h-4 mr-2" />
            Platform Features
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Revolutionary Tourism Technology
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience Jharkhand like never before with cutting-edge AI, blockchain security, 
            and immersive technologies designed for modern travelers
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className={`${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-lg leading-tight">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;