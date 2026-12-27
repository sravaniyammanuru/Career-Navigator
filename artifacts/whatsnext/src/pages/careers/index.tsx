import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useListCareers, getListCareersQueryKey, useListCareerCategories, getListCareerCategoriesQueryKey } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, BookOpen, Clock, TrendingUp, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/seo";

export default function Careers() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  
  const { data: careers, isLoading } = useListCareers(
    { search: searchQuery, category: selectedCategory },
    { query: { queryKey: getListCareersQueryKey({ search: searchQuery, category: selectedCategory }) } }
  );

  const { data: categories } = useListCareerCategories({
    query: { queryKey: getListCareerCategoriesQueryKey() }
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Update URL without full reload (wouter doesn't have a great way to do query params only, so we'll just let the state update trigger the refetch)
  };

  return (
    <>
      <SEO
        title="Explore 140+ Career Paths"
        description="Browse 140+ career paths with detailed roadmaps, salary data, and step-by-step guidance. Filter by category, search by interest, and find your perfect career."
        canonicalPath="/careers"
        keywords="career paths, career list, after 10th, after 12th, engineering careers, medical careers, commerce careers, arts careers, government jobs, science careers, career guide"
      />
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Explore Careers</h1>
          <p className="text-muted-foreground">Discover detailed roadmaps for all 140 career paths.</p>
        </div>
        
        <form onSubmit={handleSearch} className="w-full md:w-auto flex relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Search careers..." 
            className="pl-9 pr-4 rounded-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-6">
          <motion.div className="bg-gradient-to-br from-white to-amber-50/30 dark:from-card dark:to-amber-950/10 border border-amber-200/60 dark:border-amber-900/30 rounded-2xl p-5 shadow-sm sticky top-24 hover:shadow-lg hover:shadow-amber-200/20 dark:hover:shadow-amber-900/20 transition-all duration-300">
            <div className="flex items-center gap-2 font-semibold mb-4 text-lg text-foreground">
              <Filter className="h-5 w-5 text-amber-500 dark:text-amber-400" />
              Categories
            </div>
            <div className="space-y-1.5">
              <button
                onClick={() => setSelectedCategory("")}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${
                  selectedCategory === "" ? "bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-md shadow-amber-200/40" : "hover:bg-amber-50 dark:hover:bg-amber-900/20 text-foreground"
                }`}
              >
                All Categories
              </button>
              {categories?.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium flex justify-between items-center ${
                    selectedCategory === cat.name ? "bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-md shadow-amber-200/40" : "hover:bg-amber-50 dark:hover:bg-amber-900/20 text-foreground"
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                    selectedCategory === cat.name ? "bg-white/20" : "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400"
                  }`}>
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
          
        </aside>

        {/* Main Content */}
        <main className="flex-1 w-full">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex flex-col space-y-4">
                  <Skeleton className="h-48 w-full rounded-xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : careers && careers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {careers.map((career, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  key={career.id}
                >
                  <Link href={`/careers/${career.id}`}>
                    <motion.div
                      whileHover={{ y: -10, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="group flex flex-col h-full overflow-hidden rounded-2xl border border-amber-200/60 dark:border-amber-900/30 bg-gradient-to-br from-white to-amber-50/20 dark:from-card dark:to-amber-950/10 shadow-sm transition-all duration-300 cursor-pointer hover:border-amber-400 dark:hover:border-amber-700 hover:shadow-lg hover:shadow-amber-200/20 dark:hover:shadow-amber-900/20"
                    >
                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex justify-between items-start mb-4 gap-2">
                          <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border border-amber-200/40 dark:border-amber-800/40">
                            {career.category}
                          </span>
                          {career.featured && (
                            <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-sm">
                              ⭐ Popular
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl font-bold mb-2 group-hover:text-amber-700 transition-colors duration-200">{career.title}</h3>
                        <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                          {career.description}
                        </p>

                        <div className="grid grid-cols-2 gap-3 mt-auto pt-4 border-t border-amber-100/60 dark:border-amber-900/30 text-sm">
                          <div className="flex items-center gap-1.5 text-muted-foreground">
                            <Clock className="h-3.5 w-3.5 text-amber-400" />
                            <span className="truncate">{career.duration}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-muted-foreground">
                            <TrendingUp className="h-3.5 w-3.5 text-amber-400" />
                            <span className="truncate capitalize">{career.difficulty}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-emerald-600 font-medium col-span-2">
                            <Briefcase className="h-3.5 w-3.5" />
                            <span>{career.averageSalary}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center border rounded-xl border-dashed bg-muted/10">
              <BookOpen className="h-16 w-16 text-muted-foreground/50 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No careers found</h3>
              <p className="text-muted-foreground max-w-md">
                We couldn't find any careers matching your search criteria. Try adjusting your filters or search terms.
              </p>
              <Button 
                variant="outline" 
                className="mt-6"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("");
                }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
    </>
  );
}