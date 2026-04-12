import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    period: "Dec 2025 — Present",
    role: "Intership Trainee- Software Developer",
    company: "Microlink Infrastructure Management Pvt. Ltd.",
    description: "Software Developer Intern working on testing and MERN stack development. Built a Gift Declaration Portal and performed UI/functional testing of web apps.",
    technologies: ["MERN Stack", "React", "Node.js", "Express", "MongoDB", "Testing"],
    current: true,
  },
  {
    period: "July 2025 — August 2025",
    role: "Frontend Web Development Trainee",
    company: "IBM SkillsBuild (CSRBOX Foundation)",
    description: "Completed a frontend development program, building projects and learning responsive design and modern web practices.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS", "React"],
    current: false,
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  },
};

const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden ">
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.08, 0.05] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -translate-y-1/2" 
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Experience that <span className="font-serif italic font-normal text-white">speaks volumes.</span>
          </h2>
          <p className="text-muted-foreground">
            A timeline of my professional growth, from curious beginner to
            senior engineer leading teams and building products at scale.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative max-w-6xl mx-auto"
        >
          {/* Main Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-zinc-800 md:-translate-x-1/2">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="w-full bg-gradient-to-b from-primary via-primary to-transparent"
            />
          </div>

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative grid md:grid-cols-2 gap-0 items-center">
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    className={`w-4 h-4 rounded-full border-4 border-[#030303] ${exp.current ? 'bg-primary' : 'bg-zinc-700'}`}
                  >
                    {exp.current && <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-40" />}
                  </motion.div>
                </div>

                {/* Content Side - Forced Equal Width */}
                <motion.div 
                  variants={cardVariants}
                  className={`flex w-full ${idx % 2 === 0 ? "md:justify-end md:pr-16" : "md:col-start-2 md:justify-start md:pl-16"} pl-12`}
                >
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="group glass p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all w-full md:w-[480px]"
                  >
                    <span className="text-primary text-xs font-bold uppercase">{exp.period}</span>
                    <h3 className="text-2xl font-bold mt-2 text-white group-hover:text-primary transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-zinc-400 font-medium mb-4">{exp.company}</p>
                    <p className="text-sm text-zinc-500 leading-relaxed">{exp.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mt-6">
                      {exp.technologies.map((tech, tIdx) => (
                        <span key={tIdx} className="px-3 py-1 bg-zinc-900/50 text-[10px] rounded-lg text-zinc-400 border border-white/5">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;