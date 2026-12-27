import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Compass, Menu, X, ArrowRight, User, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/theme-provider";

export function Layout({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/careers", label: "Explore Careers" },
    { href: "/chat", label: "AI Guide" },
    { href: "/about", label: "About" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md border-b-primary/10 shadow-sm shadow-primary/5">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Compass className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight">WhatsNext</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className={`text-sm font-medium px-3 py-2 rounded-lg transition-all duration-200 ${
                    location === link.href 
                      ? "text-primary bg-primary/10" 
                      : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {link.label}
                </motion.div>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={theme}
                    initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  </motion.div>
                </AnimatePresence>
              </Button>
            </motion.div>
            <Link href="/admin">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200">
                  <User className="h-5 w-5" />
                </Button>
              </motion.div>
            </Link>
            <Link href="/book">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button className="rounded-full px-6 font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-200 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70">
                  Book Session <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <>
            {/* Backdrop — clicking outside closes menu */}
            <div
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            {/* Mobile Menu Panel */}
            <div className="relative z-50 md:hidden border-b bg-background animate-in slide-in-from-top-2">
              <div className="flex flex-col space-y-3 p-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <motion.div
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      className={`text-base font-medium px-3 py-2 rounded-lg transition-all duration-200 ${
                        location === link.href ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted hover:text-primary"
                      }`}
                    >
                      {link.label}
                    </motion.div>
                  </Link>
                ))}
                <div className="pt-2 flex flex-col gap-2">
                  <Button
                    variant="outline"
                    onClick={toggleTheme}
                    className="w-full justify-center gap-2"
                  >
                    {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                    {theme === "dark" ? "Light Mode" : "Dark Mode"}
                  </Button>
                  <Link href="/book">
                    <Button className="w-full justify-center">Book Session</Button>
                  </Link>
                  <Link href="/admin">
                    <Button variant="outline" className="w-full justify-center">Admin Login</Button>
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t bg-muted/20 border-t-primary/10 py-12 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="bg-primary p-1.5 rounded-lg">
                  <Compass className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl tracking-tight">WhatsNext</span>
              </Link>
              <p className="text-muted-foreground max-w-sm">
                Honest career guidance for Indian students. Explore paths, understand roadmaps, and make confident choices based on real experience.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-foreground">Explore</h3>
              <ul className="space-y-2">
                <li><Link href="/careers"><motion.span whileHover={{ x: 2 }} className="text-muted-foreground hover:text-primary transition-colors text-sm inline-block">All Careers</motion.span></Link></li>
                <li><Link href="/chat"><motion.span whileHover={{ x: 2 }} className="text-muted-foreground hover:text-primary transition-colors text-sm inline-block">AI Guide</motion.span></Link></li>
                <li><Link href="/book"><motion.span whileHover={{ x: 2 }} className="text-muted-foreground hover:text-primary transition-colors text-sm inline-block">1-on-1 Sessions</motion.span></Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-foreground">Legal</h3>
              <ul className="space-y-2">
                <li><Link href="/about"><motion.span whileHover={{ x: 2 }} className="text-muted-foreground hover:text-primary transition-colors text-sm inline-block">About Us</motion.span></Link></li>
                <li><span className="text-muted-foreground text-sm">Privacy Policy</span></li>
                <li><span className="text-muted-foreground text-sm">Terms of Service</span></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground flex flex-col items-center">
            <p>&copy; {new Date().getFullYear()} WhatsNext. Built for students.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}