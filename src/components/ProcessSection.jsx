import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { siteData } from '../data/portfolioData'

const ProcessSection = () => {
  return (
    <section id="process" className="section-shell py-20 sm:py-28">
      <SectionHeading
        label="Process"
        title="A focused workflow from prompt strategy to cinematic output."
        description="Short, clear, and professional — enough to show thinking, without overexplaining the craft."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {siteData.workflow.map((step, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6"
          >
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-white">
              0{index + 1}
            </div>
            <h3 className="text-lg font-semibold text-white">{step}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Replace this supporting line with your real process detail, style notes, or production logic.
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default ProcessSection
