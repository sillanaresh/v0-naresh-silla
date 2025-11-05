"use client"

import {
  Mail,
  Phone,
  Linkedin,
  Award,
  TrendingUp,
  Users,
  Zap,
  Target,
  Code,
  Database,
  Brain,
  Star,
  Sparkles,
  Download,
  Calendar,
  ExternalLink,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useState } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Portfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])

  useEffect(() => {
    setIsVisible(true)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f1ed] via-amber-50/30 to-orange-50/20 dark:from-[#1a1410] dark:via-amber-950/20 dark:to-stone-950 overflow-hidden transition-colors duration-500">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 bg-gradient-to-r from-amber-200/30 to-orange-200/30 dark:from-amber-900/20 dark:to-orange-900/20 rounded-full blur-3xl"
          style={{
            left: mousePosition.x / 15,
            top: mousePosition.y / 15,
            transform: "translate(-50%, -50%)",
          }}
        />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-amber-100/20 dark:bg-amber-900/10 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-orange-100/15 dark:bg-orange-900/10 rounded-full blur-2xl" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-teal-100/10 to-cyan-100/10 dark:from-teal-900/5 dark:to-cyan-900/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="max-w-8xl mx-auto px-6 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-10"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-3 backdrop-blur-xl border border-amber-300/50 dark:border-amber-800/50 text-amber-900 dark:text-amber-100 px-6 py-3 rounded-full text-sm font-semibold bg-amber-100/50 dark:bg-amber-900/30 shadow-lg"
              >
                <Award className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                AI Hackathon Winner • Top 10% Performer
              </motion.div>

              <div className="space-y-6">
                <h1 className="text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-950 via-amber-800 to-orange-900 dark:from-amber-200 dark:via-amber-300 dark:to-orange-400 tracking-tight font-bold lg:text-8xl leading-none">
                  Naresh Silla
                </h1>
                <p className="text-3xl lg:text-4xl font-light text-amber-900 dark:text-amber-200">
                  Product Manager - AI
                </p>
              </div>

              <p className="text-xl max-w-2xl leading-relaxed font-normal text-amber-800 dark:text-amber-300">
                Transforming Generative AI and Machine Learning prototypes into production-ready products that drive
                revenue growth, enhance user engagement, and deliver measurable business impact.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <motion.a
                  href="mailto:silla.naresh@gmail.com?subject=Let's Connect"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-500 dark:to-orange-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 group"
                >
                  <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Schedule a Call
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 bg-white/80 dark:bg-amber-950/50 backdrop-blur-xl border-2 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-100 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-amber-50 dark:hover:bg-amber-900/70 transition-all duration-300 group"
                >
                  <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                  View Resume
                </motion.a>
              </div>

              {/* Stats */}
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="flex flex-wrap gap-4 pt-6"
              >
                {[
                  { icon: TrendingUp, text: "+$30M Revenue Impact", color: "from-green-500 to-emerald-500" },
                  { icon: Users, text: "+18% DAU Growth", color: "from-blue-500 to-cyan-500" },
                  { icon: Zap, text: "5× Productivity Gains", color: "from-purple-500 to-pink-500" },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    variants={fadeInUp}
                    className="flex items-center gap-3 backdrop-blur-xl border border-amber-200/50 dark:border-amber-800/50 px-6 py-3 rounded-2xl hover:bg-amber-50/60 dark:hover:bg-amber-900/30 transition-all duration-300 group bg-white/40 dark:bg-amber-950/30 shadow-lg hover:shadow-xl"
                  >
                    <div className={`p-2 rounded-xl bg-gradient-to-br ${stat.color} shadow-md`}>
                      <stat.icon className="w-4 h-4 text-white group-hover:scale-110 transition-transform duration-200" />
                    </div>
                    <span className="font-semibold text-amber-950 dark:text-amber-100">{stat.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Award Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative group">
                {/* Floating Elements */}
                <Star className="absolute -top-4 -left-4 w-6 h-6 animate-pulse text-amber-600 dark:text-amber-400 z-10" />
                <Sparkles
                  className="absolute -top-3 -right-5 w-5 h-5 text-amber-500 dark:text-amber-300 z-10"
                  style={{ animation: "pulse 2s ease-in-out infinite", animationDelay: "1s" }}
                />

                {/* Award Image with luxury styling */}
                <motion.div
                  whileHover={{ scale: 1.02, rotateY: 5 }}
                  transition={{ duration: 0.3 }}
                  className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-100/60 to-orange-100/60 dark:from-amber-900/40 dark:to-orange-900/40 backdrop-blur-xl border-2 border-amber-200 dark:border-amber-800 group-hover:border-amber-300 dark:group-hover:border-amber-700 transition-all duration-500 shadow-2xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-transparent z-10" />
                  <Image
                    src="/images/rookie-award.png"
                    alt="Naresh Silla receiving Rookie Award at Capillary Technologies"
                    width={700}
                    height={500}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute bottom-6 left-6 right-6 z-20">
                    <div className="bg-white/95 dark:bg-amber-950/95 backdrop-blur-xl rounded-2xl p-5 border border-amber-200 dark:border-amber-800 shadow-xl">
                      <p className="text-base font-semibold text-amber-950 dark:text-amber-100 flex items-center gap-2">
                        <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                        Rookie Award Winner 2024
                      </p>
                      <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                        Given to top 10% employees at Capillary Technologies
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Professional Summary */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl lg:text-6xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-6 tracking-tight">
              Professional Impact
            </h2>
            <p className="text-2xl text-amber-800 dark:text-amber-300 font-light">
              6 years of transforming AI prototypes into revenue-driving products
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: TrendingUp,
                title: "Revenue Growth",
                description:
                  "Delivered product roadmaps resulting in +US $30M revenue impact across multiple brands and markets.",
                gradient: "from-green-500 to-emerald-600",
              },
              {
                icon: Users,
                title: "User Engagement",
                description:
                  "Achieved +18% increase in Daily Active Users through innovative gamification and AI-driven features.",
                gradient: "from-blue-500 to-cyan-600",
              },
              {
                icon: Zap,
                title: "Operational Excellence",
                description:
                  "95% reduction in setup time and 5× productivity gains through intelligent automation and AI copilots.",
                gradient: "from-purple-500 to-pink-600",
              },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="bg-white/60 dark:bg-amber-950/40 backdrop-blur-xl border-2 border-amber-200 dark:border-amber-800 hover:border-amber-300 dark:hover:border-amber-700 hover:bg-white/80 dark:hover:bg-amber-950/60 transition-all duration-500 group h-full shadow-xl hover:shadow-2xl hover:-translate-y-2">
                  <CardContent className="p-10 text-center h-full flex flex-col">
                    <div
                      className={`w-20 h-20 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-all duration-300 shadow-lg`}
                    >
                      <item.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-6">
                      {item.title}
                    </h3>
                    <p className="text-amber-800 dark:text-amber-300 font-light leading-relaxed text-lg flex-grow">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Work Experience */}
      <section className="py-32 bg-gradient-to-b from-transparent via-amber-50/40 to-transparent dark:via-amber-950/20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl lg:text-6xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-6 tracking-tight">
              Work Experience
            </h2>
            <p className="text-2xl text-amber-800 dark:text-amber-300 font-light">
              Transforming ideas into impactful products
            </p>
          </motion.div>

          <div className="space-y-12">
            {/* Capillary Technologies */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-white/70 dark:bg-amber-950/50 backdrop-blur-xl border-2 border-amber-200 dark:border-amber-800 hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-500 group shadow-xl hover:shadow-2xl">
                <CardContent className="p-12">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-10">
                    <div>
                      <h3 className="text-3xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-3">
                        Capillary Technologies
                      </h3>
                      <p className="text-2xl text-amber-700 dark:text-amber-400 font-light">Product Manager</p>
                    </div>
                    <div className="text-amber-700 dark:text-amber-400 font-light text-lg mt-2 lg:mt-0">
                      Feb 2023 – Present
                    </div>
                  </div>

                  <div className="grid lg:grid-cols-3 gap-10">
                    {[
                      {
                        icon: Brain,
                        title: "AiRA Copilot",
                        items: ["95% reduction in setup time", "5× increase in team throughput", "100% quality assurance"],
                      },
                      {
                        icon: Target,
                        title: "Milestones & Streaks Engine",
                        items: ["+18% increase in active users", "US $30M annualized revenue impact", "10M events processed daily"],
                      },
                      {
                        icon: TrendingUp,
                        title: "Alternate Currencies",
                        items: ["+17% campaign participation", "25% reduction in liability", "6 months deployment"],
                      },
                    ].map((project, i) => (
                      <div key={i} className="space-y-6">
                        <h4 className="text-xl font-semibold text-amber-950 dark:text-amber-100 flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-md">
                            <project.icon className="w-5 h-5 text-white" />
                          </div>
                          {project.title}
                        </h4>
                        <div className="space-y-3">
                          {project.items.map((item, j) => (
                            <div key={j} className="flex items-start gap-3">
                              <div className="w-2 h-2 bg-amber-600 dark:bg-amber-400 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-base text-amber-800 dark:text-amber-300 font-light">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Accenture AI */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="bg-white/70 dark:bg-amber-950/50 backdrop-blur-xl border-2 border-amber-200 dark:border-amber-800 hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-500 group shadow-xl hover:shadow-2xl">
                <CardContent className="p-12">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-10">
                    <div>
                      <h3 className="text-3xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-3">
                        Accenture AI
                      </h3>
                      <p className="text-2xl text-amber-700 dark:text-amber-400 font-light">
                        Data Science Practitioner
                      </p>
                    </div>
                    <div className="text-amber-700 dark:text-amber-400 font-light text-lg mt-2 lg:mt-0">
                      Jul 2021 – Jan 2023
                    </div>
                  </div>

                  <div className="rounded-3xl p-10 border-2 border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-900/20">
                    <h4 className="text-2xl font-semibold text-amber-950 dark:text-amber-100 mb-8">
                      Migration Runtime Suite
                    </h4>
                    <div className="grid md:grid-cols-3 gap-10">
                      {[
                        { value: "6,000+", label: "Engineer-hours saved annually" },
                        { value: "±8%", label: "Mean Absolute Error" },
                        { value: "200+", label: "Concurrent migration runs" },
                      ].map((stat, i) => (
                        <div key={i} className="text-center">
                          <div className="text-4xl font-light text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-orange-700 dark:from-amber-400 dark:to-orange-400 mb-3">
                            {stat.value}
                          </div>
                          <div className="text-sm text-amber-700 dark:text-amber-300 font-light">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Curl Analytics */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="bg-white/70 dark:bg-amber-950/50 backdrop-blur-xl border-2 border-amber-200 dark:border-amber-800 hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-500 group shadow-xl hover:shadow-2xl">
                <CardContent className="p-12">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-10">
                    <div>
                      <h3 className="text-3xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-3">
                        Curl Analytics
                      </h3>
                      <p className="text-2xl text-amber-700 dark:text-amber-400 font-light">Data Scientist</p>
                    </div>
                    <div className="text-amber-700 dark:text-amber-400 font-light text-lg mt-2 lg:mt-0">
                      Oct 2019 – Jul 2021
                    </div>
                  </div>

                  <div className="rounded-3xl p-10 border-2 border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-900/20">
                    <h4 className="text-2xl font-semibold text-amber-950 dark:text-amber-100 mb-8">
                      Global Lead – Time Prediction Platform
                    </h4>
                    <div className="grid md:grid-cols-4 gap-8">
                      {[
                        { value: "100K+", label: "Customers served" },
                        { value: "16", label: "ERP systems" },
                        { value: "20%", label: "Reduction in support tickets" },
                        { value: "8%", label: "Sales increase" },
                      ].map((stat, i) => (
                        <div key={i} className="text-center">
                          <div className="text-4xl font-light text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-orange-700 dark:from-amber-400 dark:to-orange-400 mb-3">
                            {stat.value}
                          </div>
                          <div className="text-sm text-amber-700 dark:text-amber-300 font-light">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl lg:text-6xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-6 tracking-tight">
              Skills & Expertise
            </h2>
            <p className="text-2xl text-amber-800 dark:text-amber-300 font-light">
              Bridging the gap between technology and business impact
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {[
              {
                icon: Target,
                title: "Product Management",
                skills: [
                  "Product Strategy",
                  "User Research",
                  "A/B Testing",
                  "Go-to-Market Strategy",
                  "KPI Analytics",
                  "Technical Documentation",
                  "PRDs",
                  "Stakeholder Management",
                  "Cross-functional Collaboration",
                  "Agile",
                  "Scrum",
                  "Executive Communication",
                  "Wireframing",
                  "Prototyping",
                  "Market Research",
                  "UX/UI",
                  "Figma",
                  "Customer Discovery",
                  "Product-Market Fit",
                  "OKRs",
                  "Jira",
                  "Confluence",
                ],
                gradient: "from-blue-500 to-cyan-600",
              },
              {
                icon: Code,
                title: "Technical Skills",
                skills: [
                  "Python",
                  "SQL",
                  "Machine Learning",
                  "Large Language Models",
                  "OpenAI API",
                  "API Design",
                  "HLD",
                  "Agentic flows",
                ],
                gradient: "from-purple-500 to-pink-600",
              },
            ].map((category, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Card className="bg-white/70 dark:bg-amber-950/50 backdrop-blur-xl border-2 border-amber-200 dark:border-amber-800 hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-500 group h-full shadow-xl hover:shadow-2xl">
                  <CardContent className="p-12">
                    <div className="flex items-center gap-4 mb-10">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${category.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg`}
                      >
                        <category.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-3xl font-serif font-bold text-amber-950 dark:text-amber-100">
                        {category.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-amber-100/60 dark:bg-amber-900/40 border border-amber-200 dark:border-amber-700 text-amber-900 dark:text-amber-100 px-5 py-2.5 rounded-xl text-base font-light hover:bg-amber-200/80 dark:hover:bg-amber-800/60 hover:border-amber-300 dark:hover:border-amber-600 transition-all duration-200 hover:scale-105"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-32 bg-gradient-to-b from-transparent via-amber-50/40 to-transparent dark:via-amber-950/20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl lg:text-6xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-6 tracking-tight">
              Education
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {[
              {
                icon: Database,
                degree: "PGDM, Business Analytics",
                institution: "IIDT, Tirupati",
                year: "2018 – 2019",
                gradient: "from-green-500 to-emerald-600",
              },
              {
                icon: Zap,
                degree: "B.Tech, Electronics & Communication",
                institution: "Andhra University, Visakhapatnam",
                year: "2014 – 2018",
                gradient: "from-orange-500 to-red-600",
              },
            ].map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Card className="bg-white/70 dark:bg-amber-950/50 backdrop-blur-xl border-2 border-amber-200 dark:border-amber-800 hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-500 group h-full shadow-xl hover:shadow-2xl hover:-translate-y-2">
                  <CardContent className="p-12 text-center">
                    <div
                      className={`w-20 h-20 bg-gradient-to-br ${edu.gradient} rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-all duration-300 shadow-lg`}
                    >
                      <edu.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-4">
                      {edu.degree}
                    </h3>
                    <p className="text-amber-800 dark:text-amber-300 mb-3 font-light text-lg">{edu.institution}</p>
                    <p className="text-amber-700 dark:text-amber-400 font-light text-base">{edu.year}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 relative">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl lg:text-6xl font-serif font-bold text-amber-950 dark:text-amber-100 mb-6 tracking-tight">
              Let's Connect
            </h2>
            <p className="text-2xl text-amber-800 dark:text-amber-300 mb-20 font-light">
              Ready to transform AI prototypes into revenue-driving products
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Mail,
                title: "Email",
                value: "silla.naresh@gmail.com",
                href: "mailto:silla.naresh@gmail.com",
                gradient: "from-blue-500 to-cyan-600",
              },
              {
                icon: Phone,
                title: "Phone",
                value: "+91-7093808678",
                href: "tel:+917093808678",
                gradient: "from-green-500 to-emerald-600",
              },
              {
                icon: Linkedin,
                title: "LinkedIn",
                value: "Connect with me",
                href: "https://www.linkedin.com/in/naresh-silla",
                gradient: "from-blue-600 to-indigo-600",
              },
            ].map((contact, i) => (
              <motion.a
                key={i}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <Card className="bg-white/70 dark:bg-amber-950/50 backdrop-blur-xl border-2 border-amber-200 dark:border-amber-800 hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-300 shadow-xl hover:shadow-2xl">
                  <CardContent className="p-10 text-center">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${contact.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200 shadow-lg`}
                    >
                      <contact.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-amber-950 dark:text-amber-100 mb-3 flex items-center justify-center gap-2">
                      {contact.title}
                      {contact.href.startsWith("http") && <ExternalLink className="w-4 h-4" />}
                    </h3>
                    <p className="text-amber-800 dark:text-amber-300 font-light">{contact.value}</p>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t-2 border-amber-200 dark:border-amber-800 bg-gradient-to-b from-transparent to-amber-50/60 dark:to-amber-950/30">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-amber-700 dark:text-amber-400 font-light text-lg">
            © 2025 Naresh Silla. Transforming AI into business impact.
          </p>
        </div>
      </footer>
    </div>
  )
}
