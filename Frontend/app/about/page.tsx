"use client"

import { ParticleBackground } from "@/components/particle-background"
import { Github, Linkedin, Globe } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function AboutPage() {
  const [hoveredMember, setHoveredMember] = useState<number | null>(null)

  const team = [
    {
      id: 1,
      name: "Jayesh",
      role: "Team Lead & Full Stack Developer",
      bio: "Leads our development team and builds the core infrastructure that makes InfinityAI possible, working across both frontend and backend technologies.",
      image: "👨‍💻",
      links: {
        linkedin: "https://linkedin.com/in/jayesh-rl",
        github: "https://github.com/Aspect022",
        website: "https://jayeshrl.vercel.app",
      },
    },
    {
      id: 2,
      name: "Rajath",
      role: "AI/ML Agentic Orchestration",
      bio: "Specializes in AI and machine learning systems, designing the intelligent agent workflows that power our multi-agent collaboration system.",
      image: "🤖",
      links: null,
    },
  ]

  return (
    <main className="min-h-screen pt-40 pb-20 px-4">
      <ParticleBackground />
      <div className="relative z-10 max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-white mb-4 text-center">About InfinityAI</h1>

        {/* About Us Section */}
        <div className="mb-20 max-w-3xl mx-auto">
          <p className="text-text-secondary text-lg leading-relaxed text-center">
            InfinityAI turns one sentence into a small working web app. Five AI agents each do one job, and the browser uses the result before the tester signs it off.
          </p>
        </div>

        {/* Team Section */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member) => (
              <div
                key={member.id}
                className="relative group"
                onMouseEnter={() => setHoveredMember(member.id)}
                onMouseLeave={() => setHoveredMember(null)}
              >
                {/* Card */}
                <div
                  className="p-6 rounded-2xl border border-cyan-500/30 bg-black/50 transition-all duration-300 cursor-pointer"
                  style={{
                    transform: hoveredMember === member.id ? "translateY(-5px)" : "translateY(0)",
                    boxShadow:
                      hoveredMember === member.id
                        ? "0 0 30px rgba(0, 212, 255, 0.3)"
                        : "0 0 15px rgba(0, 212, 255, 0.1)",
                  }}
                >
                  {/* Image */}
                  <div className="text-6xl mb-4 text-center">{member.image}</div>

                  {/* Info */}
                  <div>
                    <h3 className="text-xl font-bold text-white">{member.name}</h3>
                    <p className="text-cyan-400 text-sm mb-2">{member.role}</p>
                    <p className="text-text-secondary text-sm">{member.bio}</p>
                  </div>

                  {member.links && (
                    <div className="mt-5 flex justify-center gap-4">
                      {([["LinkedIn", member.links.linkedin, Linkedin], ["GitHub", member.links.github, Github], ["Website", member.links.website, Globe]] as const).map(
                        ([label, href, Icon]) => (
                          <Link
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors"
                            aria-label={`${member.name} on ${label}`}
                          >
                            <Icon className="w-5 h-5" />
                          </Link>
                        ),
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
