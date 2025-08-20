import { useQuery } from "@tanstack/react-query";
import { Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@shared/schema";

interface LeaderboardEntry {
  user: User;
  totalPoints: number;
  visitCount: number;
  rank: number;
}

export default function PointsLeaderboard() {
  const { user: currentUser } = useAuth();
  const { data: leaderboard, isLoading } = useQuery<LeaderboardEntry[]>({
    queryKey: ["/api/leaderboard"],
  });

  if (isLoading) {
    return (
      <section className="mb-12">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Trophy className="text-yellow-500 mr-3" />
              Points Leaderboard
            </h2>
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg animate-pulse">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gray-200 rounded-full mr-4"></div>
                    <div>
                      <div className="h-5 w-32 bg-gray-200 rounded mb-1"></div>
                      <div className="h-4 w-24 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="h-6 w-16 bg-gray-200 rounded mb-1"></div>
                    <div className="h-4 w-12 bg-gray-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  if (!leaderboard?.length) {
    return (
      <section className="mb-12">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Trophy className="text-yellow-500 mr-3" />
              Points Leaderboard
            </h2>
            <div className="text-center py-8">
              <p className="text-gray-500">No leaderboard data available</p>
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return "bg-sharepion-primary";
      case 2: return "bg-gray-400";
      case 3: return "bg-amber-600";
      default: return "bg-gray-300";
    }
  };

  const currentUserEntry = currentUser ? 
    leaderboard.find(entry => entry.user.id === currentUser.id) : null;

  return (
    <section className="mb-12">
      <Card>
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Trophy className="text-yellow-500 mr-3" />
            Points Leaderboard
          </h2>
          
          <div className="space-y-4">
            {leaderboard.slice(0, 5).map((entry) => (
              <div 
                key={entry.user.id} 
                className={`flex items-center justify-between p-4 rounded-lg ${
                  currentUser && entry.user.id === currentUser.id 
                    ? 'bg-blue-50 border-2 border-sharepion-primary' 
                    : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-8 h-8 ${getRankColor(entry.rank)} text-white rounded-full flex items-center justify-center font-bold mr-4`}>
                    {entry.rank}
                  </div>
                  <div>
                    <div className={`font-semibold ${currentUser && entry.user.id === currentUser.id ? 'text-sharepion-primary' : 'text-gray-900'}`}>
                      {currentUser && entry.user.id === currentUser.id ? 'You' : 
                       entry.user.firstName && entry.user.lastName ? 
                       `${entry.user.firstName} ${entry.user.lastName}` : 
                       entry.user.email || 'Anonymous User'}
                    </div>
                    <div className="text-sm text-gray-500">
                      {entry.visitCount} visits this month
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sharepion-primary text-lg">
                    {entry.totalPoints.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-500">points</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 text-center">
            <Link href="/leaderboard">
              <Button variant="ghost" className="text-sharepion-primary hover:text-blue-600 font-semibold">
                View Full Leaderboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
