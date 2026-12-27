import { useParams, Link } from "wouter";
import { useGetCareer, getGetCareerQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Clock, TrendingUp, Briefcase, ChevronLeft, Youtube,
  BookOpen, ArrowRight, CheckCircle2, MessageCircle, Calendar
} from "lucide-react";
import { SEO } from "@/components/seo";

const phaseColors: Record<string, string> = {
  Foundation: "bg-violet-100 text-violet-700 border-violet-200",
  Entrance: "bg-amber-100 text-amber-700 border-amber-200",
  Degree: "bg-blue-100 text-blue-700 border-blue-200",
  Training: "bg-green-100 text-green-700 border-green-200",
  Intermediate: "bg-orange-100 text-orange-700 border-orange-200",
  Final: "bg-rose-100 text-rose-700 border-rose-200",
  Specialization: "bg-purple-100 text-purple-700 border-purple-200",
  Experience: "bg-teal-100 text-teal-700 border-teal-200",
  Career: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

export default function CareerDetail() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  const { data: career, isLoading, isError } = useGetCareer(id, {
    query: { enabled: !!id, queryKey: getGetCareerQueryKey(id) }
  });

  if (isLoading) {
    return (
      <>
        <SEO title="Loading Career..." description="Loading career details..." canonicalPath={`/careers/${id}`} />
        <div className="container mx-auto px-4 py-12 max-w-4xl space-y-8">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-32 w-full rounded-2xl" />
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)}
        </div>
      </div>
      </>
    );
  }

  if (isError || !career) {
    return (
      <>
        <SEO title="Career Not Found" description="The requested career page was not found." canonicalPath={`/careers/${id}`} />
        <div className="container mx-auto px-4 py-24 text-center">
          <p className="text-4xl mb-4">404</p>
          <h2 className="text-2xl font-bold mb-2">Career not found</h2>
          <Link href="/careers"><Button className="mt-4">Browse All Careers</Button></Link>
        </div>
      </>
    );
  }

  const difficultyColor = {
    beginner: "bg-green-100 text-green-700",
    intermediate: "bg-amber-100 text-amber-700",
    advanced: "bg-rose-100 text-rose-700",
  }[career.difficulty];

  return (
    <>
      <SEO
        title={career.title}
        description={career.description}
        canonicalPath={`/careers/${career.id}`}
        keywords={`${career.title}, ${career.category}, career roadmap, salary, how to become, India, career guidance, after 10th, after 12th, entrance exam, degree`}
        ogType="article"
      />
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-b">
        <div className="container mx-auto px-4 py-12 max-w-5xl">
          <Link href="/careers">
            <Button variant="ghost" size="sm" className="mb-6 -ml-2 text-muted-foreground">
              <ChevronLeft className="h-4 w-4 mr-1" /> Back to Careers
            </Button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-start gap-6">
              <div className="text-6xl">{career.icon}</div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge className="bg-primary/10 text-primary border-primary/20">{career.category}</Badge>
                  <Badge className={difficultyColor}>{career.difficulty}</Badge>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{career.title}</h1>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">{career.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary shrink-0" />
                    <div><p className="text-muted-foreground text-xs">Duration</p><p className="font-medium">{career.duration}</p></div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-primary shrink-0" />
                    <div><p className="text-muted-foreground text-xs">Avg Salary</p><p className="font-medium">{career.averageSalary}</p></div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase className="h-4 w-4 text-primary shrink-0" />
                    <div><p className="text-muted-foreground text-xs">Job Market</p><p className="font-medium">{career.jobProspects}</p></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Roadmap */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <BookOpen className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">Step-by-Step Roadmap</h2>
              </div>
              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 to-transparent" />
                <div className="space-y-4">
                  {career.roadmapSteps.map((step, idx) => (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + idx * 0.08 }}
                      className="relative pl-14"
                    >
                      <div className="absolute left-0 top-2 flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-md shadow-primary/20 z-10">
                        {idx + 1}
                      </div>
                      <div className="bg-card border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="font-semibold text-base">{step.title}</h3>
                          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${phaseColors[step.phase] ?? "bg-muted text-muted-foreground"}`}>
                            {step.phase}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{step.description}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                          <Clock className="h-3 w-3" /> {step.duration}
                        </div>
                        {step.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {step.skills.map((skill) => (
                              <div key={skill} className="flex items-center gap-1 text-xs bg-primary/5 text-primary px-2 py-0.5 rounded-full">
                                <CheckCircle2 className="h-3 w-3" /> {skill}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>

            {/* YouTube Resources */}
            {career.youtubeLinks.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <Youtube className="h-5 w-5 text-red-500" />
                  <h2 className="text-2xl font-bold">Recommended Videos</h2>
                </div>
                <div className="space-y-3">
                  {career.youtubeLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-4 bg-card border rounded-xl hover:border-red-300 hover:shadow-md transition-all group"
                      data-testid={`youtube-link-${link.id}`}
                    >
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-red-500 transition-colors">
                        <Youtube className="h-5 w-5 text-red-500 group-hover:text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm leading-snug mb-1 group-hover:text-primary transition-colors">{link.title}</p>
                        <p className="text-xs text-muted-foreground">{link.channelName}</p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{link.description}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 mt-1 group-hover:text-primary transition-colors" />
                    </a>
                  ))}
                </div>
              </motion.section>
            )}

            {/* FAQs */}
            {career.faqs.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
                </div>
                <Accordion type="single" collapsible className="space-y-2">
                  {career.faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.id}
                      value={`faq-${faq.id}`}
                      className="bg-card border rounded-xl px-5 shadow-sm"
                      data-testid={`faq-item-${faq.id}`}
                    >
                      <AccordionTrigger className="text-sm font-semibold text-left hover:no-underline py-4">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.section>
            )}
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Tags */}
              <div className="bg-card border rounded-xl p-5 shadow-sm">
                <h3 className="font-semibold mb-3 text-sm text-muted-foreground uppercase tracking-wide">Related Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {career.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                  ))}
                </div>
              </div>

              {/* CTA: Chat */}
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-5">
                <MessageCircle className="h-7 w-7 text-primary mb-3" />
                <h3 className="font-bold mb-1">Have Questions?</h3>
                <p className="text-sm text-muted-foreground mb-4">Ask our AI career guide about {career.title} and get instant answers.</p>
                <Link href="/chat">
                  <Button variant="outline" className="w-full" data-testid="button-chat-from-detail">
                    Chat with AI Guide
                  </Button>
                </Link>
              </div>

              {/* CTA: Book */}
              <div className="bg-gradient-to-br from-secondary/20 to-primary/10 border border-secondary/30 rounded-xl p-5">
                <Calendar className="h-7 w-7 text-secondary-foreground mb-3" />
                <h3 className="font-bold mb-1">Book a 1-on-1 Session</h3>
                <p className="text-sm text-muted-foreground mb-4">Get personalized guidance in a 1-on-1 session. Only <strong>₹99</strong>.</p>
                <Link href="/book">
                  <Button className="w-full shadow-md shadow-primary/20" data-testid="button-book-from-detail">
                    Book Session — ₹99 <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
