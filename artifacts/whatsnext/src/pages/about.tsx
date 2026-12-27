import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Target, Heart, Lightbulb, ArrowRight, Star, BookOpen, Users, TrendingUp } from "lucide-react";
import { SEO } from "@/components/seo";

const VALUES = [
  { icon: Target, title: "Purpose-Driven", desc: "Every feature we build is designed to reduce career confusion for Indian students." },
  { icon: Heart, title: "Student-First", desc: "We believe every student deserves clear guidance, regardless of their background or budget." },
  { icon: Lightbulb, title: "Clarity Above All", desc: "No confusing jargon. Simple, honest, and actionable career guidance." },
];

const STATS = [
  { value: "53+", label: "Career Paths", icon: BookOpen },
  { value: "Free", label: "AI Chat", icon: TrendingUp },
  { value: "₹99", label: "1-on-1 Session", icon: Users },
  { value: "Real Data", label: "No Fake Reviews", icon: Star },
];

const TEAM = [
  { name: "Sravani Yammanuru", role: "Founder & Career Counselor", bio: "B.Tech graduate working as a Software Engineer. Sharing career guidance based on real experience and knowledge from my educational journey.", initial: "S", linkedin: "https://linkedin.com/in/sravani-yammanuru", email: "yammanurusravani@gmail.com" },
];

export default function About() {
  return (
    <>
      <SEO
        title="About WhatsNext"
        description="Founded by Sravani Yammanuru, WhatsNext is a free career guidance platform for Indian students. Real experience, honest advice, no fluff."
        canonicalPath="/about"
        keywords="about WhatsNext, career guidance founder, Sravani Yammanuru, free career counseling, student help, career platform India"
      />
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-b">
        <div className="container mx-auto px-4 py-20 max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-5 bg-primary/10 text-primary border-primary/20">Our Mission</Badge>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-5 leading-tight">
              Honest Career Guidance<br />
              <span className="text-primary">From Someone Who's Been There</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              WhatsNext provides real, honest career guidance from actual experience. No fake statistics, no exaggerated claims — just genuine help based on my B.Tech journey and work experience.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-10 max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <h2 className="text-3xl font-bold mb-4">Why WhatsNext?</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
              <p>
                I created WhatsNext because I remember the confusion of choosing a career path. After completing my B.Tech, I realized how important honest guidance is.
              </p>
              <p>
                Most career websites use fake stats and exaggerated claims. I wanted to build something different — real information based on actual experience.
              </p>
              <p>
                <strong className="text-foreground">WhatsNext provides honest guidance</strong> with genuine career roadmaps, real salary data, entrance exam strategies, and actual resources — no fake reviews, no exaggerated success stories.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border"
          >
            <blockquote className="text-lg font-medium leading-relaxed mb-4">
              "The best time to get career guidance is before you make the wrong choice. The second best time is now."
            </blockquote>
            <p className="text-sm text-muted-foreground">— WhatsNext Founding Principle</p>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-3">Our Values</h2>
          <p className="text-muted-foreground text-center mb-10">These principles guide everything we do.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="bg-card border rounded-2xl p-6 shadow-sm text-center"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <val.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold mb-2">{val.title}</h3>
                <p className="text-sm text-muted-foreground">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-10">Behind WhatsNext</h2>
          <div className="flex justify-center">
            {TEAM.map((member) => (
              <div key={member.name} className="bg-card border rounded-2xl p-8 shadow-sm text-center max-w-sm w-full">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary-foreground">
                  {member.initial}
                </div>
                <h3 className="font-bold text-lg">{member.name}</h3>
                <p className="text-sm text-primary mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground mb-6">{member.bio}</p>
                <div className="flex gap-3 justify-center items-center">
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 text-sm font-medium underline">
                    LinkedIn
                  </a>
                  <span className="text-muted-foreground">•</span>
                  <a href={`mailto:${member.email}`} className="text-primary hover:text-primary/80 text-sm font-medium underline">
                    {member.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-primary/10 to-secondary/10 border rounded-2xl p-10 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Find Your Path?</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm md:text-base">
            Explore 140+ career roadmaps for free, or get honest, personalized guidance from my experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/careers">
              <Button variant="outline" className="px-6" data-testid="button-explore-careers-about">
                <BookOpen className="h-4 w-4 mr-2" /> Explore Careers
              </Button>
            </Link>
            <Link href="/book">
              <Button className="px-6 shadow-md shadow-primary/20" data-testid="button-book-from-about">
                Book 1-on-1 Session <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
    </>
  );
}
