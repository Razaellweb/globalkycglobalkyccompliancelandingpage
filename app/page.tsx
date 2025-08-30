"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Button } from "../components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Input } from "../components/ui/input";
import { FormEvent } from "react";
import { ShieldCheck, Globe, Layers, Users, FileText, ArrowRight, Sparkle, BadgeCheck } from "lucide-react";
import clsx from "clsx";

// SEO Meta
export const metadata = {
  title: "GlobalKYC | Global KYC Compliance. One Simple Platform.",
  description: "GlobalKYC streamlines identity verification, document authentication, sanctions screening, and AML checks for worldwide compliance—empowering businesses in financial services, fintech, insurance, crypto exchanges, e-commerce, and telecom to onboard customers with speed and trust.",
  alternates: { canonical: "https://globalkyc.com/" },
};

const LOGOS = [
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/6/6e/Allianz_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/4/4a/Stripe_Logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/0/08/Monzo_logo.png",
  "https://upload.wikimedia.org/wikipedia/commons/0/02/PayPal_logo.svg",
];

const FEATURES = [
  {
    icon: <ShieldCheck className="text-blue-700 dark:text-blue-400" size={32} aria-hidden />,
    title: "Global KYC & AML",
    text: "Comprehensive coverage—ID verification, document checks, and AML/sanctions screening in 200+ countries.",
  },
  {
    icon: <Layers className="text-teal-700 dark:text-teal-400" size={32} aria-hidden />,
    title: "Rapid API & Onboarding",
    text: "Seamlessly onboard users via secure API or dashboards. Flexible integrations and automation.",
  },
  {
    icon: <Globe className="text-yellow-600 dark:text-yellow-200" size={32} aria-hidden />,
    title: "Enterprise Compliance",
    text: "PEP lists, sanctions, audit trail, and data residency. Scale globally with peace of mind.",
  },
  {
    icon: <Users className="text-blue-800 dark:text-blue-300" size={32} aria-hidden />,
    title: "Customizable Workflows",
    text: "Adapt KYC to your region, industry, and risk profile. Fine-grained controls and analytics.",
  },
];

const TESTIMONIALS = [
  {
    name: "Dr. Ana Meier",
    title: "Chief Compliance Officer, FinBridge",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
    quote:
      "GlobalKYC let us radically accelerate customer onboarding while meeting ever-changing regulatory requirements. Top-tier support and bulletproof security.",
    rating: 5,
  },
  {
    name: "Jamal Osei",
    title: "VP Risk, Mondo Payments",
    photo: "https://randomuser.me/api/portraits/men/75.jpg",
    quote:
      "Moving to GlobalKYC was transformative. Customizable, global coverage with the auditability our partners demand.",
    rating: 5,
  },
  {
    name: "Léa Dubois",
    title: "Product Lead, InsurHub",
    photo: "https://randomuser.me/api/portraits/women/32.jpg",
    quote:
      "We serve multiple markets—GlobalKYC gives us consistency, flexibility, and compliance leadership everywhere.",
    rating: 5,
  },
];

const FAQS = [
  {
    q: "What industries does GlobalKYC support?",
    a: "GlobalKYC is built for financial institutions, fintech, insurance, crypto, e-commerce, telecom and any industry with KYC/AML/compliance requirements.",
  },
  {
    q: "What regions does GlobalKYC cover?",
    a: "Our platform performs KYC/AML, document, and sanctions checks in 200+ countries and territories across the globe.",
  },
  {
    q: "Is GlobalKYC secure and compliant?",
    a: "Yes—enterprise-grade encryption, SOC 2 compliance, audit trails, and robust data privacy are standard.",
  },
  {
    q: "Can we customize workflows for our business?",
    a: "Absolutely—create granular rules, risk scoring, custom fields, and handle region-specific needs as required.",
  },
];

function classNames(...args: any[]) {
  return clsx(...args);
}

