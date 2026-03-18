import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import Modal from './Modal'
import { siteData } from '../data/portfolioData'

const Gallery = () => {
  const [selectedItem, setSelectedItem] = useState(null)

  return (
    <section id="gallery" className="section-shell py-20 sm:py-28">
      <SectionHeading
        label="Image Portfolio"
        title="Generated stills, visual concepts, and cinematic frames."
        description="A premium gallery built for AI-generated artworks, editorial visuals, experimental compositions, and portfolio-ready concept imagery."
      />

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {siteData.gallery.map((item, index) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            onClick={() => setSelectedItem(item)}
            className="group relative mb-5 block w-full overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] text-left"
          >
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-blue-200/85">{item.category}</p>
              <h3 className="mt-2 text-lg font-medium text-white">{item.title}</h3>
            </div>
          </motion.button>
        ))}
      </div>

      <Modal isOpen={!!selectedItem} onClose={() => setSelectedItem(null)} item={selectedItem} />
    </section>
  )
}

export default Gallery
