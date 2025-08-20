import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { User, Menu, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import logoUrl from "@assets/ChatGPT Image Aug 14, 2025, 02_06_45 AM_1755281204392.png";

interface UserStats {
  totalPoints: number;
  shopsVisited: number;
  reviewsGiven: number;
}

export default function Header() {
  const { user, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { data: stats } = useQuery<UserStats>({
    queryKey: ["/api/user/stats"],
    enabled: isAuthenticated,
  });

  return (
    <header className="bg-black text-white px-4 py-4 lg:px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <img src={logoUrl} alt="SharePion Logo" className="h-20" />
            <span className="text-2xl font-bold">SharePion</span>
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className="hover:text-sharepion-primary transition-colors">
            Browse Services
          </Link>
          <Link href="/leaderboard" className="hover:text-sharepion-primary transition-colors">
            Leaderboard
          </Link>
        </nav>
        
        <div className="flex items-center space-x-3">
          {isAuthenticated && stats && (
            <div className="hidden sm:flex items-center bg-sharepion-primary px-3 py-2 rounded-full text-sm font-semibold">
              <Coins className="mr-2" size={16} />
              <span>{stats.totalPoints.toLocaleString()} pts</span>
            </div>
          )}
          
          <div className="flex items-center space-x-2">
            {isAuthenticated ? (
              <Button 
                variant="secondary" 
                size="sm"
                className="rounded-full w-10 h-10 p-0"
                onClick={() => window.location.href = "/api/logout"}
              >
                <User size={18} />
              </Button>
            ) : (
              <Button 
                variant="secondary" 
                size="sm"
                onClick={() => window.location.href = "/api/login"}
              >
                Sign In
              </Button>
            )}
            
            <Button
              variant="secondary"
              size="sm"
              className="rounded-full w-10 h-10 p-0 md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu size={18} />
            </Button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden mt-4 border-t border-gray-800 pt-4">
          <nav className="space-y-2">
            <Link 
              href="/" 
              className="block hover:text-sharepion-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Browse Services
            </Link>
            <Link 
              href="/leaderboard" 
              className="block hover:text-sharepion-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Leaderboard
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
