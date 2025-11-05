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
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useState } from "react"
import Image from "next/image"

export default function Portfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-[#f5f1ed] overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-gradient-to-r from-amber-100/20 to-orange-100/20 rounded-full blur-3xl"
          style={{
            left: mousePosition.x / 15,
            top: mousePosition.y / 15,
            transform: "translate(-50%, -50%)",
          }}
        />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-amber-100/15 rounded-full blur-2xl" />
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-orange-100/10 rounded-full blur-2xl" />
      </div>

      {/* Hero Section */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div
              className={`space-y-8 transition-all duration-1000 ease-out ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
            >
              <div className="inline-flex items-center gap-3 backdrop-blur-xl border border-amber-200 text-amber-900 px-5 py-2.5 rounded-full text-sm font-semibold bg-amber-50/40">
                <Award className="w-4 h-4 text-amber-700" />
                AI Hackathon Winner • Rookie Award Winner
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl font-serif text-amber-950 tracking-tight font-bold lg:text-7xl">
                  Naresh Silla
                </h1>
                <p className="text-2xl lg:text-3xl font-light text-amber-900">Product Manager - AI</p>
              </div>

              <p className="text-lg max-w-2xl leading-relaxed font-normal text-amber-800">
                Transforming Generative AI and Machine Learning prototypes into production-ready products that drive
                revenue growth, enhance user engagement, and deliver measurable business impact.
              </p>

              <div className="flex flex-wrap gap-4 pt-6">
                <div className="flex items-center gap-3 backdrop-blur-xl border border-amber-200 px-6 py-3 rounded-2xl hover:bg-amber-50/60 transition-all duration-300 group bg-amber-50/30">
                  <TrendingUp className="w-5 h-5 text-amber-700 group-hover:scale-110 transition-transform duration-200" />
                  <span className="font-medium text-amber-950">+$30M Revenue Impact</span>
                </div>
                <div className="flex items-center gap-3 backdrop-blur-xl border border-amber-200 px-6 py-3 rounded-2xl hover:bg-amber-50/60 transition-all duration-300 group bg-amber-50/30">
                  <Users className="w-5 h-5 text-amber-700 group-hover:scale-110 transition-transform duration-200" />
                  <span className="font-medium text-amber-950">+18% DAU Growth</span>
                </div>
                <div className="flex items-center gap-3 backdrop-blur-xl border border-amber-200 px-6 py-3 rounded-2xl hover:bg-amber-50/60 transition-all duration-300 group bg-amber-50/30">
                  <Zap className="w-5 h-5 text-amber-700 group-hover:scale-110 transition-transform duration-200" />
                  <span className="font-medium text-amber-950">5× Productivity Gains</span>
                </div>
              </div>
            </div>

            {/* Right Content - Award Image */}
            <div
              className={`relative transition-all duration-1000 delay-200 ease-out ${isVisible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
            >
              <div className="relative group">
                {/* Floating Elements */}
                <Star className="absolute -top-3 -left-3 w-4 h-4 animate-pulse text-amber-600" />
                <Sparkles
                  className="absolute -top-2 -right-4 w-3 h-3 text-amber-400/60"
                  style={{ animation: "pulse 2s ease-in-out infinite", animationDelay: "1s" }}
                />

                {/* Award Image with luxury styling */}
                <div className="relative overflow-hidden rounded-3xl bg-amber-50/50 backdrop-blur-xl border border-amber-200 group-hover:border-amber-300 transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-amber-900/10 to-transparent z-10" />
                  <Image
                    src="/images/rookie-award.png"
                    alt="Naresh Silla receiving Rookie Award at Capillary Technologies"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-6 left-6 right-6 z-20">
                    <div className="bg-amber-50/90 backdrop-blur-xl rounded-2xl p-4 border border-amber-200">
                      <p className="text-sm font-medium text-amber-950">🏆 Rookie Award Winner</p>
                      <p className="text-xs text-amber-700 mt-1">Given to top 10% employees at Capillary</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Summary */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-amber-950 mb-6 tracking-tight">
              Professional Impact
            </h2>
            <p className="text-xl text-amber-800 font-light">
              6 years of transforming AI prototypes into revenue-driving products
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-amber-50/40 backdrop-blur-xl border border-amber-200 hover:border-amber-300 hover:bg-amber-50/60 transition-all duration-500 group">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-amber-100/60 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-100/80 transition-colors duration-300">
                  <TrendingUp className="w-8 h-8 text-amber-700" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-amber-950 mb-4">Revenue Growth</h3>
                <p className="text-amber-800 font-light leading-relaxed">
                  Delivered product roadmaps resulting in +US $30M revenue impact across multiple brands and markets.
                </p>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-xl border border-amber-200 hover:border-amber-300 hover:bg-amber-50/60 transition-all duration-500 group bg-amber-50/40">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-amber-100/60 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-100/80 transition-colors duration-300">
                  <Users className="w-8 h-8 text-amber-700" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-amber-950 mb-4">User Engagement</h3>
                <p className="text-amber-800 font-light leading-relaxed">
                  Achieved +18% increase in Daily Active Users through innovative gamification and AI-driven features.
                </p>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-xl border border-amber-200 hover:border-amber-300 hover:bg-amber-50/60 transition-all duration-500 group bg-amber-50/40">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-amber-100/60 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-100/80 transition-colors duration-300">
                  <Zap className="w-8 h-8 text-amber-700" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-amber-950 mb-4">Operational Excellence</h3>
                <p className="text-amber-800 font-light leading-relaxed">
                  95% reduction in setup time and 5× productivity gains through intelligent automation and AI copilots.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Work Experience */}
      <section className="py-24 bg-amber-50/30 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-amber-950 mb-6 tracking-tight">
              Work Experience
            </h2>
            <p className="text-xl text-amber-800 font-light">Transforming ideas into impactful products</p>
          </div>

          <div className="space-y-12">
            {/* Capillary Technologies */}
            <Card className="bg-amber-50/40 backdrop-blur-xl border border-amber-200 hover:border-amber-300 transition-all duration-500 group">
              <CardContent className="p-10">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-amber-950 mb-2">Capillary Technologies</h3>
                    <p className="text-xl text-amber-700 font-light">Product Manager </p>
                  </div>
                  <div className="text-amber-700 font-light">Feb 2023 – Present</div>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">
                  <div className="space-y-6">
                    <h4 className="text-lg font-medium text-amber-950 flex items-center gap-3">
                      <Brain className="w-5 h-5 text-amber-700" />
                      AiRA Copilot
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-amber-700 rounded-full"></div>
                        <span className="text-sm text-amber-800 font-light">95% reduction in setup time</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-amber-700 rounded-full"></div>
                        <span className="text-sm text-amber-800 font-light">5× increase in team throughput</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-amber-700 rounded-full"></div>
                        <span className="text-sm text-amber-800 font-light">100% quality assurance</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-lg font-medium text-amber-950 flex items-center gap-3">
                      <Target className="w-5 h-5 text-amber-700" />
                      Milestones & Streaks Engine
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-amber-700 rounded-full"></div>
                        <span className="text-sm text-amber-800 font-light">+18% increase in active users</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-amber-700 rounded-full"></div>
                        <span className="text-sm text-amber-800 font-light">US $30M annualized revenue impact</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-amber-700 rounded-full"></div>
                        <span className="text-sm text-amber-800 font-light">10M events processed daily</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-lg font-medium text-amber-950 flex items-center gap-3">
                      <TrendingUp className="w-5 h-5 text-amber-700" />
                      Alternate Currencies
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-amber-700 rounded-full"></div>
                        <span className="text-sm text-amber-800 font-light">+17% campaign participation</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-amber-700 rounded-full"></div>
                        <span className="text-sm text-amber-800 font-light">25% reduction in liability</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-amber-700 rounded-full"></div>
                        <span className="text-sm text-amber-800 font-light">6 months deployment</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Accenture AI */}
            <Card className="bg-amber-50/40 backdrop-blur-xl border border-amber-200 hover:border-amber-300 transition-all duration-500 group">
              <CardContent className="p-10">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-amber-950 mb-2">Accenture AI</h3>
                    <p className="text-xl text-amber-700 font-light">Data Science Practitioner</p>
                  </div>
                  <div className="text-amber-700 font-light">Jul 2021 – Jan 2023</div>
                </div>

                <div className="rounded-3xl p-8 border border-amber-200 bg-amber-50/30">
                  <h4 className="text-lg font-medium text-amber-950 mb-6">Migration Runtime Suite</h4>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center">
                      <div className="text-3xl font-light text-amber-700 mb-2">6,000+</div>
                      <div className="text-sm text-amber-700 font-light">Engineer-hours saved annually</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-light text-amber-700 mb-2">±8%</div>
                      <div className="text-sm text-amber-700 font-light">Mean Absolute Error</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-light text-amber-700 mb-2">200+</div>
                      <div className="text-sm text-amber-700 font-light">Concurrent migration runs</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Curl Analytics */}
            <Card className="bg-amber-50/40 backdrop-blur-xl border border-amber-200 hover:border-amber-300 transition-all duration-500 group">
              <CardContent className="p-10">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-amber-950 mb-2">Curl Analytics</h3>
                    <p className="text-xl text-amber-700 font-light">Data Scientist</p>
                  </div>
                  <div className="text-amber-700 font-light">Oct 2019 – Jul 2021</div>
                </div>

                <div className="rounded-3xl p-8 border border-amber-200 bg-amber-50/30">
                  <h4 className="text-lg font-medium text-amber-950 mb-6">Global Lead – Time Prediction Platform</h4>
                  <div className="grid md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-light text-amber-700 mb-2">100K+</div>
                      <div className="text-sm text-amber-700 font-light">Customers served</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-light text-amber-700 mb-2">16</div>
                      <div className="text-sm text-amber-700 font-light">ERP systems</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-light text-amber-700 mb-2">20%</div>
                      <div className="text-sm text-amber-700 font-light">Reduction in support tickets</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-light text-amber-700 mb-2">8%</div>
                      <div className="text-sm text-amber-700 font-light">Sales increase</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-amber-950 mb-6 tracking-tight">
              Skills & Expertise
            </h2>
            <p className="text-xl text-amber-800 font-light">Bridging the gap between technology and business impact</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="bg-amber-50/40 backdrop-blur-xl border border-amber-200 hover:border-amber-300 transition-all duration-500 group">
              <CardContent className="p-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-amber-100/60 rounded-2xl flex items-center justify-center group-hover:bg-amber-100/80 transition-colors duration-300">
                    <Target className="w-6 h-6 text-amber-700" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-amber-950">Product Management</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {[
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
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="bg-amber-100/40 border border-amber-200 text-amber-900 px-4 py-2 rounded-xl text-sm font-light hover:bg-amber-100/60 hover:border-amber-300 transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-xl border border-amber-200 hover:border-amber-300 transition-all duration-500 group bg-amber-50/40">
              <CardContent className="p-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-amber-100/60 rounded-2xl flex items-center justify-center group-hover:bg-amber-100/80 transition-colors duration-300">
                    <Code className="w-6 h-6 text-amber-700" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-amber-950">Technical Skills</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Python",
                    "SQL",
                    "Machine Learning",
                    "Large Language Models",
                    "OpenAI API",
                    "API Design",
                    "HLD",
                    "Agentic flows",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="bg-amber-100/40 border border-amber-200 text-amber-900 px-4 py-2 rounded-xl text-sm font-light hover:bg-amber-100/60 hover:border-amber-300 transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-24 bg-amber-50/30 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-amber-950 mb-6 tracking-tight">Education</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-amber-50/40 backdrop-blur-xl border border-amber-200 hover:border-amber-300 transition-all duration-500 group">
              <CardContent className="p-10 text-center">
                <div className="w-16 h-16 bg-amber-100/60 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-100/80 transition-colors duration-300">
                  <Database className="w-8 h-8 text-amber-700" />
                </div>
                <h3 className="text-xl font-serif font-bold text-amber-950 mb-3">PGDM, Business Analytics</h3>
                <p className="text-amber-800 mb-2 font-light">IIDT, Tirupati</p>
                <p className="text-amber-700 font-light">2018 – 2019</p>
              </CardContent>
            </Card>

            <Card className="bg-amber-50/40 backdrop-blur-xl border border-amber-200 hover:border-amber-300 transition-all duration-500 group">
              <CardContent className="p-10 text-center">
                <div className="w-16 h-16 bg-amber-100/60 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-100/80 transition-colors duration-300">
                  <Zap className="w-8 h-8 text-amber-700" />
                </div>
                <h3 className="text-xl font-serif font-bold text-amber-950 mb-3">
                  B.Tech, Electronics & Communication
                </h3>
                <p className="text-amber-800 mb-2 font-light">Andhra University, Visakhapatnam</p>
                <p className="text-amber-700 font-light">2014 – 2018</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-amber-950 mb-6 tracking-tight">
            Let's Connect
          </h2>
          <p className="text-xl text-amber-800 mb-16 font-light">
            Ready to transform AI prototypes into revenue-driving products
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <a href="mailto:silla.naresh@gmail.com" className="group">
              <Card className="bg-amber-50/40 backdrop-blur-xl border border-amber-200 hover:border-amber-300 hover:bg-amber-50/60 transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <Mail className="w-8 h-8 text-amber-700 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200" />
                  <h3 className="text-lg font-medium text-amber-950 mb-2">Email</h3>
                  <p className="text-amber-800 font-light">silla.naresh@gmail.com</p>
                </CardContent>
              </Card>
            </a>

            <a href="tel:+917093808678" className="group">
              <Card className="bg-amber-50/40 backdrop-blur-xl border border-amber-200 hover:border-amber-300 hover:bg-amber-50/60 transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <Phone className="w-8 h-8 text-amber-700 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200" />
                  <h3 className="text-lg font-medium text-amber-950 mb-2">Phone</h3>
                  <p className="text-amber-800 font-light">+91-7093808678</p>
                </CardContent>
              </Card>
            </a>

            <a href="#" className="group">
              <Card className="bg-amber-50/40 backdrop-blur-xl border border-amber-200 hover:border-amber-300 hover:bg-amber-50/60 transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <Linkedin className="w-8 h-8 text-amber-700 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200" />
                  <h3 className="text-lg font-medium text-amber-950 mb-2">LinkedIn</h3>
                  <p className="text-amber-800 font-light">Connect with me</p>
                </CardContent>
              </Card>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-amber-200 bg-amber-50/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-amber-700 font-light">© 2025 Naresh Silla. Transforming AI into business impact.</p>
        </div>
      </footer>
    </div>
  )
}
