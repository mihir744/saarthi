import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import tribalCrafts from "@/assets/tribal-crafts.jpg";
import { Store, Star, MapPin, Heart, ShoppingBag, Shield } from "lucide-react";

const marketplaceItems = [
  {
    title: "Handwoven Sohrai Art",
    price: "₹2,500",
    rating: 4.8,
    location: "Hazaribagh",
    verified: true,
    category: "Handicrafts"
  },
  {
    title: "Tribal Homestay Experience",
    price: "₹1,200/night",
    rating: 4.9,
    location: "Dumka",
    verified: true,
    category: "Homestays"
  },
  {
    title: "Traditional Dokra Jewelry",
    price: "₹850",
    rating: 4.7,
    location: "Dhanbad",
    verified: true,
    category: "Handicrafts"
  },
  {
    title: "Ecotourism Trek Package",
    price: "₹3,500",
    rating: 4.9,
    location: "Netarhat",
    verified: true,
    category: "Ecotourism"
  }
];

const MarketplacePreview = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            <Store className="w-4 h-4 mr-2" />
            Local Marketplace
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Authentic Tribal Experiences
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover genuine handicrafts, book verified homestays, and support local communities 
            through our blockchain-secured marketplace
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src={tribalCrafts} 
              alt="Tribal Handicrafts" 
              className="rounded-2xl shadow-elevated w-full h-96 object-cover"
            />
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-forest" />
              <div>
                <h3 className="font-semibold text-foreground">Blockchain Verified</h3>
                <p className="text-muted-foreground">All sellers and products are authenticated</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Heart className="w-6 h-6 text-sunset" />
              <div>
                <h3 className="font-semibold text-foreground">Support Local Communities</h3>
                <p className="text-muted-foreground">Direct purchases benefit tribal artisans</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Star className="w-6 h-6 text-tribal" />
              <div>
                <h3 className="font-semibold text-foreground">Quality Guaranteed</h3>
                <p className="text-muted-foreground">AI-powered quality assessment and reviews</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {marketplaceItems.map((item, index) => (
            <Card key={index} className="group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border-border/50">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {item.category}
                  </Badge>
                  {item.verified && (
                    <Shield className="w-4 h-4 text-forest" />
                  )}
                </div>
                <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-forest">{item.price}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-tribal text-tribal" />
                      <span className="text-sm font-medium">{item.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {item.location}
                  </div>
                  
                  <Button className="w-full bg-gradient-to-r from-forest to-waterfall text-white border-none hover:shadow-soft group-hover:scale-105 transition-transform duration-200">
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    {item.category === 'Homestays' ? 'Book Stay' : 'Add to Cart'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-forest text-forest hover:bg-forest hover:text-white">
            <Store className="w-5 h-5 mr-2" />
            Explore Full Marketplace
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MarketplacePreview;