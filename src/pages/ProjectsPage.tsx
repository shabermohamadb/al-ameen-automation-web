import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, X, CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ContactCtaBanner } from '../components/ContactCtaBanner';
import { Reveal } from '../components/Reveal';
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  getWhatsAppUrl,
} from '../data/siteData';

const CATEGORIES: ProjectCategory[] = ['All', 'Residential', 'Commercial', 'Industrial'];

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#F7F8FA]">
      <PageHero
        title="Our Projects"
        subtitle="Real Solutions. Real Impact."
        breadcrumbLabel="Projects"
        image="/images/industrial-shutters.jpg"
        imageAlt="Industrial rolling shutter installation portfolio"
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-xl">
              <div className="inline-flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#10213B]/75">
                <span>PORTFOLIO SHOWCASE</span>
                <span className="h-[1.5px] w-10 bg-[#D6A83C]" aria-hidden="true" />
              </div>
              <h2 className="mt-3 text-[32px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#081426] sm:text-[38px]">
                Trusted Installations Across Spaces
              </h2>
              <p className="mt-2.5 text-[15px] text-[#657184]">
                Explore completed residential, commercial, and industrial
                automation projects engineered for lasting reliability.
              </p>
            </Reveal>

            {/* Category Filter Pills matching reference board */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#10213B] text-white shadow-md'
                        : 'border border-[#10213B]/15 bg-white text-[#4B586B] hover:border-[#D6A83C] hover:text-[#10213B]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.button
                  layout
                  type="button"
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#10213B]/8 bg-white p-3 text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A83C]/50 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-[#D6A83C]"
                >
                  <div className="relative overflow-hidden rounded-[15px] bg-[#10213B]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="aspect-[4/3.3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#081426]/80 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#F0CC75] backdrop-blur-xs">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-1.5 pb-1.5 pt-4">
                    <div>
                      <h3 className="text-[15.5px] font-bold leading-snug text-[#081426] group-hover:text-[#18385E]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#657184]">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D6A83C]" />
                        <span>{project.location}</span>
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#10213B]/8 pt-3 text-[12px] font-semibold text-[#10213B]">
                      <span>{project.solution}</span>
                      <span className="text-[#D6A83C] transition-transform group-hover:translate-x-0.5">
                        View →
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#081426]/75 p-4 backdrop-blur-xs"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[26px] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#081426]/75 text-white transition-colors hover:bg-[#D6A83C] hover:text-[#081426]"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-60 w-full object-cover sm:h-72"
              />

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.12em]">
                  <span className="rounded-full bg-[#10213B] px-3 py-1 text-[#F0CC75]">
                    {selectedProject.category}
                  </span>
                  <span className="text-[#657184]">
                    {selectedProject.location} • {selectedProject.year}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 text-[24px] font-extrabold text-[#081426]"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#657184]">
                  {selectedProject.summary}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedProject.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-[13.5px] font-medium text-[#10213B]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D6A83C]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={getWhatsAppUrl(
                      `Hello Al Ameen Automation, I saw your "${selectedProject.title}" project and would like a similar solution.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#10213B] px-6 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#18385E]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#F0CC75]" />
                    <span>Enquire Similar Project</span>
                  </a>
                  <Link
                    to={`/solutions/${selectedProject.solutionSlug}`}
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#10213B]/20 px-5 py-3 text-[13.5px] font-semibold text-[#10213B] transition-colors hover:border-[#D6A83C]"
                  >
                    <span>View {selectedProject.solution}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCtaBanner />
    </div>
  );
}
