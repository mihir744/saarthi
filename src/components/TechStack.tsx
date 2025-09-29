import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Smartphone, 
  Globe, 
  Eye, 
  Shield, 
  Map, 
  BarChart3,
  Bot,
  Wallet
} from "lucide-react";

const technologies = [
  {
    icon: <Bot className="w-8 h-8" />,
    title: "Artificial Intelligence",
    description: "Machine Learning for personalized recommendations and natural language processing",
    features: ["Personalized Itineraries", "Multilingual Chatbot", "Sentiment Analysis"],
    color: "text-waterfall"
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Blockchain Security",
    description: "Decentralized verification and secure transactions for trust and transparency",
    features: ["Guide Certification", "Secure Payments", "Digital Contracts"],
    color: "text-forest"
  },
  {
    icon: <Eye className="w-8 h-8" />,
    title: "AR/VR Technology",
    description: "Immersive previews and virtual tours of destinations and cultural sites",
    features: ["Virtual Tours", "AR Navigation", "Cultural Experiences"],
    color: "text-sunset"
  },
  {
    icon: <Map className="w-8 h-8" />,
    title: "Geolocation Services",
    description: "Real-time location tracking and navigation with live transport updates",
    features: ["GPS Navigation", "Live Transport", "Location Sharing"],
    color: "text-tribal"
  }
];

const TechStack = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-earth-light/20 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            <Smartphone className="w-4 h-4 mr-2" />
            Technology Stack
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Cutting-Edge Innovation
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Built with the latest technologies to provide seamless, secure, and intelligent tourism experiences
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {technologies.map((tech, index) => (
            <Card key={index} className="group hover:shadow-elevated transition-all duration-300 border-border/50 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className={`${tech.color} group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                    {tech.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-3">{tech.title}</h3>
                    <p className="text-muted-foreground mb-4">{tech.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {tech.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Platform Stats */}
        <div className="bg-gradient-to-r from-forest/10 to-waterfall/10 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-forest mb-2">99.9%</div>
              <div className="text-muted-foreground">Platform Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-sunset mb-2">256-bit</div>
              <div className="text-muted-foreground">Encryption</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-waterfall mb-2">&lt;2s</div>
              <div className="text-muted-foreground">Response Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-tribal mb-2">24/7</div>
              <div className="text-muted-foreground">AI Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;