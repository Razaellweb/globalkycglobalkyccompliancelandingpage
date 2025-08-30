"use client";
import React from "react";
import Head from "next/head";
import Link from "next/link";
import { Button } from "../components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../components/ui/accordion";
import { Input } from "../components/ui/input";
import { Card } from "../components/ui/card";
import { ShieldCheck, Globe2, UserCheck, Plug } from "lucide-react";

const features = [
  {
    icon: <Globe2 className="w-8 h-8 text-emerald-600" aria-hidden="true" />,
    title: "Worldwide Compliance",
    description: "Global KYC coverage for fintech, finance, crypto, and high-compliance sectors."
  },
  {
    icon: <UserCheck className="w-8 h-8 text-indigo-700" aria-hidden="true" />,
    title: "Real-Time Verification",
    description: "Instant identity & document verification with machine learning accuracy."
  },
  {
    icon: <Plug className="w-8 h-8 text-yellow-500" aria-hidden="true" />,
    title: "Easy API Integration",
    description: "Flexible SDKs and APIs for seamless onboarding into your systems."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-gray-900 dark:text-gray-100" aria-hidden="true" />,
    title: "Enterprise-Grade Security",
    description: "Built for compliance, with SOC2, GDPR, and global data standards."
  }
];

const testimonials = [
  {
    name: "Miriam A.",
    company: "WavePay",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "GlobalKYC enables us to onboard international clients with full confidence and world-class compliance standards. Their API just works—fast and reliable!"
  },
  {
    name: "Victor N.",
    company: "Trustlink Bank",
    img: "https://randomuser.me/api/portraits/men/36.jpg",
    text: "We switched to GlobalKYC for the breadth of their coverage and haven’t looked back. The technical support is outstanding."
  },
  {
    name: "Jessica T.",
    company: "NovaFin",
    img: "https://randomuser.me/api/portraits/women/12.jpg",
    text: "Integrating GlobalKYC sped up our customer verification flow dramatically and satisfies even the toughest auditors. Highly recommended for fintech scale-ups."
  }
];

const faqs = [
  {
    q: "What regions and document types does GlobalKYC support?",
    a: "GlobalKYC provides verification in 200+ countries and supports a wide range of government-issued documents, including passports, ID cards, and more."
  },
  {
    q: "How secure is my data with GlobalKYC?",
    a: "All data is encrypted at rest and in transit using the latest standards. We are compliant with SOC2, GDPR, and more."
  },
  {
    q: "Can I try GlobalKYC without a full integration?",
    a: "Yes, our sandbox lets you test the verification API with no commitment. Book a demo to get started."
  },
  {
    q: "Is technical support available?",
    a: "Our expert support engineers are available 24/7 across multiple regions and time zones."
  }
];

const socialProofLogos = [
  {
    alt: "WavePay",
    src: "https://dummyimage.com/120x32/0f766e/ffffff&text=WavePay"
  },
  {
    alt: "Trustlink Bank",
    src: "https://dummyimage.com/120x32/1d4ed8/ffffff&text=Trustlink+Bank"
  },
  {
    alt: "NovaFin",
    src: "https://dummyimage.com/120x32/facc15/000000&text=NovaFin"
  }
];