export default function GlobalKYCLanding() {
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", company: "" });
  const [formError, setFormError] = useState<string | null>(null);

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormError(null);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormState("loading");
    // Fake async demo
    await new Promise(r => setTimeout(r, 1200));
    if (!formData.name || !formData.email.includes("@") || !formData.company) {
      setFormState("error");
      setFormError("Please fill out all fields with a valid email.");
      setTimeout(() => setFormState("idle"), 2000);
      return;
    }
    setFormState("success");
    setTimeout(() => setFormState("idle"), 2000);
  }

  return (
    <main className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 relative">
      {/* NAVBAR */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/70 dark:bg-neutral-950/70 border-b border-neutral-200 dark:border-neutral-800">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4 md:py-6" aria-label="Main">
          <Link href="/" className="flex items-center gap-2" aria-label="GlobalKYC Home">
            <span className="bg-blue-700 dark:bg-blue-500 inline-flex items-center justify-center rounded-lg w-9 h-9 md:w-10 md:h-10">
              <ShieldCheck className="text-white" size={26} aria-hidden />
            </span>
            <span className="text-xl md:text-2xl font-black tracking-tight ml-2 select-none">GlobalKYC</span>
          </Link>
          <div className="flex items-center gap-4 md:gap-6">
            <Link href="/signin" className="text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">
              Sign In
            </Link>
            <Button size="lg" asChild className="px-6 py-2 text-base font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 text-white shadow-lg transition-all focus-visible:ring-2 focus-visible:ring-blue-400">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <section className="w-full max-w-7xl mx-auto pt-16 sm:pt-20 px-4 sm:px-6 md:px-8 lg:px-12 flex flex-col md:flex-row items-center gap-10 md:gap-16">
          {/* HERO Content */}
          <div className="flex-1 flex flex-col gap-6 md:gap-8 items-start">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-blue-900 dark:text-blue-200 leading-tight inline-flex flex-col animate-fade-in-up">
              Global KYC Compliance<br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-teal-600 to-yellow-500 dark:from-blue-400 dark:via-teal-200 dark:to-yellow-300">
                One Simple Platform.
              </span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-neutral-700 dark:text-neutral-200 max-w-xl animate-fade-in-up delay-100" style={{animationDelay: '80ms'}}>
              GlobalKYC streamlines identity verification and compliance for financial services, crypto, and regulated industries—onboard customers quickly, comply worldwide.
            </p>
            <Button
              size="lg"
              className="rounded-lg px-8 py-3 shadow-xl font-semibold text-lg transition-all bg-gradient-to-r from-blue-700 via-teal-700 to-yellow-400 hover:from-blue-800 hover:via-teal-800 hover:to-yellow-500 text-white focus-visible:ring-4 focus-visible:ring-blue-400 animate-fade-in-up delay-200"
              asChild
              aria-label="Request a demo"
            >
              <Link href="#request-demo">Request a Demo</Link>
            </Button>
            <div className="flex gap-4 items-center mt-6 animate-fade-in-up delay-300">
              <span className="inline-flex items-center text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase">
                <BadgeCheck className="mr-2 h-4 w-4" aria-hidden /> Trusted by leading fintechs
              </span>
              <div className="flex gap-3 items-center">
                {/* Social Proof Logos */}
                {LOGOS.slice(0,3).map((src, i) => (
                  <img key={i} src={src} alt="Trusted partner logo" className="h-5 md:h-6 opacity-80 grayscale hover:grayscale-0 transition" />
                ))}
                <span className="ml-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">and more</span>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="flex-1 flex items-center justify-center w-full md:w-auto animate-fade-in-left delay-200">
            <div className="relative w-full max-w-[420px] rounded-2xl bg-gradient-to-br from-blue-700/20 via-teal-500/10 to-yellow-200/10 dark:from-blue-900/30 dark:to-blue-500/10 shadow-xl p-6">
              {/* Simulated Dashboard Screenshot */}
              <div className="bg-white dark:bg-neutral-900 rounded-xl p-5 shadow-lg border border-blue-100 dark:border-neutral-800 flex flex-col gap-3">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="text-blue-700 dark:text-blue-300" aria-hidden />
                  <span className="font-bold text-blue-900 dark:text-blue-100 text-sm">Global Verification</span>
                </span>
                <div className="flex flex-row gap-3 items-center">
                  <div className="h-10 w-10">
                    <Avatar>
                      <AvatarImage src="https://randomuser.me/api/portraits/men/33.jpg" alt="User 1 Avatar" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  </div>
                  <div>
                    <div className="font-semibold text-base">John Doe</div>
                    <div className="text-xs text-neutral-400">Verified • 🇨🇦 CA</div>
                  </div>
                  <span className="ml-auto inline-flex items-center gap-1 text-teal-700 dark:text-teal-300 font-semibold">
                    <Sparkle className="w-5 h-5" aria-hidden /> Onboarded
                  </span>
                </div>
                <div className="flex flex-row items-center gap-2">
                  <FileText className="text-yellow-600 dark:text-yellow-200 w-4 h-4" aria-hidden />
                  <span className="text-xs text-neutral-700 dark:text-neutral-200">Passport Verified • Sanctions: Clear</span>
                </div>
                <div className="h-2 w-full bg-blue-100 dark:bg-neutral-800 rounded-full mt-1">
                  <div className="h-2 rounded-full bg-gradient-to-r from-blue-700 via-teal-500 to-yellow-400 dark:from-blue-400 dark:via-teal-400 dark:to-yellow-200 animate-slide-right" style={{width: '85%'}} />
                </div>
                <div className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
                  Monitoring • Cross-border checks<br />
                  <span className="text-blue-700 dark:text-blue-300 font-bold">SOC2 & GDPR compliant</span>
                </div>
              </div>
              {/* GLOBE/CONNECTIONS MOTIF (Subtle, Design Only) */}
              <span className="absolute -bottom-10 -left-6 w-32 h-32 md:w-40 md:h-40 pointer-events-none select-none opacity-50">
                <Globe className="w-full h-full text-blue-100 dark:text-blue-800" aria-hidden />
              </span>
            </div>
          </div>
        </section>
      </section>

      {/* SOCIAL PROOF LOGOS */}
      <section className="w-full bg-gradient-to-r from-blue-700/5 to-yellow-400/10 py-3 sm:py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 overflow-x-auto scrollbar-hide">
          {LOGOS.map((src, i) => (
            <img key={i} src={src} alt="Trusted company logo" className="h-7 sm:h-9 object-contain opacity-60 hover:opacity-100 grayscale hover:grayscale-0 transition duration-300" />
          ))}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-blue-900 dark:text-blue-200 mb-10 text-center">
          Why Teams Choose <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-yellow-400 dark:from-blue-400 dark:to-yellow-200">GlobalKYC</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {FEATURES.map((feature, i) => (
            <div key={i} className="rounded-2xl bg-white dark:bg-neutral-900 border border-blue-100 dark:border-neutral-800 shadow-md flex flex-col items-start p-6 gap-3 transition hover:-translate-y-1 hover:shadow-lg focus-within:shadow-lg" tabIndex={0} aria-label={feature.title}>
              <div>{feature.icon}</div>
              <div className="font-semibold text-lg text-neutral-900 dark:text-blue-100">{feature.title}</div>
              <div className="text-base text-neutral-600 dark:text-neutral-300">{feature.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-gradient-to-b from-white to-blue-50 dark:from-neutral-950 dark:to-blue-900/10 py-16 px-4 md:px-0">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-xl md:text-2xl font-black text-blue-900 dark:text-blue-200 text-center mb-10">What top compliance leaders say</h3>
          <div className="flex flex-col md:flex-row gap-8 justify-center">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="bg-white dark:bg-neutral-900 border border-blue-50 dark:border-neutral-900 rounded-xl shadow-md px-7 py-6 flex-1 flex flex-col gap-4 items-start animate-fade-in-up"
                tabIndex={0}
                aria-label={`Testimonial by ${t.name}`}
              >
                <div className="flex gap-3 items-center">
                  <Avatar>
                    <AvatarImage src={t.photo} alt={`Avatar of ${t.name}`} />
                    <AvatarFallback>{t.name.split(" ").map(w => w[0]).join("")}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-blue-900 dark:text-blue-100">{t.name}</div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">{t.title}</div>
                  </div>
                </div>
                <p className="text-neutral-800 dark:text-neutral-100 text-base italic">“{t.quote}”</p>
                <div className="flex gap-1" aria-label="5 star rating">
                  {[...Array(t.rating)].map((_, j) => (
                    <Sparkle key={j} className="w-4 h-4 text-yellow-400" aria-hidden />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-4xl mx-auto py-16 px-4 md:px-0" id="faq">
        <h4 className="text-xl md:text-2xl font-black text-blue-900 dark:text-blue-200 text-center mb-10">Frequently Asked Questions</h4>
        <Accordion type="single" collapsible>
          {FAQS.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-base font-semibold text-blue-900 dark:text-blue-100">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-neutral-700 dark:text-neutral-200">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CALL TO ACTION: REQUEST DEMO FORM */}
      <section className="max-w-2xl mx-auto py-16 px-4" id="request-demo">
        <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-yellow-100 dark:from-blue-900/60 dark:to-yellow-900/10 shadow-xl border border-blue-100 dark:border-neutral-800 p-8 md:p-12">
          <h5 className="text-2xl md:text-3xl font-black text-blue-900 dark:text-blue-200 mb-3">Request a Personalized Demo</h5>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5" aria-label="Request Demo Form">
            <div className="flex flex-col md:flex-row gap-3">
              <Input
                name="name"
                placeholder="Full Name"
                autoComplete="name"
                required
                aria-label="Full Name"
                value={formData.name}
                onChange={handleFormChange}
                disabled={formState === "loading" || formState === "success"}
                className="bg-white dark:bg-neutral-950 border-blue-200 dark:border-blue-700"
              />
              <Input
                name="email"
                type="email"
                placeholder="Work Email"
                autoComplete="email"
                required
                aria-label="Work Email"
                value={formData.email}
                onChange={handleFormChange}
                disabled={formState === "loading" || formState === "success"}
                className="bg-white dark:bg-neutral-950 border-blue-200 dark:border-blue-700"
              />
            </div>
            <Input
              name="company"
              placeholder="Company Name"
              autoComplete="organization"
              required
              aria-label="Company Name"
              value={formData.company}
              onChange={handleFormChange}
              disabled={formState === "loading" || formState === "success"}
              className="bg-white dark:bg-neutral-950 border-blue-200 dark:border-blue-700"
            />
            <Button
              size="lg"
              className="rounded-lg px-8 py-3 text-lg font-semibold bg-blue-700 hover:bg-blue-800 shadow-lg transition-all focus-visible:ring-4 focus-visible:ring-blue-400 mt-4"
              type="submit"
              aria-disabled={formState === "loading" || formState === "success"}
              disabled={formState === "loading" || formState === "success"}
            >
              {formState === "loading" ? "Submitting..." : formState === "success" ? "Requested!" : "Request Demo"}
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden />
            </Button>
            {formError && <div className="text-red-600 font-medium text-sm mt-1" aria-live="polite">{formError}</div>}
            {formState === "success" && (
              <div className="text-teal-700 dark:text-teal-300 font-semibold text-sm mt-2" aria-live="polite">
                Demo request received! Our team will reach out soon.
              </div>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full border-t border-blue-100 dark:border-blue-900 bg-white dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 py-6 mt-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-5">
          <span className="text-sm font-semibold">© {new Date().getFullYear()} GlobalKYC. All rights reserved.</span>
          <nav className="flex gap-5 text-sm">
            <Link href="#faq" className="hover:text-blue-700">FAQ</Link>
            <Link href="#request-demo" className="hover:text-blue-700">Request Demo</Link>
            <Link href="/privacy" className="hover:text-blue-700">Privacy</Link>
          </nav>
        </div>
      </footer>

      {/* Animations (using tailwindcss/animate.css or custom keyframes) */}
      <style jsx global>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(32px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.7s cubic-bezier(.32,1.56,.61,1) both; }
        @keyframes fade-in-left {
          0% { opacity: 0; transform: translateX(30px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-in-left { animation: fade-in-left 0.8s cubic-bezier(.32,1.56,.61,1) both; }
        @keyframes slide-right {
          0% { width: 0; }
          100% { width: 85%; }
        }
        .animate-slide-right { animation: slide-right 1s 0.3s cubic-bezier(.32,1.56,.61,1) both; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </main>
  );
}
