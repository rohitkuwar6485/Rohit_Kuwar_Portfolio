import React from 'react';
import { 
  FaJs, FaReact, FaNodeJs, FaJava, FaGitAlt, FaGithub, FaDatabase, FaCode, FaServer, FaCss3Alt 
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiMongodb, SiExpress, SiPostman, SiHtml5, SiBootstrap, SiMysql 
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc'; 
import { 
  Layers, CheckCircle2, Zap, Cpu, Search, ShieldCheck, Smartphone, Settings, Globe 
} from 'lucide-react';

const skillCategories = [
  {
    title: "Programming Languages",
    icon: FaCode,
    color: "text-blue-400",
    skills: [
      { name: "Java", icon: <FaJava className="text-[#007396]" /> },
      { name: "JavaScript", icon: <FaJs className="text-[#F7DF1E]" /> }
    ]
  },
  {
    title: "Frontend Development",
    icon: Globe,
    color: "text-emerald-400",
    skills: [
      { name: "React.js", icon: <FaReact className="text-[#61DAFB]" /> },
      { name: "HTML5", icon: <SiHtml5 className="text-[#E34F26]" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-[#1572B6]" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
      { name: "Bootstrap", icon: <SiBootstrap className="text-[#7952B3]" /> }
    ]
  },
  {
    title: "Backend Development",
    icon: FaServer,
    color: "text-purple-400",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-[#339933]" /> },
      { name: "Express.js", icon: <SiExpress className="text-white" /> }
    ]
  },
  {
    title: "Full-Stack Development",
    icon: Zap,
    color: "text-yellow-400",
    skills: [
      { name: "MERN Stack", icon: <div className="flex gap-1"><SiMongodb className="text-[#47A248]"/><SiExpress className="text-white"/><FaReact className="text-[#61DAFB]"/><FaNodeJs className="text-[#339933]"/></div> }
    ]
  },
  {
    title: "Database Management",
    icon: FaDatabase,
    color: "text-amber-500",
    skills: [
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
      { name: "MySQL", icon: <SiMysql className="text-[#4479A1]" /> }
    ]
  },
  {
    title: "Core Engineering Concepts",
    icon: Cpu,
    color: "text-rose-400",
    skills: [
      { name: "Data Structures & Algorithms", icon: <Search size={14} className="text-rose-400" /> },
      { name: "Object Oriented Programming", icon: <Layers size={14} className="text-blue-400" /> },
      { name: "REST API Development", icon: <Settings size={14} className="text-purple-400" /> },
      { name: "Authentication", icon: <ShieldCheck size={14} className="text-cyan-400" /> },
      { name: "Role-Based Access Control", icon: <ShieldCheck size={14} className="text-emerald-400" /> },
      { name: "API Integration", icon: <Zap size={14} className="text-blue-400" /> }
    ]
  },
  {
    title: "Software Testing",
    icon: CheckCircle2,
    color: "text-indigo-400",
    skills: [
      { name: "User Interface Testing", icon: <Smartphone size={14} className="text-indigo-400" /> },
      { name: "Functional Testing", icon: <CheckCircle2 size={14} className="text-emerald-400" /> }
    ]
  },
  {
    title: "Development Tools",
    icon: Settings,
    color: "text-orange-400",
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-[#F05032]" /> },
      { name: "GitHub", icon: <FaGithub className="text-white" /> },
      { name: "Postman", icon: <SiPostman className="text-[#FF6C37]" /> },
      { name: "VS Code", icon: <VscVscode className="text-[#007ACC]" /> },
      { name: "Eclipse IDE", icon: <FaCode className="text-[#2C2255]" /> }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-start mb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-primary text-[10px] font-bold uppercase tracking-[0.2em] border border-primary/20 mb-4">
            <Zap size={14} className="fill-current" />
            Skills & Knowledge
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Tech <span className="font-serif italic text-primary font-normal">Stack</span>
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed text-left">
           Technologies and tools I use to develop scalable and user-friendly applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="glass group p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className={`p-2.5 rounded-xl bg-white/5 group-hover:bg-primary/10 transition-colors duration-500 ${category.color}`}>
                  <category.icon size={20} />
                </div>
                <h3 className="text-md font-bold text-white tracking-tight">
                    {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <div 
                    key={sIdx} 
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/5 group/item hover:bg-white/10 hover:border-white/10 transition-all duration-300"
                  >
                    <span className="text-lg transition-transform duration-300 group-hover/item:scale-110">
                      {skill.icon}
                    </span>
                    <span className="text-[12px] font-medium text-muted-foreground group-hover/item:text-white transition-colors whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;