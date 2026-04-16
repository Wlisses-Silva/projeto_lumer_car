import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 2.0]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);
  const blur = useTransform(scrollYProgress, [0.5, 1], ["blur(0px)", "blur(8px)"]);

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center bg-black"
    >
      {/* Cinematic Background - Ken Burns & Parallax */}
      <motion.div
        style={{ y, opacity, scale, filter: blur }}
        className="absolute inset-0 w-full h-full z-0 gpu-fast"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 opacity-60" />
        
        <img
          src="/image/lumercar_image2.jpeg" 
          alt="Serviço de detalhamento Lumer Car - Profundidade"
          className="w-full h-full object-cover object-center scale-102"
          loading="eager"
          decoding="async"
        />
      </motion.div>

      {/* Floating Elements / Ambient Light */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-20 tv-container">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          

          {/* Headline com Tipografia Fluida */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <h1 className="fluid-h1 font-black font-outfit text-white leading-[1.1] tracking-tight">
              Seu carro merece <br />
              <span className="text-gradient">esse cuidado.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="fluid-p text-white/90 max-w-2xl mx-auto font-medium leading-relaxed mb-12 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          >
            A agilidade de um lava jato com a precisão de um SPA automotivo. 
            Resultados que você sente no brilho e no conforto do seu veículo.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col items-center justify-center w-full"
          >
            {/* CTA Principal - Centralizado e Animado */}
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 20px 50px rgba(234,179,8,0.3)" }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/5582996855748"
              target="_blank"
              rel="noreferrer"
              className="group relative px-10 py-5 bg-primary text-background font-bold rounded-2xl overflow-hidden transition-all flex items-center gap-2"
            >
              <span className="relative z-10 flex items-center gap-2 uppercase tracking-wider text-sm">
                Agendar minha lavagem
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 opacity-20" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
