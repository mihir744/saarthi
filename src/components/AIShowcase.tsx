import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import aiChatbot from "@/assets/ai-chatbot.jpg";
import { Bot, MessageCircle, Languages, Calendar, MapPin, Send } from "lucide-react";
import { useState } from "react";

const AIShowcase = () => {
  const [messages, setMessages] = useState([
    { type: "bot", text: "Namaste! I'm your AI travel assistant for Jharkhand. How can I help you today?", time: "10:30 AM" },
    { type: "user", text: "I want to visit waterfalls and experience tribal culture. Can you plan a 3-day itinerary?", time: "10:31 AM" },
    { type: "bot", text: "Perfect! Based on your interests, I recommend: Day 1 - Dassam Falls & tribal village stay, Day 2 - Hundru Falls & handicraft shopping, Day 3 - Jonha Falls & cultural performances. Would you like detailed timings and transport options?", time: "10:32 AM" }
  ]);

  return (
    <section className="py-20 bg-gradient-to-r from-forest/5 to-waterfall/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="outline" className="mb-4">
              <Bot className="w-4 h-4 mr-2" />
              AI Assistant
            </Badge>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Your Intelligent Travel Companion
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Our AI chatbot understands your preferences and creates personalized experiences. 
              Communicate in your preferred language and get instant, accurate recommendations.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <Languages className="w-5 h-5 text-sunset" />
                <span className="text-foreground font-medium">Multilingual Support</span>
                <Badge variant="secondary" className="text-xs">Hindi, English, Santhali</Badge>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-forest" />
                <span className="text-foreground font-medium">Smart Itinerary Planning</span>
                <Badge variant="secondary" className="text-xs">AI-Optimized</Badge>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-waterfall" />
                <span className="text-foreground font-medium">Real-time Recommendations</span>
                <Badge variant="secondary" className="text-xs">Location-based</Badge>
              </div>
            </div>
            
            <Button className="bg-gradient-to-r from-forest to-waterfall text-white border-none shadow-soft hover:shadow-elevated">
              <MessageCircle className="w-5 h-5 mr-2" />
              Try AI Assistant
            </Button>
          </div>
          
          <div className="relative">
            <Card className="bg-card/80 backdrop-blur-sm border-border/50 shadow-elevated">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-forest to-waterfall flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Jharkhand AI Guide</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Online</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
                  {messages.map((message, index) => (
                    <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs px-4 py-2 rounded-2xl ${
                        message.type === 'user' 
                          ? 'bg-gradient-to-r from-sunset to-tribal text-white' 
                          : 'bg-muted text-foreground'
                      }`}>
                        <p className="text-sm">{message.text}</p>
                        <span className="text-xs opacity-70 mt-1 block">{message.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Ask about places to visit..."
                    className="flex-1 px-4 py-2 rounded-full border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-forest"
                  />
                  <Button size="sm" className="rounded-full bg-forest hover:bg-forest/90">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-sunset to-tribal rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-forest to-waterfall rounded-full opacity-30 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIShowcase;