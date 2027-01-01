"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import {
  Compass, Lightbulb, Building2, GraduationCap, Banknote, Globe,
  BookOpen, ClipboardList, Search, CheckCircle2, Shield, Clock,
  Mail, ChevronDown, ChevronUp, ArrowRight, Wrench, Users,
  Target, Award, FileText, IndianRupee, HelpCircle, AlertTriangle,
  Receipt, Scale, Phone, X, Send, Sparkles, Cpu, Layers
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ================================================================
   CURIOSITY PROJECT PAGE — Student Innovation & Prototyping Initiative
================================================================ */
export default function CuriosityProjectPage() {
  const [showForm, setShowForm] = useState(false);
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const handleApply = () => {
    if (!isAuthenticated) {
      toast.error("Please login first to apply");
      router.push("/auth?action=login");
      return;
    }
    setShowForm(true);
  };

  return (
    <div className="relative w-full overflow-x-hidden">
      <CuriosityHero onApply={handleApply} />
      <ObjectivesSection />
      <FacilitiesSection />
      <ProcessSection />
      <IPRSection />
      <FundingSection />
      <DurationSection />
      <FAQSection />

      {/* Application Form Modal */}
      <AnimatePresence>
        {showForm && <CuriosityApplicationForm onClose={() => setShowForm(false)} />}
      </AnimatePresence>
    </div>
  );
}

/* ----------------------------------------------------------------
   HERO SECTION
---------------------------------------------------------------- */
const CuriosityHero = ({ onApply }: { onApply: () => void }) => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const handleMyStatus = () => {
    if (!isAuthenticated) {
      toast.error("Please login first to view your status");
      router.push("/auth?action=login");
      return;
    }
    router.push("/pages/user/history");
  };

  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted && theme === "dark";

  useEffect(() => {
    if (!mounted) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".curiosity-hero-content > *",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out" }
      );
    }, heroRef);
    return () => ctx.revert();
  }, [mounted]);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-black"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 
        bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 
        dark:bg-gradient-to-br dark:from-black dark:via-[#030712] dark:to-black" 
      />

      {/* Floating Animated Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {mounted && [...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl 
              bg-cyan-400/20 dark:bg-blue-600/20"
            style={{
              width: `${220 + i * 50}px`,
              height: `${220 + i * 50}px`,
              left: `${8 + i * 16}%`,
              top: `${15 + (i % 3) * 26}%`,
            }}
            animate={{
              x: [0, 25, -25, 0],
              y: [0, -25, 25, 0],
              scale: [1, 1.08, 0.94, 1],
            }}
            transition={{
              duration: 11 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="curiosity-hero-content relative z-10 max-w-5xl mx-auto px-6 text-center pt-32 pb-20">

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 
          text-gray-900 dark:text-white">
          Curiosity{" "}
          <span className="bg-gradient-to-r 
            from-cyan-500 via-blue-500 to-indigo-600 
            dark:from-cyan-400 dark:via-blue-400 dark:to-indigo-400
            bg-clip-text text-transparent">
            Project
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-xl sm:text-2xl md:text-3xl font-light mb-6 
          text-cyan-600 dark:text-cyan-300">
          Start with a question. Learn by building.
        </p>

        {/* Description */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg leading-relaxed mb-10 
          text-gray-600 dark:text-gray-400">
          Turn your curiosity-driven ideas into functional prototypes and groundbreaking technologies. 
          
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onApply}
            className="px-8 py-4 rounded-full font-semibold 
              bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 
              dark:from-cyan-500 dark:via-blue-500 dark:to-indigo-500
              text-white 
              shadow-lg dark:shadow-[0_0_40px_rgba(6,182,212,0.3)]
              hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
          >
            Apply Now <ArrowRight className="w-4 h-4" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleMyStatus}
            className="px-8 py-4 rounded-full font-semibold 
              bg-gradient-to-r from-indigo-600 to-purple-600 
              dark:from-indigo-500 dark:to-purple-500
              text-white 
              shadow-lg dark:shadow-[0_0_40px_rgba(99,102,241,0.25)]
              hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
          >
            My Status <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center 
          text-gray-400 dark:text-gray-500"
      >
        <span className="text-[10px] tracking-widest uppercase mb-2">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 border rounded-full flex justify-center 
            border-gray-300 dark:border-white/20"
        >
          <motion.div
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 rounded-full mt-1.5 
              bg-gray-400 dark:bg-gray-400"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

