import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { testimonials } from '../../data/testimonials'

import 'swiper/css'
import 'swiper/css/pagination'

export function Testimonials() {
  return (
    <section id="depoimentos" className="section-padding bg-cream">
      <div className="section-container">
        <SectionTitle
          subtitle="Depoimentos"
          title="O que nossos clientes dizem"
          description="A satisfação de quem confiou seu evento ao Ateliê da Doçura é o nosso maior presente."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            className="pb-16"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="bg-white p-8 rounded-sm h-full border border-charcoal-100/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-charcoal-600 leading-relaxed mb-8 font-body text-sm italic">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 mt-auto">
                    <img
                      src={testimonial.photo}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-display text-charcoal-900 text-sm">{testimonial.name}</p>
                      <p className="text-charcoal-400 text-xs uppercase tracking-wider">{testimonial.event}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
