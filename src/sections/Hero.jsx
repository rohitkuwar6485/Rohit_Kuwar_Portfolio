import React from 'react'
import { HeroBack, RohitLogo, RohitResume } from '../assets/assets'
import Button from '../components/Button'
import { ArrowRight, ChevronDown, Eye } from 'lucide-react'
import AnimatedBorderButton from '../components/AnimatedBorderButton'
import { FaGithub, FaLinkedin, FaJs, FaReact, FaNodeJs, FaJava, FaGitAlt } from 'react-icons/fa'
import { SiTailwindcss, SiMongodb, SiExpress, SiRedux, SiPostman, SiVercel, SiMysql, SiHtml5, SiCss, SiBootstrap, SiRender } from 'react-icons/si';

const Hero = () => {
  const [currentSkill, setCurrentSkill] = React.useState(0);
  const skills = ["Software Engineer", "MERN Stack Developer", "Java Full Stack Developer"];

  const techStack = [
    // frontend
    { name: "HTML5", icon: <SiHtml5 className="text-[#E34F26]" /> },
    { name: "CSS3", icon: <SiCss className="text-[#1572B6]" /> },
    { name: "Bootstrap", icon: <SiBootstrap className="text-[#7952B3]" /> },
    { name: "React.js", icon: <FaReact className="text-[#61DAFB]" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
    { name: "Redux", icon: <SiRedux className="text-[#764ABC]" /> },


    // backend
    { name: "Node.js", icon: <FaNodeJs className="text-[#339933]" /> },
    { name: "Express.js", icon: <SiExpress className="text-white" /> },

    // databases
    { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
    { name: "MySQL", icon: <SiMysql className="text-[#4479A1]" /> },

    // languages 
    { name: "JavaScript", icon: <FaJs className="text-[#F7DF1E]" /> },
    { name: "Java", icon: <FaJava className="text-[#007396]" /> },

    // tools
    { name: "Git", icon: <FaGitAlt className="text-[#F05032]" /> },
    { name: "GitHub", icon: <FaGithub className="text-white" /> },
    { name: "Postman", icon: <SiPostman className="text-[#FF6C37]" /> },
    { name: "Vercel", icon: <SiVercel className="text-white" /> },
    { name: "Render", icon: <SiRender className="text-[#46E3B7]" /> },

  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % skills.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [skills.length]);

  return (
    <section className=' mt-8 relative min-h-screen lg:h-screen flex flex-col justify-center overflow-y-auto lg:overflow-hidden  py-20 lg:py-0'>

      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img src={HeroBack} alt="Hero Background" className="w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-[#0f1418]" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className='container mx-auto px-6 relative z-10'>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-4 items-center">

          {/* Left Column */}
          <div className="space-y-4 lg:space-y-3 text-center lg:text-left mt-10 lg:mt-0">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Software Developer • MERN & Java Full Stack
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-white animate-fade-in animation-delay-100">
                Building <span className="text-primary glow-text">modern web</span>
                <br />
                <span className="font-serif italic font-light">applications with clean code.</span>
              </h1>
              <p className="text-[12px] md:text-sm text-muted-foreground max-w-sm mx-auto lg:mx-0 leading-relaxed animate-fade-in animation-delay-200">
                Hi, I'm <span className="text-white font-medium">Rohit Kuwar</span> — building responsive and scalable web applications using MERN stack and Java.
              </p>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-3 pt-1 animate-fade-in animation-delay-300">
              {/* Contact Button */}
              <a
                href="#contact"
                alt="Contact">
                <Button size="lg">Contact Me <ArrowRight className="w-5 h-5" /></Button>
              </a>

              {/* Resume Button */}
              <a
                href={RohitResume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <AnimatedBorderButton className="flex items-center gap-2 h-9 px-4 text-xs">
                  <Eye className="w-4 h-4" /> View Resume
                </AnimatedBorderButton>
              </a>
            </div>

            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Follow me: </span>
              {[
                { icon: FaGithub, href: "https://github.com/rohitkuwar6485" },
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/rohitkuwar8564" },
              ].map((social, idx) => (
                <a key={idx} href={social.href} className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300">
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="relative flex justify-center lg:justify-end py-6 animate-fade-in animation-delay-300">
            <div className="relative w-[210px] md:w-[250px] aspect-[4/5] glass p-1.5 rounded-2xl glow-border">
              <img src={RohitLogo} alt="Rohit Kuwar" className="w-full h-full object-cover rounded-xl" />

              <div className="absolute -bottom-6 -right-4 sm:-right-8 z-30 glass-strong rounded-xl px-5 py-4 shadow-xl animate-float min-w-[260px] border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <span className="animate-ping absolute h-3 w-3 rounded-full bg-green-400 opacity-30"></span>
                    <span className="relative block h-2.5 w-2.5 bg-green-500 rounded-full"></span>
                  </div>
                  <div className="flex flex-col overflow-visible">
                    <span className="text-[9px] font-bold text-primary uppercase tracking-widest leading-none">Seeking SDE Roles</span>
                    <div className="h-6 relative overflow-visible mt-1">
                      <span key={currentSkill} className="absolute left-0 text-[13px] font-bold text-white animate-skill-slide whitespace-nowrap">
                        {skills[currentSkill]}
                      </span>
                    </div>
                    <span className="text-[9px] text-white/70 mt-1">● Immediate Joiner</span>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -left-4 z-30 glass-strong rounded-lg px-3 py-2 animate-float animation-delay-500 border border-white/10">
                <div className="text-lg font-bold text-primary leading-none">2026</div>
                <div className="text-[8px] text-white font-bold uppercase tracking-tight">B.E. Computer Eng.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack Marquee Section */}
        <div className="mt-6 animate-fade-in animation-delay-600">
          <p className="font-bold text-sm hover:text-primary text-muted-foreground mb-2 text-center tracking-[0.2em] uppercase opacity-70">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden group/marquee py-2">
            <div className="flex animate-marquee whitespace-nowrap gap-6 items-center">
              {[...techStack, ...techStack].map((tech, idx) => (
                <div
                  key={idx}
                  className="group flex items-center gap-3 px-5 py-2.5 glass rounded-xl border border-white/5 
                             transition-all duration-300 hover:bg-white/10 hover:border-primary/50 
                             hover:-translate-y-1 cursor-default"
                >
                  <span className="text-2xl transition-transform duration-300 group-hover:scale-110">
                    {tech.icon}
                  </span>
                  <span className="text-[11px] font-bold text-muted-foreground transition-colors duration-300 group-hover:text-white uppercase tracking-wider">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Centered Scroll Indicator */}
      <div className=" absolute bottom-8 left-0 right-0 flex justify-center animate-fade-in animation-delay-800">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-300 group pointer-events-auto"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-60 group-hover:opacity-100">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
}

export default Hero;