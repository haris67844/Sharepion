import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { Star, MapPin, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Provider } from "@shared/schema";

export default function FeaturedProviders() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  const { data: providers, isLoading } = useQuery<Provider[]>({
    queryKey: ["/api/providers/featured"],
  });

  const visitMutation = useMutation({
    mutationFn: async (providerId: string) => {
      const provider = providers?.find(p => p.id === providerId);
      await apiRequest("POST", "/api/visits", {
        providerId,
        pointsEarned: provider?.pointsAwarded || 25,
      });
    },
    onSuccess: (_, providerId) => {
      const provider = providers?.find(p => p.id === providerId);
      toast({
        title: "Visit Confirmed!",
        description: `You've earned +${provider?.pointsAwarded || 25} points for visiting this provider.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/user/stats"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Sign In Required",
          description: "Please sign in to visit providers and earn points.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 1000);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to record visit",
        variant: "destructive",
      });
    },
  });

  const handleVisitProvider = (providerId: string) => {
    if (!isAuthenticated) {
      toast({
        title: "Sign In Required",
        description: "Please sign in to visit providers and earn points.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 1000);
      return;
    }
    visitMutation.mutate(providerId);
  };

  if (isLoading) {
    return (
      <section className="mb-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Top Rated Providers</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <div className="w-full h-48 bg-gray-200"></div>
              <CardContent className="p-6">
                <div className="h-6 bg-gray-200 rounded mb-3"></div>
                <div className="h-4 bg-gray-200 rounded mb-3"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    );
  }

  if (!providers?.length) {
    return (
      <section className="mb-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Top Rated Providers</h2>
        </div>
        <div className="text-center py-12">
          <p className="text-gray-500">No featured providers available</p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Top Rated Providers</h2>
        <Link href="/providers" className="text-sharepion-primary hover:text-blue-600 font-semibold">
          View All
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {providers.map((provider) => (
          <Card key={provider.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="w-full h-48 bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center">
              <div className="text-4xl">
                {provider.name.includes("Auto") || provider.name.includes("Mechanic") ? "🔧" :
                 provider.name.includes("Style") || provider.name.includes("Fashion") ? "👕" :
                 provider.name.includes("Fix") || provider.name.includes("Repair") ? "🏠" :
                 "📦"}
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <Link href={`/provider/${provider.id}`} className="font-bold text-lg text-gray-900 hover:text-sharepion-primary">
                  {provider.name}
                </Link>
                <div className="flex items-center">
                  <div className="flex star-rating mr-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={14} 
                        className={i < Math.floor(parseFloat(provider.rating || "0")) 
                          ? "fill-current text-star" 
                          : "text-gray-300"
                        } 
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 text-sm">
                    {parseFloat(provider.rating || "0").toFixed(1)}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center text-gray-600 mb-3">
                <MapPin className="mr-2" size={16} />
                <span>{provider.location}</span>
              </div>
              
              <div className="flex items-center text-gray-600 mb-4">
                <Tag className="mr-2" size={16} />
                <span>{provider.description || "Service Provider"}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  <span>{provider.visitCount || 0} visits</span> • 
                  <span className="text-success font-semibold"> +{provider.pointsAwarded} pts</span>
                </div>
                <Button 
                  className="btn-primary"
                  onClick={() => handleVisitProvider(provider.id)}
                  disabled={visitMutation.isPending}
                >
                  {visitMutation.isPending ? "Recording..." : "Visit Shop"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
