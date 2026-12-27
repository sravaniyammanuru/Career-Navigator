import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { useCreateRegistration, useCreatePaymentOrder, useVerifyPayment, useListCareers, getListCareersQueryKey } from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, Shield, Clock, Star, ArrowRight, Sparkles, Copy, Upload, Smartphone, ChevronLeft, ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/seo";

// Update this to your real PhonePe / Google Pay / any UPI ID
const PHONEPE_UPI_ID = import.meta.env.VITE_UPI_ID || "";
const UPI_LINK = `upi://pay?pa=${PHONEPE_UPI_ID}&pn=WhatsNext&am=99&cu=INR&tn=Career%20Consultation`;

const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Enter a valid 10-digit phone number").max(15),
  grade: z.string().min(1, "Please select your current grade"),
  domain: z.string().min(1, "Please select your domain of interest"),
  otherDomain: z.string().optional(),
  careerId: z.string().optional(),
  query: z.string().min(20, "Please describe your query in at least 20 characters").max(2000),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const GRADES = [
  "Class 9",
  "Class 10",
  "Class 11 (Science)",
  "Class 11 (Commerce)",
  "Class 11 (Arts)",
  "Class 12 (Science)",
  "Class 12 (Commerce)",
  "Class 12 (Arts)",
  "Diploma / ITI",
  "Graduation Year 1 (B.Tech / BA / BCom / BSc etc.)",
  "Graduation Year 2",
  "Graduation Year 3",
  "Graduation Year 4 (B.Tech / B.Arch / BHM 4th Year)",
  "Graduation Year 5 (MBBS / B.Arch 5th Year)",
  "Post Graduation (Masters / MBA)",
  "Working Professional",
  "Career Change / Re-skilling",
];

const DOMAINS = [
  "Technology / IT",
  "Medical / Healthcare",
  "Commerce / Finance",
  "Management / MBA",
  "Government / Civil Services",
  "Law / Legal",
  "Engineering",
  "Design / Creative",
  "Media / Journalism",
  "Education / Teaching",
  "Science / Research",
  "Hospitality / Tourism",
  "Aviation",
  "Sports",
  "Others",
];

const BENEFITS = [
  { icon: "🎯", title: "Honest Guidance", desc: "Real advice based on my B.Tech and work experience" },
  { icon: "📋", title: "Career Roadmap", desc: "Step-by-step path with entrance exams, colleges, and resources" },
  { icon: "🏫", title: "Real Insights", desc: "Actual information about career prospects and salary expectations" },
  { icon: "💼", title: "Next Steps", desc: "Clear direction on what to do after your current qualification" },
];

const STEPS_HOW = [
  "Fill your details in the form",
  "Pay ₹99 via PhonePe/UPI QR code",
  "Note your UTR number & upload screenshot",
  "We confirm your session within 2 hours",
  "30–45 min video/phone call",
];

function SuccessScreen({ name }: { name: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-16 max-w-md mx-auto px-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
      >
        <CheckCircle2 className="h-12 w-12 text-green-600" />
      </motion.div>
      <h2 className="text-2xl md:text-3xl font-bold mb-3">Booking Confirmed! 🎉</h2>
      <p className="text-muted-foreground text-base md:text-lg mb-6">
        Thank you, <strong>{name}</strong>! I'll review your booking and confirm your session within 2 hours.
      </p>
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-800 mb-6">
        📧 Check your email for confirmation details. You can reach me via WhatsApp for scheduling.
      </div>
      <Badge className="bg-green-100 text-green-700 text-sm px-4 py-1.5 border border-green-200">
        ✓ Payment Received — ₹99
      </Badge>
    </motion.div>
  );
}

function StepIndicator({ currentStep }: { currentStep: 1 | 2 }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      {[1, 2].map((step) => (
        <div key={step} className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
              step <= currentStep
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/30"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {step < currentStep ? "✓" : step}
          </div>
          <span className={`text-sm font-medium ${step === currentStep ? "text-foreground" : "text-muted-foreground"}`}>
            {step === 1 ? "Your Details" : "Pay & Confirm"}
          </span>
          {step < 2 && <div className={`flex-1 h-0.5 w-10 ${step < currentStep ? "bg-primary" : "bg-muted"}`} />}
        </div>
      ))}
    </div>
  );
}

