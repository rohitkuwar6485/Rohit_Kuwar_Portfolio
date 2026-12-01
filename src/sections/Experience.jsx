import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { internshipCertificate } from '../assets/assets.js';

// Dynamic duration calculator
const calculateDuration = (startDateStr, endDateStr) => {
  const parseDate = (str) => {
    if (str.toLowerCase() === 'present') return new Date();
    const [monthStr, yearStr] = str.split(' ');
    const months = {
      jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
      jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11
    };
    return new Date(parseInt(yearStr, 10), months[monthStr.toLowerCase().slice(0, 3)]);
  };

  const start = parseDate(startDateStr);
  const end = parseDate(endDateStr);

  let totalMonths = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  totalMonths = Math.max(1, totalMonths + 1);

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years > 0) {
    return months > 0 ? `${years} yr ${months} mos` : `${years} yr${years > 1 ? 's' : ''}`;
  }
  return `${months} mo${months > 1 ? 's' : ''}`;
};

const experiences = [
  {
    company: "Cosine Technologies LLP",
    currentCompany: true,
    progression: [
      {
        period: "Nov 2026 — Present",
        startDate: "Nov 2026",
        endDate: "Present",
        role: "Software Developer",
        isCurrentRole: true,
        isFullTime: true,
        description:
          "Build SharePoint portals for IT requests and compliance declarations using Infowise Ultimate Forms. Develop approval workflows, automate employee data lookup, and use JavaScript to validate form entries and control which fields users can edit at each stage.",
        technologies: ["SharePoint", "Infowise Ultimate Forms", "JavaScript", "CSS", "Workflow Automation"],
        certificateUrl: null,
      },
    ],
  },
  {
    company: "Microlink Infrastructure Management Pvt. Ltd.",
    currentCompany: true,
    progression: [
      {
        period: "Jul 2026 — Oct 2026",
        startDate: "Jul 2026",
        endDate: "Oct 2026",
        role: "Software Developer",
        isCurrentRole: false,
        isFullTime: true,
        description: "Leading full-stack web development, database management, and building custom portal workflows using modern MERN & relational databases.",
        technologies: ["MERN Stack", "React.js", "Node.js", "Express.js", "MySQL", "Git"],
        certificateUrl: null,
      },
      {
        period: "Dec 2025 — Jun 2026",
        startDate: "Dec 2025",
        endDate: "Jun 2026",
        role: "Intership Trainee- Software Developer",
        isCurrentRole: false,
        isFullTime: false,
        description: "Worked on testing and web application development. Built the Gift Declaration Portal and executed functional testing for internal portals.",
        technologies: ["JavaScript", "React", "HTML", "CSS", "Bootstrap", "QA Testing"],
        certificateTitle: "Microlink Internship Completion Certificate",
        certificateUrl: internshipCertificate,
      }
    ]
  },
  {
    company: "IBM SkillsBuild (CSRBOX Foundation)",
    currentCompany: false,
    progression: [
      {
        period: "Jul 2025 — Aug 2025",
        startDate: "Jul 2025",
        endDate: "Aug 2025",
        role: "Frontend Web Development Trainee",
        isCurrentRole: false,
        isFullTime: false,
        description: "Completed an intensive frontend program focused on responsive design, UI components, and modern JavaScript practices.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS", "React"],
        certificateTitle: "IBM Frontend Development Certificate",
        certificateUrl: null,
      }
    ]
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
  const [activeCert, setActiveCert] = useState(null);

  // Helper check if target URL is a PDF file path
  const isPdfFile = (url) => typeof url === 'string' && url.toLowerCase().endsWith('.pdf');

  return (
    <section id="experience" className="py-32 relative overflow-hidden">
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
            A timeline of my professional growth, internal career progression, and software engineering deliverables.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative max-w-6xl mx-auto"
        >
          {/* Main Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-zinc-800 md:-translate-x-1/2">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="w-full bg-gradient-to-b from-primary via-primary to-transparent shadow-[0_0_12px_rgba(32,178,166,0.6)]"
            />
          </div>

          <div className="space-y-16">
            {experiences.map((expGroup, idx) => (
              <div key={idx} className="relative grid md:grid-cols-2 gap-0 items-center">

                {/* Main Node Dot */}
                <div className="absolute left-4 md:left-1/2 top-10 -translate-y-1/2 -translate-x-1/2 z-20">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    className={`w-4 h-4 rounded-full border-4 border-[#030303] ${expGroup.currentCompany ? 'bg-primary' : 'bg-zinc-700'}`}
                  >
                    {expGroup.currentCompany && (
                      <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-40" />
                    )}
                  </motion.div>
                </div>

                {/* Box Content */}
                <motion.div
                  variants={cardVariants}
                  className={`flex w-full ${idx % 2 === 0 ? "md:justify-end md:pr-16" : "md:col-start-2 md:justify-start md:pl-16"} pl-12`}
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="group glass p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all w-full md:w-[490px]"
                  >
                    {/* Company Header */}
                    <div className="pb-4 mb-6 border-b border-white/10 flex items-center justify-between flex-wrap gap-2">
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                        {expGroup.company}
                      </h3>
                      {expGroup.progression.length > 1 && (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                          Career Growth
                        </span>
                      )}
                    </div>

                    {/* Inner Progression Timeline */}
                    <div className="space-y-8 relative pl-5 border-l border-white/10">
                      {expGroup.progression.map((roleItem, pIdx) => {
                        const durationText = calculateDuration(roleItem.startDate, roleItem.endDate);

                        return (
                          <div key={pIdx} className="relative">

                            {/* Node Highlight */}
                            <div className="absolute -left-[26px] top-1.5 flex items-center justify-center">
                              <span
                                className={`w-3.5 h-3.5 rounded-full border-2 border-[#030303] ${roleItem.isCurrentRole
                                  ? 'bg-emerald-400 shadow-[0_0_10px_#10b981]'
                                  : 'bg-emerald-600/60'
                                  }`}
                              />
                              {roleItem.isCurrentRole && (
                                <span className="absolute w-3.5 h-3.5 rounded-full bg-emerald-400 animate-ping opacity-75" />
                              )}
                            </div>

                            {/* Period & Duration */}
                            <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                              <span className={`text-xs font-bold uppercase tracking-wider ${roleItem.isCurrentRole ? 'text-primary' : 'text-zinc-400'}`}>
                                {roleItem.period}
                              </span>

                              <div className="flex items-center gap-2">
                                {roleItem.isFullTime && (
                                  <span className="px-2.5 py-0.5 text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center gap-1">
                                    <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" /> Full-Time
                                  </span>
                                )}

                                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[12px] font-mono font-bold rounded-full bg-[#16222a] text-[#20b2aa] border border-[#20b2aa]/50 shadow-md transition-all duration-300 hover:scale-105">
                                  <svg className="w-3.5 h-3.5 text-[#20b2aa] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                  </svg>
                                  {durationText}
                                </span>
                              </div>
                            </div>

                            {/* Role Title */}
                            <h4 className="text-lg font-bold text-white mt-1">
                              {roleItem.role}
                            </h4>

                            {/* Description */}
                            <p className="text-xs text-zinc-400 leading-relaxed mt-2 mb-3">
                              {roleItem.description}
                            </p>

                            {/* Tech Badges & Certificate Action Button */}
                            <div className="flex items-center justify-between flex-wrap gap-2 pt-1">
                              <div className="flex flex-wrap gap-1.5">
                                {roleItem.technologies.map((tech, tIdx) => (
                                  <span key={tIdx} className="px-2.5 py-0.5 bg-zinc-900/60 text-[10px] rounded-md text-zinc-300 border border-white/5 font-mono">
                                    {tech}
                                  </span>
                                ))}
                              </div>

                              {roleItem.certificateUrl && (
                                <button
                                  type="button"
                                  onClick={() => setActiveCert({
                                    url: roleItem.certificateUrl,
                                    title: roleItem.certificateTitle || `${roleItem.role} Certificate`
                                  })}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold rounded-lg bg-primary/10 hover:bg-primary/25 text-primary border border-primary/30 transition-all duration-200 hover:scale-105 cursor-pointer shadow-sm"
                                >
                                  <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                  </svg>
                                  Verify Certificate
                                </button>
                              )}
                            </div>

                          </div>
                        );
                      })}
                    </div>

                  </motion.div>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modern Protected View-Only Certificate Modal with High Z-Index & Mobile Support */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 md:p-8 pt-16 sm:pt-6">
            {/* Dark Glass Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Dialog Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl h-[80vh] max-h-[85vh] bg-zinc-950 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10 bg-zinc-900/80 shrink-0 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
                  <h3 className="text-xs sm:text-sm md:text-base font-semibold text-white truncate">
                    {activeCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                  <span className="text-[10px] sm:text-xs text-zinc-400 font-mono bg-zinc-800 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-white/5">
                    Protected View
                  </span>
                  <button
                    onClick={() => setActiveCert(null)}
                    aria-label="Close modal"
                    className="p-2 sm:p-1.5 rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 text-white transition-colors cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Scrollable Protected Viewer Area */}
              <div
                className="flex-1 bg-zinc-900 overflow-y-auto overflow-x-hidden p-2 sm:p-4 select-none scrollbar-thin scrollbar-thumb-zinc-700"
                onContextMenu={(e) => e.preventDefault()}
              >
                {isPdfFile(activeCert.url) ? (
                  /* Protected PDF Viewer - Smooth Scrollable PDF View */
                  <iframe
                    src={`${activeCert.url}#toolbar=0&navpanes=0&view=FitH`}
                    title="Certificate PDF Viewer"
                    className="w-full h-full min-h-[400px] rounded-lg border-0"
                  />
                ) : (
                  /* Protected Image Viewer - Vertically Scrollable Image View */
                  <div
                    className="w-full min-h-full flex items-center justify-center py-2"
                    onContextMenu={(e) => e.preventDefault()}
                  >
                    <img
                      src={activeCert.url}
                      alt={activeCert.title}
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                      className="w-full max-w-3xl h-auto object-contain rounded-lg shadow-2xl pointer-events-none select-none"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;