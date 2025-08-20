import { useQuery } from "@tanstack/react-query";

interface GlobalStats {
  totalVisits: number;
  activeProviders: number;
  pointsAwarded: number;
  categories: number;
}

export default function StatsBar() {
  const { data: stats, isLoading } = useQuery<GlobalStats>({
    queryKey: ["/api/stats"],
  });

  if (isLoading) {
    return (
      <section className="bg-gradient-to-r from-sharepion-primary to-blue-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-8 bg-white/20 rounded mb-1"></div>
                <div className="h-4 bg-white/10 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!stats) return null;

  return (
    <section className="bg-gradient-to-r from-sharepion-primary to-blue-600 text-white py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">{stats.totalVisits.toLocaleString()}</div>
            <div className="text-sm opacity-90">Total Visits</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.activeProviders.toLocaleString()}</div>
            <div className="text-sm opacity-90">Active Providers</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.pointsAwarded.toLocaleString()}</div>
            <div className="text-sm opacity-90">Points Awarded</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{stats.categories}</div>
            <div className="text-sm opacity-90">Categories</div>
          </div>
        </div>
      </div>
    </section>
  );
}
