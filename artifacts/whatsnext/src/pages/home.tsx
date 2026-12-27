import { Link } from "wouter";
import { ArrowRight, Search, BookOpen, Target, Sparkles, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetFeaturedCareers, getGetFeaturedCareersQueryKey, useListCareerCategories, getListCareerCategoriesQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useLocation } from "wouter";
import { FloatingParticles } from "@/components/particles";
import { SEO } from "@/components/seo";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: featuredCareers, isLoading: isLoadingFeatured } = useGetFeaturedCareers({
    query: { queryKey: getGetFeaturedCareersQueryKey() }
  });

  const { data: categories, isLoading: isLoadingCategories } = useListCareerCategories({
    query: { queryKey: getListCareerCategoriesQueryKey() }
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/careers?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100 }
    }
  };

  return (
    <>
      <SEO
        title="Free Career Guidance for Indian Students"
        description="Confused after 10th or 12th? Explore 140+ career paths with detailed roadmaps, real salary data, AI chatbot guidance, and honest 1-on-1 counseling for just ₹99."
        canonicalPath="/"
        keywords="career guidance, Indian students, career paths after 10th, career paths after 12th, career roadmap, AI career chatbot, career counseling, job opportunities India, NEET, JEE, UPSC, CA, MBA, engineering, medical, commerce, arts, career planning, stream selection, board exam guidance"
      />
      <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 md:pt-36 md:pb-40 overflow-hidden bg-background">
        <FloatingParticles />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
        <div className="absolute right-0 bottom-0 -z-10 h-[250px] w-[250px] rounded-full bg-secondary/20 opacity-20 blur-[100px]"></div>
        
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Your Career Compass
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]"
            >
              Discover Your True <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Career Potential</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl"
            >
              Confused about what to do after 10th or 12th? WhatsNext helps you explore career paths, understand roadmaps, and make confident choices based on real experience.
            </motion.p>
            
            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              onSubmit={handleSearch}
              className="w-full max-w-lg relative flex items-center mt-8"
            >
              <div className="absolute left-3 text-muted-foreground">
                <Search className="h-5 w-5" />
              </div>
              <Input 
                type="text" 
                placeholder="Search careers (e.g., Data Scientist, Doctor, CA)..." 
                className="pl-10 pr-24 py-6 text-base rounded-full border-muted bg-background shadow-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-hero"
              />
              <Button type="submit" className="absolute right-1.5 rounded-full px-6" data-testid="button-search-hero">
                Search
              </Button>
            </motion.form>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4 pt-4"
            >
              <Link href="/careers">
                <Button size="lg" variant="outline" className="rounded-full bg-background border-primary/20 hover:bg-primary/5">
                  <BookOpen className="mr-2 h-4 w-4" /> Explore All Paths
                </Button>
              </Link>
              <Link href="/chat">
                <Button size="lg" variant="secondary" className="rounded-full">
                  <MessageCircle className="mr-2 h-4 w-4" /> Chat with AI Guide
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-amber-50 via-white to-amber-50/50 border-y border-amber-100/50 dark:from-amber-950/20 dark:via-card dark:to-amber-950/10 dark:border-amber-900/20">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1, duration: 0.5 }} className="text-center space-y-3 group">
              <motion.div whileHover={{ scale: 1.1, rotate: -5 }} className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-200/50 dark:shadow-amber-900/30 mb-4">
                <span className="text-3xl font-bold text-white">53+</span>
              </motion.div>
              <p className="text-foreground font-semibold text-base">Career Paths Covered</p>
              <p className="text-muted-foreground text-sm">Detailed roadmaps with real data</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.5 }} className="text-center space-y-3 group">
              <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-200/50 dark:shadow-amber-900/30 mb-4">
                <span className="text-2xl font-bold text-white">Free</span>
              </motion.div>
              <p className="text-foreground font-semibold text-base">AI Chat Guidance</p>
              <p className="text-muted-foreground text-sm">24/7 career questions answered</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.5 }} className="text-center space-y-3 group">
              <motion.div whileHover={{ scale: 1.1, rotate: -5 }} className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-200/50 dark:shadow-amber-900/30 mb-4">
                <span className="text-xl font-bold text-white">₹99</span>
              </motion.div>
              <p className="text-foreground font-semibold text-base">1-on-1 Sessions</p>
              <p className="text-muted-foreground text-sm">Personalized career guidance</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Find the perfect career path in the field you are passionate about.</p>
          </div>
          
          {isLoadingCategories ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-xl" />
              ))}
            </div>
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {categories?.map((category) => (
                <motion.div key={category.name} variants={itemVariants}>
                  <Link href={`/careers?category=${encodeURIComponent(category.name)}`}>
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="group relative overflow-hidden rounded-2xl border border-amber-200/60 dark:border-amber-900/30 bg-gradient-to-br from-white to-amber-50/30 dark:from-card dark:to-amber-950/10 p-6 shadow-sm transition-all duration-300 cursor-pointer hover:border-amber-400 dark:hover:border-amber-700 hover:shadow-lg hover:shadow-amber-200/20 dark:hover:shadow-amber-900/20"
                    >
                      <div className="absolute right-0 top-0 h-32 w-32 -translate-y-10 translate-x-10 rounded-full bg-gradient-to-br from-amber-100/50 dark:from-amber-900/20 to-transparent transition-all duration-500 group-hover:scale-150"></div>
                      <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: -10 }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          className="p-3 bg-gradient-to-br from-amber-100 to-amber-50 dark:from-amber-900/40 dark:to-amber-950/20 rounded-2xl shadow-sm group-hover:from-amber-200 dark:group-hover:from-amber-900/60 group-hover:to-amber-100 dark:group-hover:to-amber-950/30 transition-all duration-300"
                        >
                          <Target className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                        </motion.div>
                        <div className="space-y-1">
                          <h3 className="font-semibold text-lg text-foreground group-hover:text-amber-700 transition-colors duration-200">{category.name}</h3>
                          <p className="text-sm text-muted-foreground font-medium">{category.count} Careers</p>
                        </div>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          whileHover={{ opacity: 1, x: 0 }}
                          className="text-xs text-amber-500 dark:text-amber-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        >
                          Explore →
                        </motion.div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Featured Careers */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Trending Careers</h2>
              <p className="text-muted-foreground max-w-2xl">Discover the most sought-after career paths for the future.</p>
            </div>
            <Link href="/careers">
              <motion.div whileHover={{ scale: 1.05, x: 4 }} whileTap={{ scale: 0.98 }}>
                <Button variant="outline" className="rounded-full hover:bg-primary/5 hover:border-primary/40 transition-all duration-200">
                  View All <motion.div whileHover={{ x: 3 }} className="inline-block"><ArrowRight className="ml-2 h-4 w-4" /></motion.div>
                </Button>
              </motion.div>
            </Link>
          </div>
          
          {isLoadingFeatured ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex flex-col space-y-4">
                  <Skeleton className="h-48 w-full rounded-xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              ))}
            </div>
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {featuredCareers?.map((career) => (
                <motion.div key={career.id} variants={itemVariants}>
                  <Link href={`/careers/${career.id}`}>
                    <motion.div
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="flex flex-col h-full overflow-hidden rounded-2xl border border-amber-200/60 dark:border-amber-900/30 bg-gradient-to-br from-white to-amber-50/20 dark:from-card dark:to-amber-950/10 shadow-sm transition-all duration-300 group cursor-pointer hover:border-amber-400 dark:hover:border-amber-700 hover:shadow-lg hover:shadow-amber-200/20 dark:hover:shadow-amber-900/20"
                    >
                      <div className="p-6 bg-gradient-to-br from-amber-50/60 to-white dark:from-amber-950/20 dark:to-card flex items-start justify-between">
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: -10 }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          className="p-3 bg-gradient-to-br from-amber-100 to-amber-50 dark:from-amber-900/40 dark:to-amber-950/20 rounded-2xl shadow-sm"
                        >
                          <Target className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                        </motion.div>
                        <span className="px-3 py-1.5 text-xs font-semibold rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400">
                          {career.category}
                        </span>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-amber-700 transition-colors duration-200">{career.title}</h3>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">{career.description}</p>

                        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-amber-100/60 dark:border-amber-900/30">
                          <span className="text-xs px-2.5 py-1.5 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 rounded-lg font-medium border border-amber-200/40 dark:border-amber-800/40">
                            {career.duration}
                          </span>
                          <span className="text-xs px-2.5 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-lg font-medium border border-emerald-200/40 dark:border-emerald-800/40">
                            {career.averageSalary}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-amber-100/50 dark:from-amber-950/20 dark:via-card dark:to-amber-950/10 z-0"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 z-0"></div>
        <div className="container relative z-10 px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">Need Personalized Guidance?</motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-lg md:text-xl text-muted-foreground">
              Book a 1-on-1 consultation with me. I'll analyze your interests, strengths, and goals to create a custom roadmap based on my experience.
            </motion.p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/book">
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="rounded-full px-8 text-lg h-14 w-full sm:w-auto shadow-lg shadow-amber-200/50 hover:shadow-xl hover:shadow-amber-300/50 transition-all duration-200 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white">
                    Book a Session (₹99)
                  </Button>
                </motion.div>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">100% satisfaction guaranteed. Detailed roadmap included.</p>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}