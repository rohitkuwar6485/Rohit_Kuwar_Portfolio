import { GraduationCap, MapPin, Award, BookOpen, Calendar, CheckCircle2 } from "lucide-react";
import { GEC, GTU } from "../assets/assets";

const Education = () => {
  return (
    <section id="education" className="py-32 relative overflow-hidden">
      {/* Decorative Animated Glow - Using your theme colors */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] animate-pulse pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Heading with Fade-In */}
        <div className="flex flex-col mb-12 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-[2px] w-10 bg-primary shadow-[0_0_10px_#20b2a6]"></div>
            <span className="text-primary font-bold tracking-[0.3em] text-xs uppercase glow-text">
              Academic Journey
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Education<span className="text-primary">.</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Main Card with Glass Effect & Fade-In */}
          <div className="glass-strong rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative border border-white/5 animate-fade-in animation-delay-200">
            
            <div className="grid lg:grid-cols-12 gap-10">
              
              {/* LEFT COLUMN: Degree & Timeline */}
              <div className="lg:col-span-7 space-y-8">
                <div className="relative">
                  {/* Highlighting the Timeline - Completed Status */}
                  <div className="flex items-center gap-3 flex-wrap mb-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(32,178,166,0.2)]">
                      <Calendar size={14} className="animate-pulse" />
                      <span className="text-xs font-black tracking-widest uppercase">
                        2022 — 2026
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold tracking-wider uppercase">
                      <CheckCircle2 size={13} className="text-emerald-400" />
                      Completed
                    </div>
                  </div>

                  <h3 className="text-3xl md:text-5xl font-black text-white leading-[1.1] mb-6">
                    Bachelor of Engineering in <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#26c4b8] to-blue-400 glow-text">
                      Computer Engineering
                    </span>
                  </h3>
                </div>

                {/* Institutions Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="group flex items-center gap-4 bg-white/[0.03] p-4 rounded-2xl border border-white/5 hover:border-primary/40 transition-all duration-500 hover:bg-white/[0.06] animate-fade-in animation-delay-300">
                    <div className="w-14 h-14 shrink-0 bg-white p-2 rounded-xl shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <img src={GEC} alt="GEC" className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm group-hover:text-primary transition-colors">G.E.C. Daman</h4>
                      <p className="text-gray-500 text-[10px] uppercase font-bold tracking-tighter">Govt. Engineering College, Daman</p>
                    </div>
                  </div>

                  <div className="group flex items-center gap-4 bg-white/[0.03] p-4 rounded-2xl border border-white/5 hover:border-primary/40 transition-all duration-500 hover:bg-white/[0.06] animate-fade-in animation-delay-400">
                    <div className="w-14 h-14 shrink-0 bg-white p-2 rounded-xl shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <img src={GTU} alt="GTU" className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm group-hover:text-primary transition-colors">GTU Ahmedabad</h4>
                      <p className="text-gray-500 text-[10px] uppercase font-bold tracking-tighter">Gujarat Technological University</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Stats & Description */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                
                <div className="space-y-4">
                  {/* CGPA & CPI Dual Card - Floating Animation */}
                  <div className="bg-white/[0.03] p-6 rounded-3xl border border-white/5 animate-float shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-10 -mt-10 blur-2xl" />
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-[0_0_20px_rgba(32,178,166,0.1)] shrink-0">
                        <Award size={28} />
                      </div>
                      <div className="flex items-center gap-6 w-full">
                        <div>
                          <p className="text-xs text-gray-500 font-black uppercase tracking-[0.2em] mb-1">CGPA</p>
                          <p className="text-2xl font-black text-white tracking-tight">7.66 <span className="text-xs text-gray-500 font-medium">/ 10</span></p>
                        </div>
                        <div className="h-8 w-[1px] bg-white/10" />
                        <div>
                          <p className="text-xs text-gray-500 font-black uppercase tracking-[0.2em] mb-1">CPI</p>
                          <p className="text-2xl font-black text-white tracking-tight">7.62 <span className="text-xs text-gray-500 font-medium">/ 10</span></p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Location Card */}
                  <div className="bg-white/[0.03] p-5 rounded-3xl border border-white/5 flex items-center gap-4 animate-fade-in animation-delay-500">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Campus Location</p>
                      <p className="text-lg font-bold text-white">Daman, India</p>
                    </div>
                  </div>
                </div>

                {/* Focus Box with Skill Slide Animation Influence */}
                <div className="bg-primary/5 p-6 rounded-[2rem] border border-primary/20 relative group hover:bg-primary/10 transition-all duration-500 animate-fade-in animation-delay-600">
                  <BookOpen className="text-primary absolute top-4 right-4 animate-pulse" size={20} />
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    Focused on <span className="text-white font-bold">DSA, DBMS, and Algorithms.</span> I actively apply my knowledge to build scalable <span className="text-white italic underline decoration-primary decoration-2 underline-offset-4">MERN Stack</span> applications.
                  </p>
                </div>
              </div>

            </div>

            {/* Background Decoration */}
            <GraduationCap className="absolute -bottom-12 -left-12 w-64 h-64 text-white/[0.02] -rotate-12 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;