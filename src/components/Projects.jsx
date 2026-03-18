import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import GlowCard from './GlowCard'
import { siteData } from '../data/portfolioData'

const Projects = () => {
  return (
    <section id="projects" className="section-shell py-20 sm:py-28">
      <SectionHeading
        label="Portfolio Systems"
        title="Structured bodies of work, not random outputs."
        description="This section positions the artist as a serious AI visual creator with categories, intent, and polished presentation language."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {siteData.projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
          >
            <GlowCard className="h-full">
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-slate-200">
                  {project.type}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{project.description}</p>
                <div className="mt-5 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] uppercase tracking-[0.2em] text-blue-200/90">
                  {project.tool}
                </div>
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Projects
