import { Braces, Cpu, Layers, Zap } from 'lucide-react';
import React from 'react'

const highlights = [
  {
    icon: Braces, // More technical than Code2
    title: "Clean Code",
    iconColor: "text-blue-500",
    description: "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Layers, // Represents the "Stack" in Full Stack
    title: "Full Stack Development",
    iconColor: "text-emerald-500",
    description: "Building complete MERN applications with secure APIs and real-world workflows.",
  },
  {
    icon: Cpu, // Perfectly represents DSA and optimization
    title: "Problem Solving (DSA)",
    iconColor: "text-purple-500",
    description: "Strong foundation in Data Structures and Algorithms using Java for optimized solutions.",
  },
  {
    icon: Zap, // Represents "Fast" learning and energy
    title: "Continuous Learning",
    iconColor: "text-amber-500",
    description: "Actively mastering Java Full Stack and evolving through hands-on projects.",
  }
];


const About = () => {

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span>
            </h2>

            {/* About Content */}
            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I am a Computer Engineering graduate specializing in full-stack web development,
                focused on building scalable and high-performance web applications.
              </p>
              <p>
                I have hands-on experience developing real-world projects such as workflow
                systems and e-commerce platforms using React, Node.js, Express, and MongoDB.
              </p>
              <p>
                I have a good understanding of Data Structures and Algorithms using Java and
                am currently enhancing my skills in Java Full Stack development.
              </p>
              <p>
                I focus on writing clean, maintainable code while building efficient backend systems
                and user-friendly interfaces.
              </p>
            </div>

            {/* Mission Statement */}
            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My mission is to build scalable and user-focused web applications that
                solve real-world problems, while continuously learning and growing as a
                full-stack developer."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section >
  )
}

export default About