export default function Book() {
  const [step, setStep] = useState<1 | 2>(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [utrNumber, setUtrNumber] = useState("");
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const createRegistration = useCreateRegistration();
  const createPaymentOrder = useCreatePaymentOrder();
  const verifyPayment = useVerifyPayment();

  const { data: careers } = useListCareers({}, {
    query: { queryKey: getListCareersQueryKey({}) }
  });

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { name: "", email: "", phone: "", grade: "", domain: "", otherDomain: "", careerId: "", query: "" },
  });

  const selectedDomain = form.watch("domain");

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(PHONEPE_UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast({ title: "File too large", description: "Please upload a screenshot under 5MB" });
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => setScreenshot(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleStep1Submit = form.handleSubmit(() => {
    if (!PHONEPE_UPI_ID) {
      toast({ title: "Payments are currently unavailable." });
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const handleConfirmPayment = async () => {
    if (utrNumber.trim().length < 10) {
      toast({ title: "Invalid UTR", description: "Please enter your 12-digit UTR / Transaction ID from PhonePe", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    try {
      const data = form.getValues();

      // Create an internal order ID
      const order = await createPaymentOrder.mutateAsync({
        data: { amount: 99, currency: "INR", registrationData: {} }
      }) as { orderId: string; amount: number; currency: string };

      // Store the PhonePe UTR as the payment reference
      await verifyPayment.mutateAsync({
        data: { paymentId: utrNumber.trim(), orderId: order.orderId, signature: null }
      });

      // Create the registration
      const domainLabel = data.domain === "Others" && data.otherDomain ? `Domain: ${data.otherDomain}` : `Domain: ${data.domain}`;
      await createRegistration.mutateAsync({
        data: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          grade: data.grade,
          query: domainLabel + "\n\n" + data.query + (screenshot ? "\n\n[Payment screenshot uploaded]" : ""),
          careerId: data.careerId ? Number(data.careerId) : null,
          paymentId: `PhonePe_UTR:${utrNumber.trim()}`,
        }
      });

      setIsSuccess(true);
    } catch {
      toast({ title: "Booking failed", description: "Something went wrong. Please try again or contact support.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Book 1-on-1 Career Consultation"
        description="Get personalized career guidance from a real counselor. Just ₹99 for a 30-minute session with detailed roadmap. Pay via PhonePe/UPI."
        canonicalPath="/book"
        keywords="career consultation, career counseling, 1-on-1 career guidance, career advisor, book session, career help, PhonePe payment, UPI, ₹99 session"
      />
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-b py-12">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Sparkles className="h-3 w-3 mr-1" /> 1-on-1 Session
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Book Your Career Consultation
          </h1>
          <p className="text-muted-foreground text-lg">
            Get honest, personalized guidance from my experience. Pay securely via PhonePe/UPI.
          </p>
          <div className="flex items-center justify-center gap-4 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Shield className="h-4 w-4 text-green-500" /> Secure UPI Payment</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><Star className="h-4 w-4 text-amber-400" /> Personalized</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-primary" /> 30–45 min Session</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-5xl">
        {isSuccess ? (
          <SuccessScreen name={form.getValues("name")} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Main Form Area */}
            <div className="lg:col-span-3">
              <div className="bg-card border rounded-2xl p-6 shadow-sm">
                <StepIndicator currentStep={step} />

                <AnimatePresence mode="wait">
                  {step === 1 ? (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <h2 className="text-xl font-bold mb-6">Step 1: Your Details</h2>
                      <Form {...form}>
                        <form onSubmit={handleStep1Submit} className="space-y-5">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <FormField control={form.control} name="name" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Rahul Sharma" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="phone" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl>
                                  <Input placeholder="9876543210" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                          </div>

                          <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="rahul@example.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />

                          <FormField control={form.control} name="grade" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Current Grade / Level</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select your current grade" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {GRADES.map((g) => (
                                    <SelectItem key={g} value={g}>{g}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )} />

                          <FormField control={form.control} name="domain" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Domain of Interest</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select your domain" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {DOMAINS.map((d) => (
                                    <SelectItem key={d} value={d}>{d}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )} />

                          <AnimatePresence>
                            {selectedDomain === "Others" && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.25 }}
                              >
                                <FormField control={form.control} name="otherDomain" render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>Specify Your Domain</FormLabel>
                                    <FormControl>
                                      <Input placeholder="Enter your domain of interest" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )} />
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <FormField control={form.control} name="careerId" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Career Interest (Optional)</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a career (optional)" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {careers?.map((c) => (
                                    <SelectItem key={c.id} value={String(c.id)}>{c.icon} {c.title}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )} />

                          <FormField control={form.control} name="query" render={({ field }) => (
                            <FormItem>
                              <FormLabel>What do you want to discuss?</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="E.g., I'm in Class 11 PCM and confused between engineering and medicine. I want guidance on which is better for me based on my interests and marks..."
                                  className="min-h-[120px] resize-none"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />

                          <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                            <Button
                              type="submit"
                              className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 transition-all duration-200 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                            >
                              Continue to Payment <motion.div whileHover={{ x: 2 }} className="inline-block"><ArrowRight className="ml-2 h-4 w-4" /></motion.div>
                            </Button>
                          </motion.div>
                        </form>
                      </Form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <Button variant="ghost" size="sm" onClick={() => setStep(1)} className="-ml-2 text-muted-foreground">
                          <ChevronLeft className="h-4 w-4" /> Back
                        </Button>
                        <h2 className="text-xl font-bold">Step 2: Pay ₹99 via PhonePe</h2>
                      </div>

                      {/* QR Code Section */}
                      <div className="bg-gradient-to-br from-[#5f259f]/5 to-[#5f259f]/10 border border-[#5f259f]/20 rounded-2xl p-6 mb-5">
                        <div className="flex flex-col items-center text-center mb-5">
                          <div className="flex items-center gap-2 mb-3">
                            <Smartphone className="h-5 w-5 text-[#5f259f]" />
                            <span className="font-bold text-[#5f259f]">Scan & Pay ₹99</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-4">
                            Scan with <strong>PhonePe, Google Pay, Paytm,</strong> or any UPI app
                          </p>

                          {/* QR Code */}
                          <div className="bg-white p-4 rounded-2xl shadow-lg mb-4 border-2 border-[#5f259f]/20">
                            <QRCodeSVG value={UPI_LINK} size={180} />
                          </div>

                          {/* UPI ID */}
                          <div className="flex items-center gap-2 bg-white border rounded-xl px-4 py-2.5 shadow-sm w-full max-w-xs">
                            <span className="text-sm font-mono font-semibold flex-1 text-center">{PHONEPE_UPI_ID}</span>
                            <button
                              onClick={handleCopyUPI}
                              className="text-primary hover:text-primary/70 transition-colors"
                              title="Copy UPI ID"
                            >
                              {copied ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                            </button>
                          </div>
                          {copied && <p className="text-xs text-green-600 mt-1">UPI ID copied!</p>}
                        </div>

                        {/* Steps */}
                        <div className="grid grid-cols-3 gap-3 text-center">
                          {[
                            { n: "1", label: "Open any UPI app", sub: "PhonePe / GPay / Paytm" },
                            { n: "2", label: "Scan QR or enter UPI", sub: "Pay exactly ₹99" },
                            { n: "3", label: "Note your UTR No.", sub: "12-digit transaction ID" },
                          ].map((s) => (
                            <div key={s.n} className="bg-white/80 rounded-xl p-3 border">
                              <div className="w-7 h-7 bg-[#5f259f] text-white rounded-full flex items-center justify-center text-xs font-bold mx-auto mb-1.5">{s.n}</div>
                              <p className="text-xs font-semibold">{s.label}</p>
                              <p className="text-[11px] text-muted-foreground">{s.sub}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* UTR Number Input */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold mb-2">
                            UTR / Transaction ID <span className="text-destructive">*</span>
                          </label>
                          <Input
                            value={utrNumber}
                            onChange={(e) => setUtrNumber(e.target.value)}
                            placeholder="e.g. 508221234567 (12-digit UTR from PhonePe)"
                            className="font-mono text-base h-11"
                          />
                          <p className="text-xs text-muted-foreground mt-1">
                            Find UTR in PhonePe → Transaction history → Transaction details
                          </p>
                        </div>

                        {/* Screenshot Upload */}
                        <div>
                          <label className="block text-sm font-semibold mb-2">
                            Payment Screenshot <span className="text-muted-foreground text-xs font-normal">(Recommended)</span>
                          </label>
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/*"
                            className="hidden"
                          />
                          {screenshot ? (
                            <div className="relative">
                              <img
                                src={screenshot}
                                alt="Payment screenshot"
                                className="w-full max-h-48 object-cover rounded-xl border shadow-sm"
                              />
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setScreenshot(null)}
                                className="absolute top-2 right-2 bg-white/90 text-xs"
                              >
                                Remove
                              </Button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="w-full border-2 border-dashed border-muted-foreground/30 rounded-xl p-5 text-center hover:border-primary/50 hover:bg-primary/5 transition-all group"
                            >
                              <ImageIcon className="h-8 w-8 text-muted-foreground/40 group-hover:text-primary/60 mx-auto mb-2 transition-colors" />
                              <p className="text-sm font-medium text-muted-foreground group-hover:text-primary/80 transition-colors">
                                Click to upload payment screenshot
                              </p>
                              <p className="text-xs text-muted-foreground/60 mt-1">JPG, PNG — max 5MB</p>
                            </button>
                          )}
                        </div>

                        {/* Amount Summary */}
                        <div className="bg-muted/40 rounded-xl p-4 border flex items-center justify-between">
                          <div>
                            <p className="font-semibold">1-on-1 Career Consultation</p>
                            <p className="text-xs text-muted-foreground">30–45 minute personalized session</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground line-through">₹499</p>
                            <p className="font-bold text-2xl text-primary">₹99</p>
                          </div>
                        </div>

                        <motion.div whileHover={!isSubmitting ? { scale: 1.02, y: -2 } : {}} whileTap={!isSubmitting ? { scale: 0.98 } : {}}>
                          <Button
                            onClick={handleConfirmPayment}
                            disabled={isSubmitting || !utrNumber.trim()}
                            className="w-full h-12 text-base font-semibold shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/40 transition-all duration-200 bg-gradient-to-r from-green-500 to-green-600/80 hover:from-green-600 hover:to-green-700"
                          >
                            {isSubmitting ? (
                              <span className="flex items-center gap-2">
                                <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                                Confirming Booking...
                              </span>
                            ) : (
                              <>
                                <motion.div whileHover={{ scale: 1.2 }} className="inline-block"><CheckCircle2 className="h-4 w-4 mr-2" /></motion.div>
                                Confirm Booking — ₹99 Paid <motion.div whileHover={{ x: 2 }} className="inline-block"><ArrowRight className="ml-2 h-4 w-4" /></motion.div>
                              </>
                            )}
                          </Button>
                        </motion.div>
                        <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
                          <Shield className="h-3 w-3 text-green-500" />
                          Your UTR is recorded for verification. Session confirmed within 2 hours.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-5">
              {/* Benefits */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card border border-primary/10 rounded-2xl p-6 shadow-md hover:shadow-lg hover:shadow-primary/15 transition-all duration-300"
              >
                <h3 className="font-bold text-lg mb-5">What You Get</h3>
                <div className="space-y-4">
                  {BENEFITS.map((b, idx) => (
                    <motion.div 
                      key={b.title} 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      whileHover={{ x: 4, backgroundColor: "rgba(var(--primary), 0.05)" }}
                      className="flex gap-3 p-2 rounded-lg transition-all duration-200"
                    >
                      <motion.span whileHover={{ scale: 1.2, rotate: 5 }} className="text-2xl shrink-0">{b.icon}</motion.span>
                      <div>
                        <p className="font-semibold text-sm group-hover:text-primary transition-colors">{b.title}</p>
                        <p className="text-xs text-muted-foreground">{b.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* How It Works */}
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 border rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-sm">How It Works</span>
                </div>
                <ol className="space-y-2.5">
                  {STEPS_HOW.map((s, i) => (
                    <li key={i} className="flex gap-2.5 text-xs text-muted-foreground">
                      <span className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Accepted UPI Apps */}
              <div className="bg-card border rounded-2xl p-4 shadow-sm">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Accepted Payment Apps</p>
                <div className="flex flex-wrap gap-2">
                  {["📱 PhonePe", "🔵 Google Pay", "💙 Paytm", "🟡 BHIM UPI", "🏦 Any Bank UPI"].map((app) => (
                    <span key={app} className="text-xs bg-muted/60 px-2.5 py-1 rounded-full border">{app}</span>
                  ))}
                </div>
              </div>

              {/* Review */}
              <div className="bg-card border rounded-2xl p-4 shadow-sm">
                <div className="flex gap-1 mb-2">
                  {[1,2,3,4,5].map((s) => <Star key={s} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-xs text-muted-foreground italic mb-2">
                  "The session completely changed how I think about my career. I was lost between engineering and medicine — now I have a clear plan!"
                </p>
                <p className="text-xs font-semibold">— Priya S., Class 12, Delhi</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  );
}
