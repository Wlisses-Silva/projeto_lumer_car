import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const WA_LINK = 'https://wa.me/5582996855748';

const packages = [
  {
    name: 'Lavagem Básica',
    desc: 'O cuidado essencial para o dia a dia.',
    pricing: { small: '50', large: '80' },
    features: ['Lavagem externa detalhada', 'Aspiração interna', 'Pretinho nos pneus', 'Limpeza dos vidros'],
    popular: false,
    delay: 0.1
  },
  {
    name: 'Lavagem Golden',
    desc: 'Limpeza aprofundada com proteção premium.',
    pricing: { small: '70', large: '150' },
    features: ['Tudo da Lavagem Básica', 'Cera líquida protetora', 'Limpeza detalhada de painel', 'Hidratação de plásticos'],
    popular: true,
    delay: 0.3
  },
  {
    name: 'Serviços Premium',
    desc: 'Estética avançada sob medida.',
    pricing: { small: 'Sob consulta', large: 'Sob consulta' },
    features: ['Polimento técnico', 'Vitrificação de pintura', 'Higienização de bancos (couro/tecido)', 'Oxi-Sanitização'],
    popular: false,
    delay: 0.5
  }
];

export default function Pricing() {
  return (
    <section id="precos" className="py-32 relative bg-background">
      <div className="container mx-auto px-8 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-outfit font-bold mb-4 text-white"
          >
            Tipos de <span className="text-gradient">Lavagens</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Escolha o pacote ideal para as necessidades do seu veículo, do cuidado rápido ao detalhamento extremo.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: pkg.delay }}
              className={`glass rounded-3xl p-8 relative flex flex-col ${pkg.popular ? 'border-primary/50 shadow-[0_0_40px_rgba(234,179,8,0.15)] md:-translate-y-4' : 'border-white/5'}`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-primary text-background font-bold px-4 py-1 rounded-full text-sm tracking-wide uppercase">
                    Mais Escolhido
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-outfit font-semibold text-white mb-2">{pkg.name}</h3>
              <p className="text-gray-400 text-sm mb-8">{pkg.desc}</p>

              <div className="mb-8 space-y-4">
                <div className="flex justify-between items-baseline border-b border-white/10 pb-4">
                  <span className="text-gray-300">Carro Pequeno</span>
                  <span className="text-2xl font-bold text-white">
                    {pkg.pricing.small !== 'Sob consulta' ? <><span className="text-sm font-normal text-gray-500 mr-1">R$</span>{pkg.pricing.small}</> : <span className="text-lg text-primary">{pkg.pricing.small}</span>}
                  </span>
                </div>
                <div className="flex justify-between items-baseline border-b border-white/10 pb-4">
                  <span className="text-gray-300">Carro Grande</span>
                  <span className="text-2xl font-bold text-white">
                    {pkg.pricing.large !== 'Sob consulta' ? <><span className="text-sm font-normal text-gray-500 mr-1">R$</span>{pkg.pricing.large}</> : <span className="text-lg text-primary">{pkg.pricing.large}</span>}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-gray-400 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                aria-label={`Agendar ${pkg.name} pelo WhatsApp`}
                className={`block w-full py-3 rounded-xl font-semibold text-center transition-all duration-300 ${pkg.popular ? 'bg-primary text-background hover:bg-primary-light hover:shadow-[0_0_20px_rgba(234,179,8,0.4)]' : 'bg-white/5 text-white hover:bg-white/10'}`}
              >
                Agendar Agora
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
