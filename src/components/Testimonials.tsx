import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Carlos Mendonça',
    role: 'Cliente há 2 anos',
    text: 'Meu carro saiu da Lumer Car parecendo zero quilômetro. O polimento que fizeram removeu todos os riscos que eu achava que eram permanentes. Serviço impecável!',
    rating: 5,
    delay: 0.1,
  },
  {
    name: 'Ana Paula Souza',
    role: 'Cliente Fiel',
    text: 'A higienização interna foi surpreendente. Minha família tem alergia e desde que comecei a fazer o tratamento na Lumer Car, nunca mais tivemos problema dentro do carro. Recomendo demais!',
    rating: 5,
    delay: 0.25,
  },
  {
    name: 'Marcos Andrade',
    role: 'Primeira visita',
    text: 'Fiz a vitrificação e fiquei impressionado com o resultado. A pintura ficou com um brilho absurdo e a água escorrega que é uma beleza. Atendimento nota 10!',
    rating: 5,
    delay: 0.4,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-32 relative bg-surface/20 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-8 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-outfit font-bold mb-4"
          >
            O que nossos <span className="text-gradient">Clientes</span> dizem
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            A satisfação de cada cliente é o nosso maior reconhecimento.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: t.delay }}
              className="glass p-8 rounded-3xl flex flex-col gap-6 group hover:border-primary/30 transition-colors duration-300"
            >
              {/* Aspas decorativas */}
              <div className="text-5xl leading-none text-primary/30 font-serif select-none">"</div>

              <p className="text-gray-300 leading-relaxed flex-1 -mt-4">
                {t.text}
              </p>

              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{t.role}</p>
                </div>
                <Stars count={t.rating} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Badge Google avaliações */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-14 flex items-center justify-center gap-3"
        >
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-primary text-primary" />
            ))}
          </div>
          <p className="text-gray-400 text-sm">
            <span className="text-white font-bold">5.0</span> · Avaliação dos clientes
          </p>
        </motion.div>
      </div>
    </section>
  );
}
