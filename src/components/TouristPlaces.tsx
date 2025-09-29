import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Star, Camera } from "lucide-react";

const touristPlaces = [
  {
    name: "Dassam Falls",
    location: "Taimara Village",
    distance: "40 km from Ranchi",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    highlights: ["144 ft waterfall", "Scenic beauty", "Trekking"],
    bestTime: "Oct-Mar"
  },
  {
    name: "Hundru Falls",
    location: "Ranchi",
    distance: "45 km from Ranchi",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=300&fit=crop",
    highlights: ["320 ft waterfall", "Photography", "Adventure"],
    bestTime: "Jul-Mar"
  },
  {
    name: "Jagannath Temple",
    location: "Ranchi",
    distance: "8 km from Ranchi",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1582632931401-e6c48696bb38?w=400&h=300&fit=crop",
    highlights: ["Ancient temple", "Spiritual", "Architecture"],
    bestTime: "Year round"
  },
  {
    name: "Betla National Park",
    location: "Latehar",
    distance: "150 km from Ranchi",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop",
    highlights: ["Wildlife sanctuary", "Tigers", "Safari"],
    bestTime: "Nov-May"
  },
  {
    name: "Netarhat",
    location: "Latehar",
    distance: "150 km from Ranchi",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    highlights: ["Hill station", "Sunrise point", "Cool weather"],
    bestTime: "Oct-Apr"
  },
  {
    name: "Deoghar Temple",
    location: "Deoghar",
    distance: "250 km from Ranchi",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=300&fit=crop",
    highlights: ["Baba Baidyanath", "Pilgrimage", "Sacred site"],
    bestTime: "Year round"
  }
];

const TouristPlaces = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-forest/10 text-forest border-forest/20">
            <MapPin className="w-4 h-4 mr-2" />
            Explore Jharkhand
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-forest to-sunset bg-clip-text text-transparent">
            Famous Tourist Destinations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the most breathtaking places in Jharkhand, from majestic waterfalls to ancient temples and wildlife sanctuaries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {touristPlaces.map((place, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-forest/20">
              <div className="relative overflow-hidden">
                <img 
                  src={place.image} 
                  alt={place.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">{place.rating}</span>
                </div>
                <div className="absolute top-4 left-4 bg-sunset/90 text-white px-3 py-1 rounded-full text-xs font-medium">
                  {place.bestTime}
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-foreground mb-2">{place.name}</h3>
                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    {place.location} • {place.distance}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {place.highlights.map((highlight, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs border-forest/30 text-forest">
                      {highlight}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 bg-gradient-to-r from-forest to-waterfall text-white">
                    <Camera className="w-4 h-4 mr-2" />
                    Explore
                  </Button>
                  <Button size="sm" variant="outline" className="border-forest text-forest hover:bg-forest hover:text-white">
                    <Clock className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="border-forest text-forest hover:bg-forest hover:text-white">
            View All Destinations
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TouristPlaces;