/* ----------------------------------------------------------------
   OBJECTIVES SECTION
---------------------------------------------------------------- */
const objectives = [
  { icon: Compass, text: "Foster exploratory curiosity and student-driven problem discovery across all domains", gradient: "from-cyan-400 to-blue-500" },
  { icon: Cpu, text: "Build rapid proof-of-concept hardware & software prototypes in advanced lab maker spaces", gradient: "from-blue-500 to-indigo-600" },
  { icon: Target, text: "Transform curiosity-sparked concepts into viable solutions with tangible real-world application", gradient: "from-amber-400 to-orange-500" },
  { icon: Users, text: "Encourage multidisciplinary team collaboration between engineering, science, and design", gradient: "from-emerald-400 to-teal-600" },
];

const ObjectivesSection = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const cardsRef = useRef<HTMLDivElement>(null);
  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted && theme === "dark";

  return (
    <section className="relative py-24 lg:py-32 px-6 bg-background" id="goals">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-6 ${isDark ? "bg-cyan-500/10 text-cyan-400" : "bg-cyan-100 text-cyan-600"}`}>
            Mission & Goals
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Curiosity{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Objectives</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Encouraging bold questions, rapid experimentation, and hands-on making at IIT Jammu.
          </p>
        </motion.div>

        <div ref={cardsRef} className="grid sm:grid-cols-2 gap-6">
          {objectives.map((obj, i) => {
            const Icon = obj.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <SpotlightCard className="p-8 flex items-start gap-5 h-full">
                  <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${obj.gradient} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <p className={`text-base sm:text-lg font-medium leading-relaxed ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                    {obj.text}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ----------------------------------------------------------------
   FACILITIES & SUPPORT
---------------------------------------------------------------- */
const facilities = [
  { icon: Wrench, title: "Tinkerer's Lab & Maker Space", desc: "Access to 3D printing, laser cutting, CNC machines, electronics workstations, and prototyping benches.", gradient: "from-cyan-500 to-blue-600" },
  { icon: Banknote, title: "Prototype Grant Funding", desc: "Financial support for acquiring specialized components, development boards, sensors, and raw materials.", gradient: "from-emerald-500 to-green-600" },
  { icon: GraduationCap, title: "Faculty & Industry Mentorship", desc: "Expert technical guidance, review sessions, and design optimization from seasoned faculty and mentors.", gradient: "from-purple-500 to-pink-600" },
  { icon: Building2, title: "Co-Working Infrastructure", desc: "Collaborative space equipped with high-speed network, meeting rooms, and testing environments.", gradient: "from-blue-500 to-indigo-600" },
  { icon: Layers, title: "Pre-Incubation Pipeline", desc: "Direct pathway for mature curiosity projects to graduate into PIGA and the I3C incubation ecosystem.", gradient: "from-orange-500 to-red-500" },
  { icon: BookOpen, title: "Hands-on Workshops", desc: "Bootcamps on PCB design, embedded firmware, CAD modeling, rapid manufacturing, and product design.", gradient: "from-amber-500 to-orange-600" },
];

const FacilitiesSection = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted && theme === "dark";

  return (
    <section className="relative py-24 lg:py-32 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-6 ${isDark ? "bg-blue-500/10 text-blue-400" : "bg-blue-100 text-blue-600"}`}>
            Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            What We{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">Provide</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Comprehensive tools, facilities, and guidance to take your idea from sketch to reality.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((fac, i) => {
            const Icon = fac.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <SpotlightCard className="p-8 h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${fac.gradient} flex items-center justify-center shadow-lg mb-5 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className={`text-xl font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>
                    {fac.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                    {fac.desc}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ----------------------------------------------------------------
   CURIOSITY PROCESS (Tabbed: Who Can Apply / How to Apply / Selection / After Selection)
---------------------------------------------------------------- */
const ProcessSection = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted && theme === "dark";

  const tabs = [
    {
      label: "Who Can Apply",
      icon: Users,
      gradient: "from-cyan-500 to-blue-600",
      content: (
        <div className="space-y-6">
          <div>
            <h4 className={`text-lg font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>Eligibility Criteria</h4>
            <ul className={`space-y-2.5 ${isDark ? "text-slate-300" : "text-gray-600"}`}>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                Undergraduate, Postgraduate, and PhD students of IIT Jammu (internal) and external.
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                Solo innovators or Interdisciplinary teams (e.g. Mechanical + CS + Electrical).
              </li>
            </ul>
          </div>
          <div>
            <h4 className={`text-lg font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>What We Look For</h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "Curiosity & creative problem discovery",
                "Hands-on feasibility and maker approach",
                "Clear technical exploration goals",
                "Dedication and timeline commitment",
                "Potential to solve real societal or technological challenges"
              ].map((req, i) => (
                <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isDark ? "bg-white/5" : "bg-gray-50"}`}>
                  <Target className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                  <span className={`text-sm ${isDark ? "text-slate-300" : "text-gray-700"}`}>{req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    
    {
      label: "How to Apply",
      icon: FileText,
      gradient: "from-blue-500 to-indigo-600",
      content: (
        <div className="space-y-6">
          <div className={`p-6 rounded-2xl border ${isDark ? "bg-white/5 border-white/10" : "bg-cyan-50/60 border-cyan-100"}`}>
            <h4 className={`text-lg font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>
              Submit Proposal via I2EDC Portal
            </h4>
            <p className={`mb-4 text-sm ${isDark ? "text-slate-300" : "text-gray-600"}`}>
              Click "Apply Now" to access the digital 2-step application form. Your proposal will capture:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "Curiosity question & problem overview",
                "Proposed technical methodology & tools",
                "Estimated bill of materials (BOM)",
                "Expected proof-of-concept milestone"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-blue-500" />
                  <span className={`text-sm ${isDark ? "text-slate-300" : "text-gray-700"}`}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className={`flex items-center gap-3 px-5 py-3 rounded-xl ${isDark ? "bg-white/5" : "bg-gray-50"}`}>
              <Mail className="w-5 h-5 text-cyan-500" />
              <span className={`text-sm font-medium ${isDark ? "text-slate-200" : "text-gray-800"}`}>i2edc@iitjammu.ac.in</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      label: "What you need",
      icon: Users,
      gradient: "from-cyan-500 to-blue-600",
      content: (
        <div className="space-y-6">
          <div>
            <ul className={`space-y-2.5 ${isDark ? "text-slate-300" : "text-gray-600"}`}>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                What is the problem?
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                Who has the problem?
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                How are they splving it now?
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                How are the existing solutions inadaquate?
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                What is the proposal?
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    
  ];

  return (
    <section className="relative py-24 lg:py-32 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-6 ${isDark ? "bg-blue-500/10 text-blue-400" : "bg-blue-100 text-blue-600"}`}>
            Roadmap
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Curiosity Project{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">Process</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            From initial application to working prototype—step by step.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className={`flex flex-wrap justify-center gap-2 mb-10 p-1.5 rounded-2xl ${isDark ? "bg-white/5" : "bg-gray-100"}`}>
          {tabs.map((tab, i) => {
            const TIcon = tab.icon;
            return (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`relative flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  activeTab === i
                    ? "text-white shadow-lg"
                    : isDark
                      ? "text-gray-400 hover:text-white"
                      : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {activeTab === i && (
                  <motion.div
                    layoutId="curiosityProcessTab"
                    className={`absolute inset-0 rounded-xl bg-gradient-to-r ${tab.gradient} shadow-lg`}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <TIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <SpotlightCard className="p-8 sm:p-10">
              <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${tabs[activeTab].gradient} bg-clip-text text-transparent`}>
                {tabs[activeTab].label}
              </h3>
              {tabs[activeTab].content}
            </SpotlightCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

/* ----------------------------------------------------------------
   IPR SECTION
---------------------------------------------------------------- */
const IPRSection = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted && theme === "dark";

  const iprPoints = [
    { icon: Shield, text: "Student inventor rights protected under IIT Jammu IPR Guidelines" },
    { icon: Scale, text: "Transparent co-ownership structure for institute-supported projects" },
    { icon: Compass, text: "Seamless transition pathway for patent filing and tech commercialization" },
  ];

  return (
    <section className="relative py-24 lg:py-32 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-6 ${isDark ? "bg-amber-500/10 text-amber-400" : "bg-amber-100 text-amber-600"}`}>
            Protection
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Intellectual Property{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">(IPR)</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Safe, inventor-friendly intellectual property governance.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {iprPoints.map((point, i) => {
            const PIcon = point.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <SpotlightCard className="p-8 text-center h-full flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg mb-5">
                    <PIcon className="w-7 h-7 text-white" />
                  </div>
                  <p className={`text-sm font-medium leading-relaxed ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                    {point.text}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ----------------------------------------------------------------
   FUNDING DETAILS
---------------------------------------------------------------- */
const FundingSection = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted && theme === "dark";

  return (
    <section className="relative py-24 lg:py-32 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-6 ${isDark ? "bg-green-500/10 text-green-400" : "bg-green-100 text-green-600"}`}>
            Financial Grants
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Curiosity Grant{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">Support</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Funding support structured to empower student makers and inventors.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Main funding card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SpotlightCard className="p-8 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                  <IndianRupee className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>50,000</h3>
                  <p className={`text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>Prototyping and Materials</p>
                </div>
              </div>

              <p className={`text-sm mb-6 px-4 py-3 rounded-xl ${isDark ? "bg-amber-500/10 text-amber-300" : "bg-amber-50 text-amber-700"}`}>
                ⚠️ Reimbursement and procurement-based model with committee oversight
              </p>

              <h4 className={`text-base font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>Eligible Expenditures</h4>
              <ul className="space-y-2">
                {[
                  "Electronic modules, microcontrollers, and sensors",
                  "3D printing filaments, machining materials, and hardware",
                  "Consumables and necessary project supplies"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className={`text-sm ${isDark ? "text-slate-300" : "text-gray-700"}`}>{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>

          {/* Value Added Support */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <SpotlightCard className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Lab Access</h4>
                  <p className={`text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>High-end machinery, laser cutters & 3D printers</p>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>PIGA & Incubation Fast-Track</h4>
                  <p className={`text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>High-performing prototypes receive fast-track recommendation for PIGA grants up to ₹3 Lakh</p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ----------------------------------------------------------------
   DURATION
---------------------------------------------------------------- */
const DurationSection = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted && theme === "dark";

  return (
    <section className="relative py-16 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SpotlightCard className="p-10 sm:p-14 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg mx-auto mb-6">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>
              Project Duration
            </h3>
            <p className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent mb-3">
              6–12 Months
            </p>
            <p className={`text-base ${isDark ? "text-slate-400" : "text-gray-600"}`}>
              Semester-aligned milestone checkpoints and prototyping cycles
            </p>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};

/* ----------------------------------------------------------------
   FAQ SECTION
---------------------------------------------------------------- */
interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  title: string;
  icon: any;
  gradient: string;
  items: FAQItem[];
}

const faqData: FAQCategory[] = [
  {
    title: "General",
    icon: HelpCircle,
    gradient: "from-cyan-500 to-blue-600",
    items: [
      { question: "What is the Curiosity Project?", answer: "The Curiosity Project is an I2EDC initiative designed to support students who want to explore hands-on technical ideas, solve unconventional problems, and build functional hardware or software prototypes." },
      { question: "Is there any application fee?", answer: "No, applying to the Curiosity Project is completely free." },
      { question: "Can first-year students apply?", answer: "Yes! Students from any year (B.Tech, M.Tech, M.Sc, PhD) are welcome to apply." },
    ],
  },
  {
    title: "Eligibility & Teams",
    icon: Users,
    gradient: "from-blue-500 to-indigo-600",
    items: [
      { question: "Can I apply individually or in a team?", answer: "Both individual applicants and teams are eligible. We encourage cross-disciplinary teams of 2 to 4 members." },
      { question: "Do I need a faculty advisor?", answer: "Having a faculty mentor is recommended and helps with specialized lab access, but you can also submit your idea first and be paired with a mentor during evaluation." },
    ],
  },
  {
    title: "Funding & Resources",
    icon: Banknote,
    gradient: "from-green-500 to-emerald-600",
    items: [
      { question: "How is the funding released?", answer: "Funding is milestone-based and processed on a reimbursement/direct procurement basis against validated invoices for approved components." },
      { question: "What items can be funded?", answer: "Microcontrollers, sensors, mechanical parts, 3D printing filaments, PCB fabrication, and necessary testing services." },
    ],
  },
  {
    title: "Relation to PIGA",
    icon: Sparkles,
    gradient: "from-purple-500 to-pink-600",
    items: [
      { question: "How does Curiosity Project differ from PIGA?", answer: "Curiosity Project focuses on early-stage exploration, hands-on tinkering, and building initial proof-of-concept prototypes. PIGA (Pre-Incubation Grant Application) focuses on pre-incubation, business model validation, and commercialization preparation." },
      { question: "Can a Curiosity Project graduate to PIGA?", answer: "Yes! Successful Curiosity Projects with functional prototypes and strong market potential are directly fast-tracked for PIGA evaluation." },
    ],
  },
];

const FAQSection = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [openCategory, setOpenCategory] = useState(0);
  const [openItem, setOpenItem] = useState<string | null>(null);

  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted && theme === "dark";

  const toggleItem = (key: string) => {
    setOpenItem(prev => (prev === key ? null : key));
  };

  return (
    <section className="relative py-24 lg:py-32 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-6 ${isDark ? "bg-cyan-500/10 text-cyan-400" : "bg-cyan-100 text-cyan-600"}`}>
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Questions</span>
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <div className={`flex flex-wrap justify-center gap-2 mb-10 p-1.5 rounded-2xl ${isDark ? "bg-white/5" : "bg-gray-100"}`}>
          {faqData.map((cat, i) => {
            const CIcon = cat.icon;
            return (
              <button
                key={i}
                onClick={() => { setOpenCategory(i); setOpenItem(null); }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  openCategory === i
                    ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md"
                    : isDark
                      ? "text-gray-400 hover:text-white"
                      : "text-gray-500 hover:text-gray-900"
                }`}
              >
                <CIcon className="w-4 h-4" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Accordion items */}
        <div className="space-y-3">
          {faqData[openCategory]?.items.map((item, i) => {
            const key = `${openCategory}-${i}`;
            const isOpen = openItem === key;

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <SpotlightCard className="overflow-hidden">
                  <button
                    onClick={() => toggleItem(key)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4"
                  >
                    <span className={`text-base font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                      {item.question}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-cyan-500/20 text-cyan-400" : isDark ? "bg-white/5 text-gray-400" : "bg-gray-100 text-gray-500"
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className={`px-5 sm:px-6 pb-6 pt-0 text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                          <div className={`pt-4 border-t ${isDark ? "border-white/5" : "border-gray-100"}`}>
                            {item.answer}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ----------------------------------------------------------------
   APPLICATION FORM
---------------------------------------------------------------- */
interface FormField {
  id: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "textarea";
  placeholder: string;
  helper?: string;
  required?: boolean;
  rows?: number;
}

const basicFields: FormField[] = [
  { id: "project_title", label: "Project Title", type: "text", placeholder: "e.g. Autonomous Solar Powered Aquatic Drone", required: true },
  { id: "date", label: "Date", type: "date", placeholder: "", required: true },
  { id: "full_name", label: "Full Name (Lead)", type: "text", placeholder: "Your full name", required: true },
  { id: "email", label: "Email Address", type: "email", placeholder: "your_id@iitjammu.ac.in", required: true },
  { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 XXXXX XXXXX", required: true },
  { id: "organisation", label: "Department / Organisation", type: "text", placeholder: "e.g. Dept of Mechanical Engg, IIT Jammu", required: true },
];

const pitchSections: FormField[] = [
  {
    id: "elevator_pitch",
    label: "Elevator Pitch / Problem Statement",
    type: "textarea",
    placeholder: "Briefly explain the curiosity inquiry or challenge you are tackling in 50 words...",
    helper: "Describe what you want to build or explore and why it sparked your curiosity.",
    required: true,
    rows: 3,
  },
  {
    id: "team",
    label: "Team Members & Roles",
    type: "textarea",
    placeholder: "Lead, co-members, department, roll numbers, and technical specialties...",
    helper: "Detail founding student members, mentors, and respective technical responsibilities.",
    required: true,
    rows: 3,
  },
  {
    id: "problem_opportunity",
    label: "Problem Exploration & Novelty",
    type: "textarea",
    placeholder: "What real problem does this address? What makes this approach intriguing or distinct?",
    helper: "Identify existing limitations and why this project is an exciting exploratory breakthrough.",
    required: true,
    rows: 3,
  },
  {
    id: "solution_technology",
    label: "Proposed Technical Solution & Architecture",
    type: "textarea",
    placeholder: "Components, hardware, embedded platforms, software stacks, or fabrication techniques...",
    helper: "Outline key technical components (e.g. ESP32, Computer Vision, CAD 3D Printing).",
    required: true,
    rows: 4,
  },
  {
    id: "current_status",
    label: "Current Status & Readiness",
    type: "textarea",
    placeholder: "Concept stage / Simulation ready / Bench prototype / Early test...",
    helper: "Indicate whether this is in the conceptual, literature review, CAD, or lab bench testing stage.",
    required: true,
    rows: 3,
  },
  {
    id: "unique_value_proposition",
    label: "Curiosity Value & Practical Impact",
    type: "textarea",
    placeholder: "What new capability, performance gain, or insight will this project yield?",
    helper: "Highlight what makes this approach unique or beneficial compared to status quo.",
    required: true,
    rows: 3,
  },
  {
    id: "cost_budget",
    label: "Estimated Bill of Materials (BOM) & Budget",
    type: "textarea",
    placeholder: "List required components, sensors, microcontrollers, materials, and approximate costs...",
    helper: "Provide an itemized cost estimate for prototype components and lab testing consumables.",
    required: true,
    rows: 4,
  },
  {
    id: "key_metrics",
    label: "Milestones & Validation Criteria",
    type: "textarea",
    placeholder: "How will you demonstrate success? (e.g. proof of communication, physical prototype demonstration)...",
    helper: "List clear measurable criteria to validate the prototype functionality.",
    required: true,
    rows: 3,
  },
  {
    id: "customer_segments",
    label: "Target Use-Cases & Beneficiaries",
    type: "textarea",
    placeholder: "Who will benefit from this solution? Industry, research lab, community, students?",
    helper: "Describe potential end-users or applied beneficiaries of this technology.",
    required: true,
    rows: 3,
  },
  {
    id: "twelve_month_plan",
    label: "Execution Roadmap & Timeline",
    type: "textarea",
    placeholder: "Month 1: Design & Procurement | Month 2-3: Assembly & Code | Month 4: Testing & Demo...",
    helper: "Outline target milestones across the project timeline.",
    required: true,
    rows: 4,
  },
];

const CuriosityApplicationForm = ({ onClose }: { onClose: () => void }) => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({
    date: new Date().toISOString().split("T")[0],
  });
  const [currentStep, setCurrentStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted && theme === "dark";

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "unset"; };
  }, []);

  const handleChange = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleNext = () => {
    const missing = basicFields.filter(f => f.required && !formData[f.id]?.trim());
    if (missing.length > 0) {
      toast.error(`Please fill: ${missing.map(f => f.label).join(", ")}`);
      return;
    }
    setCurrentStep(1);
    formRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setCurrentStep(0);
    formRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    const missingPitch = pitchSections.filter(f => f.required && !formData[f.id]?.trim());
    if (missingPitch.length > 0) {
      toast.error(`Please fill: ${missingPitch.map(f => f.label).join(", ")}`);
      return;
    }

    setSubmitting(true);
    try {
      // Submits to the dedicated Curiosity Project endpoint
      await api.post("/curiosity/submit/", formData);
      toast.success("Curiosity Project application submitted successfully! 🚀");
      onClose();
    } catch (err: any) {
      console.error("Curiosity application submission error:", err);
      const msg = err.response?.data?.error 
        || err.response?.data?.detail 
        || (typeof err.response?.data === "object" ? Object.values(err.response.data).flat().join(", ") : "")
        || "Failed to submit Curiosity Project application";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const totalPitchFields = pitchSections.length;
  const filledPitchFields = pitchSections.filter(f => formData[f.id]?.trim()).length;
  const progress = currentStep === 0 ? 0 : Math.round((filledPitchFields / totalPitchFields) * 100);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-3xl max-h-[90vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden ${
          isDark
            ? "bg-slate-900 border-white/10 shadow-cyan-500/10"
            : "bg-white border-gray-200"
        }`}
      >
        {/* Header */}
        <div className={`flex-shrink-0 px-6 sm:px-8 py-5 border-b flex items-center justify-between ${
          isDark ? "border-white/10" : "border-gray-200"
        }`}>
          <div>
            <h2 className={`text-xl sm:text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
              {currentStep === 0 ? "Curiosity Applicant Details" : "Curiosity Project Proposal"}
            </h2>
            <p className={`text-sm mt-1 ${isDark ? "text-slate-400" : "text-gray-500"}`}>
              {currentStep === 0
                ? "Step 1 of 2: Lead Applicant & Academic Info"
                : `Step 2 of 2: ${filledPitchFields}/${totalPitchFields} proposal sections filled`
              }
            </p>
          </div>
          <button
            onClick={onClose}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              isDark
                ? "hover:bg-white/10 text-gray-400 hover:text-white"
                : "hover:bg-gray-100 text-gray-500 hover:text-gray-900"
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar (step 1 only) */}
        {currentStep === 1 && (
          <div className={`flex-shrink-0 h-1 ${isDark ? "bg-white/5" : "bg-gray-100"}`}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-full"
            />
          </div>
        )}

        {/* Scrollable content */}
        <div ref={formRef} className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
          {/* Info banner */}
          {currentStep === 1 && (
            <div className={`mb-6 p-4 rounded-xl text-sm leading-relaxed ${
              isDark
                ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                : "bg-cyan-50 text-cyan-800 border border-cyan-100"
            }`}>
              <strong>Note:</strong> Be concise, clear, and focused on the technical exploration and prototype milestones.
            </div>
          )}

          <AnimatePresence mode="wait">
            {currentStep === 0 ? (
              <motion.div
                key="step-0"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                {basicFields.map((field, i) => (
                  <motion.div
                    key={field.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <label className={`block text-sm font-semibold mb-2 ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                      {field.label}
                      {field.required && <span className="text-red-400 ml-1">*</span>}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formData[field.id] || ""}
                      onChange={(e) => handleChange(field.id, e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none border ${
                        isDark
                          ? "bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-cyan-500/50 focus:bg-white/10 focus:ring-1 focus:ring-cyan-500/30"
                          : "bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-cyan-400 focus:bg-white focus:ring-1 focus:ring-cyan-200"
                      }`}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {pitchSections.map((field, i) => (
                  <motion.div
                    key={field.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    className={`p-5 rounded-2xl border transition-colors ${
                      isDark
                        ? "bg-white/[0.02] border-white/5 hover:border-white/10"
                        : "bg-gray-50/50 border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <label className={`block text-sm font-bold mb-1 ${isDark ? "text-white" : "text-gray-900"}`}>
                      {field.label}
                      {field.required && <span className="text-red-400 ml-1">*</span>}
                    </label>
                    {field.helper && (
                      <p className={`text-xs mb-3 leading-relaxed ${isDark ? "text-slate-500" : "text-gray-400"}`}>
                        {field.helper}
                      </p>
                    )}
                    <textarea
                      rows={field.rows || 3}
                      placeholder={field.placeholder}
                      value={formData[field.id] || ""}
                      onChange={(e) => handleChange(field.id, e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl text-sm resize-none transition-all duration-200 outline-none border ${
                        isDark
                          ? "bg-white/5 border-white/10 text-white placeholder:text-slate-600 focus:border-cyan-500/50 focus:bg-white/10 focus:ring-1 focus:ring-cyan-500/30"
                          : "bg-white border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-200"
                      }`}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className={`flex-shrink-0 px-6 sm:px-8 py-4 border-t flex items-center justify-between ${
          isDark ? "border-white/10 bg-slate-900/80" : "border-gray-200 bg-gray-50/80"
        } backdrop-blur-sm`}>
          {currentStep === 0 ? (
            <>
              <button
                onClick={onClose}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isDark
                    ? "text-gray-400 hover:text-white hover:bg-white/10"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                Cancel
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20 hover:shadow-xl transition-all flex items-center gap-2"
              >
                Next: Project Proposal <ArrowRight className="w-4 h-4" />
              </motion.button>
            </>
          ) : (
            <>
              <button
                onClick={handleBack}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isDark
                    ? "text-gray-400 hover:text-white hover:bg-white/10"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                ← Back
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                disabled={submitting}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20 hover:shadow-xl transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Curiosity Application <Send className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
