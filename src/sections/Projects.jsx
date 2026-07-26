import { ArrowUpRight, ExternalLink } from "lucide-react";
import AnimatedBorderButton from "../components/AnimatedBorderButton";

import { Gift_Declaration_Portal, GreenCart, Nestiva, TradeNova, WeatherNow } from '../assets/assets';
import { FaGithub } from "react-icons/fa";
import { FiGithub } from "react-icons/fi";

const projects = [
  {
    title: "Nestiva – Rental Platform",
    description: "A full-stack property rental platform built with MVC architecture, enabling property listing, search, and management with secure authentication.",
    image: Nestiva,
    tags: ["Node.js", "Express", "MongoDB", "Bootstrap", "MVC", "Cloudinary"],
    link: "https://nestiva.onrender.com/",
    github: "https://github.com/rohitkuwar6485/Nestiva.git",
  },
  {
    title: "GreenCart – Grocery Delivery",
    description: "A scalable MERN-based e-commerce platform with user and seller modules, featuring product management, cart system, and secure Stripe payment integration.",
    image: GreenCart,
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Stripe"],
    link: "https://green-cart-jade.vercel.app/",
    github: "https://github.com/rohitkuwar6485/GreenCart.git",
  },
  {
    title: "TradeNova – Trading Dashboard",
    description: "A modern stock trading dashboard inspired by real-world platforms, featuring secure authentication and an intuitive interface.",
    image: TradeNova,
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    link: "https://tradenova-frontend-6i46.onrender.com/",
    github: "https://github.com/rohitkuwar6485/TradeNova.git",
  },
  {
    title: "Gift Declaration Portal",
    description: "An enterprise-grade MERN application that automates employee gift declaration workflows using role-based access control.",
    image: Gift_Declaration_Portal,
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
    link: "https://gift-declaration-frontend.onrender.com/",
    github: "https://github.com/rohitkuwar6485/Gift-Declaration-Portal.git",
  },
  {
    title: "WeatherNow – Weather App",
    description: "A responsive weather application that fetches real-time data using the OpenWeather API with a clean and intuitive UI.",
    image: WeatherNow,
    tags: ["React", "Vite", "Material UI", "API Integration"],
    link: "https://weathernow-r0nm.onrender.com/",
    github: "https://github.com/rohitkuwar6485/WeatherNow.git",
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 md:py-32 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 right-0 w-72 h-72 md:w-96 md:h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-48 h-48 md:w-64 md:h-64 bg-highlight/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-start mb-10 md:mb-16 max-w-3xl">
          <span className="text-secondary-foreground text-xs md:text-sm font-medium tracking-wider uppercase">
            Featured Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 md:mt-4 mb-4 md:mb-6 text-secondary-foreground text-left leading-tight">
            Projects built with
            <span className="font-serif italic font-normal text-white">
              {" "}modern tech stack.
            </span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base text-left leading-relaxed">
            A selection of my projects built to solve practical problems using full-stack web development.
          </p>
        </div>

        {/* Responsive Grid: 1 col on Mobile, 2 on Tablet, 3 on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in flex flex-col h-full transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] border border-white/5 hover:border-primary/20"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image Section */}
              <div className="relative overflow-hidden aspect-[16/9]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent opacity-60" />
              </div>

              {/* Content Section */}
              <div className="p-4 sm:p-6 flex flex-col flex-grow">
                <h3 className="text-lg md:text-xl font-semibold mb-2 group-hover:text-primary transition-colors text-white">
                  {project.title}
                </h3>

                {/* line-clamp-3 ensures descriptions keep height uniform without overflowing */}
                <p className="text-muted-foreground text-xs md:text-sm mb-4 flex-grow leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-6">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full border border-white/10 text-[10px] md:text-[11px] text-muted-foreground font-medium transition-all duration-300 hover:border-primary hover:text-primary hover:bg-primary/5 cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2.5 sm:gap-3 mt-auto">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2 md:py-2.5 rounded-xl bg-primary text-primary-foreground text-xs md:text-sm font-bold transition-all duration-300 hover:shadow-[0_8px_20px_-6px_rgba(32,178,166,0.6)] active:scale-95"
                  >
                    Live Demo <ArrowUpRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 md:p-2.5 rounded-xl bg-white/5 border border-white/10 text-white transition-all duration-300 hover:bg-white/10 hover:border-white/30 active:scale-95"
                    title="View Source"
                  >
                    <FaGithub className="w-4 h-4 md:w-5 md:h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 md:mt-16">
          <a href="https://github.com/rohitkuwar6485" target="_blank" rel="noreferrer" className="inline-block">
            <AnimatedBorderButton>
              View All Projects on <FiGithub className="ml-2 w-4 h-4 md:w-5 md:h-5" />
              <ArrowUpRight className="ml-1 w-3.5 h-3.5 md:w-4 md:h-4" />
            </AnimatedBorderButton>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;