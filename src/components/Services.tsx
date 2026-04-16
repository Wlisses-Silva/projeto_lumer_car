import { motion } from 'framer-motion';
import { Sparkles, Droplets, Shield, ChevronRight } from 'lucide-react';

const WA_LINK = 'https://wa.me/5582996855748';

const services = [
  {
    icon: Sparkles,
    title: 'Polimento',
    description: 'Restauração completa do brilho original da pintura, eliminando riscos superficiais e imperfeições com produtos de altíssima qualidade.',
    delay: 0.1,
  },
  {
    icon: Droplets,
    title: 'Higienização Interna',
    description: 'Limpeza profunda e detalhada de todos os componentes internos, estofados e dutos de ar, garantindo um ambiente livre de bactérias e com aroma de carro novo.',
    delay: 0.3,
  },
  {
    icon: Shield,
    title: 'Vitrificação',
    description: 'Proteção nanotecnológica definitiva. Cria uma barreira de vidro líquido que protege a pintura contra desgastes, fezes de pássaros e raios UV por anos.',
    delay: 0.5,
  }
];

export default function Services() {
  return (
    <section id="servicos" className="relative py-32 bg-surface/30 overflow-hidden">
      <div className="container mx-auto px-8 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-outfit font-bold mb-4"
          >
            Serviços <span className="text-gradient">Especiais</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            O tratamento que seu carro merece, executado por profissionais perfeccionistas.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: service.delay, ease: 'easeOut' }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass p-10 rounded-3xl group relative overflow-hidden flex flex-col"
              style={{ transformStyle: 'preserve-3d', transform: 'perspective(1000px)' }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-500 ease-out" />

              <div className="relative z-10 flex flex-col flex-1">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-light/20 to-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="text-2xl font-outfit font-semibold text-white mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300 flex-1">
                  {service.description}
                </p>

                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Agendar ${service.title} pelo WhatsApp`}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors group/cta"
                >
                  Quero esse serviço
                  <ChevronRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
