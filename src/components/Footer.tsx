import { MapPin, Phone, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer id="contato" className="bg-surface/50 border-t border-white/5 pt-32 pb-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full filter blur-[100px]" />
      
      <div className="container mx-auto px-8 lg:px-12 relative z-10 tv-container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <a href="#" className="inline-block mb-6">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                src="/image/logo.webp" 
                alt="Lumer Car Logo" 
                className="h-16 w-auto opacity-90 drop-shadow-2xl cursor-pointer" 
              />
            </a>
            <p className="text-gray-400 max-w-sm mb-8">
              Elevando o conceito de estética automotiva no Girau do Ponciano. O verdadeiro spa que o seu veículo merece.
            </p>
            
            <div className="flex gap-4">
              <motion.a 
                whileHover={{ y: -5, scale: 1.1 }}
                href="https://www.instagram.com/estetica_automotiva.lumer.car/"
                target="_blank"
                rel="noreferrer" 
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-300 hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </motion.a>
              <motion.a 
                whileHover={{ y: -5, scale: 1.1 }}
                href="https://wa.me/5582996855748"
                target="_blank"
                rel="noreferrer" 
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-300 hover:text-green-500 transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Onde Estamos</h4>
            
            <motion.a 
              href="https://maps.google.com/?q=Av.+Tiradentes,+300,+Girau+do+Ponciano+-+AL"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.02 }}
              className="group block glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-start gap-4 text-gray-400 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-white mb-1">Unidade Girau</p>
                  <p className="text-sm leading-relaxed">
                    Av. Tiradentes, nº 300<br/>
                    CEP 57360-000<br/>
                    Girau do Ponciano - AL
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-primary-light transition-colors">
                <span>Ver no Google Maps</span>
                <MapPin className="w-4 h-4" />
              </div>
            </motion.a>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Horário de Funcionamento
            </h4>
            
            <div className="glass rounded-2xl p-6 border border-white/5 space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Segunda - Sábado</span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <p className="text-[10px] uppercase text-gray-500 font-bold mb-1 tracking-wider">Manhã</p>
                    <p className="text-white font-semibold">08:00 - 12:00</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center border-l border-primary/20">
                    <p className="text-[10px] uppercase text-gray-500 font-bold mb-1 tracking-wider">Tarde</p>
                    <p className="text-white font-semibold">13:00 - 18:00</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-3 py-2 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-[11px] text-primary/80 italic font-medium">Intervalo de Almoço: 12:00 às 13:00</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-sm text-gray-400">Domingo</span>
                <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-xs font-bold uppercase tracking-widest border border-red-500/20">
                  Fechado
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col items-center justify-center gap-4 text-xs sm:text-sm text-gray-500 text-center">
          <p>© {new Date().getFullYear()} Lumer Car Estética Automotiva. Todos os direitos reservados.</p>
          <div className="flex flex-col items-center gap-2">
            <p className="flex items-center gap-1">
              Projeto desenvolvido pela 
              <a 
                href="https://www.briows.com/" 
                target="_blank" 
                rel="noreferrer"
                className="text-primary font-bold hover:text-primary-light transition-colors underline-offset-4 hover:underline"
              >
                BRIOWS
              </a>
            </p>
            <a href="/login" className="text-[10px] text-gray-600 hover:text-gray-400 transition-colors uppercase tracking-widest font-medium mt-2">
              Acesso Restrito
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
