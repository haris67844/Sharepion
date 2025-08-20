import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SearchSectionProps {
  onSearch?: (query: string) => void;
  onFilterCategory?: (category: string) => void;
}

export default function SearchSection({ onSearch, onFilterCategory }: SearchSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onSearch?.(query);
  };

  return (
    <section className="bg-white border-b border-gray-200 py-6">
      <div className="max-w-4xl mx-auto px-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="text-gray-400" size={20} />
          </div>
          <Input
            type="text"
            className="w-full pl-10 pr-4 py-3 text-lg border-gray-300 focus:ring-2 focus:ring-sharepion-primary focus:border-transparent"
            placeholder="Search for services, providers, or locations..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-2 mt-4">
          <Button 
            className="btn-primary rounded-full text-sm"
            onClick={() => onFilterCategory?.("all")}
          >
            All Categories
          </Button>
          <Button 
            variant="secondary"
            className="rounded-full text-sm"
            onClick={() => onFilterCategory?.("top-rated")}
          >
            Top Rated
          </Button>
          <Button 
            variant="secondary"
            className="rounded-full text-sm"
            onClick={() => onFilterCategory?.("near-me")}
          >
            Near Me
          </Button>
          <Button 
            variant="secondary"
            className="rounded-full text-sm"
            onClick={() => onFilterCategory?.("new")}
          >
            New Providers
          </Button>
        </div>
      </div>
    </section>
  );
}