function GlobeAnimation() {
  // SVG-based subtle glowing globe - visually dynamic, matches fintech DNA
  return (
    <div aria-hidden="true" className="relative aspect-square w-72 h-72 sm:w-96 sm:h-96 mx-auto animate-spin-slow select-none pointer-events-none">
      <svg viewBox="0 0 512 512" fill="none" className="w-full h-full">
        <defs>
          <radialGradient id="globeGlow" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.7" />
            <stop offset="70%" stopColor="#0f766e" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0.2" />
          </radialGradient>
        </defs>
        <circle cx="256" cy="256" r="200" fill="url(#globeGlow)" />
        <ellipse cx="256" cy="256" rx="180" ry="60" fill="#fff" fillOpacity=".15" />
        <ellipse cx="256" cy="256" rx="60" ry="180" fill="#fff" fillOpacity=".12" />
        <g stroke="#fff" strokeWidth="3" opacity=".5">
          <ellipse cx="256" cy="256" rx="150" ry="50" />
          <ellipse cx="256" cy="256" rx="50" ry="150" />
        </g>
      </svg>
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-300 via-white/10 to-indigo-500 blur-2xl opacity-40"></div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans">
      <Head>
        <title>GlobalKYC | Global Identity Verification, Seamless Compliance</title>
        <meta name="description" content="Comprehensive KYC, AML, and sanctions screening for financial, fintech, and high-compliance industries. Fast, accurate, and secure — anywhere in the world." />
        <meta property="og:title" content="GlobalKYC | Global Identity Verification, Seamless Compliance" />
        <meta property="og:description" content="Comprehensive KYC, AML, and sanctions screening for financial, fintech, and high-compliance industries. Fast, accurate, and secure — anywhere in the world." />
        <meta property="og:type" content="website" />
      </Head>
      {/* Navbar */}
      <header className="sticky top-0 z-30 w-full bg-white/80 dark:bg-gray-950/70 border-b border-gray-100 dark:border-gray-800 backdrop-blur flex items-center justify-between px-6 md:px-16 lg:px-24 h-20">
        <Link href="/" aria-label="GlobalKYC homepage" className="flex items-center gap-2 group">
          <span className="text-3xl font-bold text-emerald-600 group-hover:scale-105 transition-transform select-none">G</span>
          <span className="hidden sm:inline text-lg font-bold tracking-tight text-gray-900 dark:text-gray-100 group-hover:text-emerald-500 transition-colors">GlobalKYC</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link href="#features" className="px-4 py-2 rounded text-gray-700 hover:text-emerald-700 dark:text-gray-100 dark:hover:text-emerald-400 font-medium transition-colors">Features</Link>
          <Link href="#demo" className="px-4 py-2 rounded text-indigo-600 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-indigo-950 font-semibold transition-colors">Get a Demo</Link>
          <Button size="sm" className="ml-2 font-semibold bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 transition-all duration-150 shadow-md focus:ring-2 focus:ring-emerald-400" asChild>
            <Link href="/sign-in" aria-label="Sign In">Sign In</Link>
          </Button>
          <Button size="sm" className="font-semibold px-6 py-2 bg-white border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-700 hover:text-white dark:bg-gray-950 dark:text-emerald-400 dark:hover:bg-emerald-600 dark:hover:text-white transition-all duration-150" asChild>
            <Link href="/sign-up" aria-label="Sign Up">Sign Up</Link>
          </Button>
        </nav>
      </header>
      {/* HERO Section */}
      <section className="relative pt-16 pb-24 sm:pt-24 md:pt-28 bg-gradient-to-tr from-white via-emerald-50 to-indigo-50 dark:from-gray-950 dark:via-emerald-950 dark:to-indigo-950 overflow-x-clip">
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-emerald-500/10 w-[60vw] h-[30vw] blur-3xl rounded-full z-0"></div>
        <div className="relative z-10 flex flex-col items-center gap-8 px-4 md:px-0">
          <div className="w-full max-w-2xl text-center space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight bg-gradient-to-br from-indigo-700 via-emerald-600 to-facc15 text-transparent bg-clip-text">Global Identity Verification,<br />Seamless Compliance</h1>
            <p className="text-lg sm:text-xl font-medium text-gray-700 dark:text-gray-200/90">Comprehensive KYC, AML, and sanctions screening for financial, fintech, and high-compliance industries. Fast, accurate, and secure — anywhere in the world.</p>
          </div>
          <div className="w-full flex flex-col md:flex-row items-center justify-center md:gap-10 gap-8 mt-2">
            <Button size="lg" asChild className="bg-emerald-600 hover:bg-emerald-700 px-8 py-4 text-lg text-white font-bold shadow-xl transition-all duration-150 focus:ring-2 focus:ring-emerald-400 rounded-xl">
              <Link href="#demo">Get a Demo</Link>
            </Button>
            <Link href="#features" className="text-indigo-700 dark:text-indigo-300 text-lg font-semibold underline underline-offset-4 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">Explore Features</Link>
          </div>
          <div className="hidden md:block pt-6"><GlobeAnimation /></div>
        </div>
      </section>
      {/* Social Proof & Logos */}
      <section className="w-full bg-white dark:bg-gray-950 py-6 md:py-10 px-4 text-center border-b border-gray-100 dark:border-gray-900">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16">
          <span className="text-base font-semibold text-gray-500 dark:text-gray-400">Trusted by leading fintech innovators</span>
          <div className="flex items-center gap-8 justify-center">
            {socialProofLogos.map(({ alt, src }) => (
              <img key={alt} alt={alt+" logo"} src={src} className="h-8 grayscale opacity-90 hover:opacity-100 hover:grayscale-0 transition-all duration-200" />
            ))}
          </div>
        </div>
      </section>
      {/* Features */}
      <section id="features" className="relative py-24 md:py-32 px-4 max-w-7xl mx-auto">
        <div className="absolute -top-24 right-1/3 w-72 h-72 rounded-full blur-3xl bg-indigo-500/10 z-0"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
          {features.map((f, i) => (
            <Card key={i} className="flex flex-col items-center gap-4 p-8 rounded-lg border-0 shadow-md hover:shadow-xl transition-all duration-150 bg-white dark:bg-gray-900/80">
              <div className="mb-2">{f.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-1 text-center">{f.title}</h3>
              <p className="text-base text-gray-600 dark:text-gray-300 text-center">{f.description}</p>
            </Card>
          ))}
        </div>
      </section>
      {/* How It Works */}
      <section className="py-16 md:py-24 bg-gradient-to-tr from-indigo-50 to-emerald-50 dark:from-indigo-950 dark:to-emerald-950 px-4" id="how-it-works">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10 items-center">
          <div className="md:col-span-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 tracking-tight">How It Works</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <ShieldCheck className="w-7 h-7 text-emerald-600 mt-1" />
                <span>
                  <strong className="text-gray-900 dark:text-gray-100">Step 1: Connect</strong><br/>
                  Seamlessly integrate GlobalKYC via API or dashboard uploads.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <UserCheck className="w-7 h-7 text-indigo-700 mt-1" />
                <span>
                  <strong className="text-gray-900 dark:text-gray-100">Step 2: Verify</strong><br/>
                  Real-time ID and document verification using global data partners.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <Globe2 className="w-7 h-7 text-yellow-500 mt-1" />
                <span>
                  <strong className="text-gray-900 dark:text-gray-100">Step 3: Approve</strong><br/>
                  Pass/Fail decisions, audit trails, and instant compliance logs.
                </span>
              </li>
            </ul>
          </div>
          <div className="md:col-span-1 mt-10 md:mt-0">
            <div className="relative overflow-visible flex items-center justify-center md:justify-end">
              <div className="group rounded-xl shadow-2xl bg-white dark:bg-gray-900 p-8 border border-gray-200 dark:border-gray-800 w-80">
                <span className="absolute -top-8 -right-10 md:static block animate-pulse select-none">
                  <GlobeAnimation />
                </span>
                <h4 className="text-lg font-bold mb-3">Fast Integration</h4>
                <p className="text-gray-700 dark:text-gray-300 mb-2">SDKs for all major stacks. Go live same day.</p>
                <Button size="sm" className="w-full bg-indigo-700 hover:bg-indigo-900 dark:bg-indigo-500 dark:hover:bg-indigo-600 py-3 text-lg font-bold mt-3">Read API Docs</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Testimonials & Reviews */}
      <section className="py-20 px-4 bg-white dark:bg-gray-950" id="testimonials">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12">Why Fintech Innovators Choose GlobalKYC</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {testimonials.map(t => (
              <Card key={t.name} className="p-8 flex flex-col items-center gap-4 shadow-lg rounded-xl bg-gradient-to-tl from-emerald-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-950 dark:to-indigo-950">
                <Avatar className="w-16 h-16 mb-2">
                  <AvatarImage src={t.img} alt={`Photo of ${t.name}`} />
                  <AvatarFallback>{t.name.slice(0,2)}</AvatarFallback>
                </Avatar>
                <blockquote className="text-gray-800 dark:text-gray-200 italic text-center">“{t.text}”</blockquote>
                <span className="mt-3 font-semibold text-emerald-700 dark:text-emerald-400">{t.name}</span>
                <span className="font-medium text-sm text-gray-600 dark:text-gray-400">{t.company}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Demo Request CTA / Contact */}
      <section id="demo" className="relative py-24 px-4 bg-gradient-to-tr from-emerald-50 to-indigo-50 dark:from-emerald-900 dark:to-indigo-900 border-y border-gray-100 dark:border-gray-800 flex items-center justify-center">
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 bg-indigo-500/10 w-96 h-36 blur-2xl rounded-full z-0"></div>
        <div className="relative z-10 w-full max-w-xl bg-white dark:bg-gray-950 shadow-xl rounded-xl p-10 border border-gray-200 dark:border-gray-800 flex flex-col items-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3 text-center">Request Your Live Demo</h2>
          <form className="w-full flex flex-col gap-5 mt-6" action="/demo-request" method="POST" aria-label="Demo request form">
            <div>
              <label htmlFor="name" className="block mb-1 font-medium text-gray-800 dark:text-gray-200">Full Name</label>
              <Input id="name" name="name" required minLength={2} type="text" autoComplete="name" placeholder="Your Name" className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800" />
            </div>
            <div>
              <label htmlFor="email" className="block mb-1 font-medium text-gray-800 dark:text-gray-200">Email</label>
              <Input id="email" name="email" required type="email" autoComplete="email" placeholder="Email Address" className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800" />
            </div>
            <div>
              <label htmlFor="company" className="block mb-1 font-medium text-gray-800 dark:text-gray-200">Organization</label>
              <Input id="company" name="company" required type="text" autoComplete="organization" placeholder="Company name" className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800" />
            </div>
            <Button type="submit" size="lg" className="mt-2 w-full bg-emerald-600 hover:bg-emerald-700 text-xl py-3 font-bold transition-all duration-150 shadow-md">Get a Demo</Button>
          </form>
        </div>
      </section>
      {/* FAQ */}
      <section className="py-16 px-4 bg-white dark:bg-gray-950">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible>
            {faqs.map((f, i) => (
              <AccordionItem value={`faq${i}`} key={f.q}>
                <AccordionTrigger className="text-lg font-medium text-gray-900 dark:text-gray-100">{f.q}</AccordionTrigger>
                <AccordionContent className="text-gray-700 dark:text-gray-300 text-base pb-4">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      {/* Footer */}
      <footer className="mt-8 py-10 px-4 md:px-0 bg-gradient-to-r from-emerald-100/80 to-indigo-50 dark:from-emerald-950/80 dark:to-indigo-950 shadow-sm border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-emerald-600">G</span>
            <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">GlobalKYC</span>
          </div>
          <nav className="flex items-center gap-6 text-sm text-gray-700 dark:text-gray-300">
            <Link href="#features">Features</Link>
            <Link href="#testimonials">Testimonials</Link>
            <Link href="#demo">Get a Demo</Link>
            <Link href="#faq">FAQ</Link>
          </nav>
          <span className="text-xs text-gray-500 dark:text-gray-400">© {new Date().getFullYear()} GlobalKYC. All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}

// Tailwind keyframe for ultra-smooth globe spin-without-dizziness
// Add in tailwind.config.js:
// extend: {
//   animation: { 'spin-slow': 'spin 19s linear infinite' },
// }