import { motion } from 'framer-motion';
import { Home, LayoutGrid, DollarSign, MessageCircle } from 'lucide-react';

const WA_LINK = 'https://wa.me/5582996855748';

export default function MobileNav() {
  const tabs = [
    { icon: Home, label: 'Início', href: '#' },
    { icon: LayoutGrid, label: 'Serviços', href: '#servicos' },
    { icon: DollarSign, label: 'Preços', href: '#precos' },
  ];

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-[60] lg:hidden"
    >
      <div className="bg-surface/90 backdrop-blur-2xl border-t border-white/10 px-6 py-3 pb-8 flex justify-between items-center shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        {tabs.map((tab) => (
          <a
            key={tab.label}
            href={tab.href}
            className="flex flex-col items-center gap-1 text-gray-400 active:text-primary transition-colors"
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-wider font-bold">{tab.label}</span>
          </a>
        ))}

        {/* Central Floating Action Button */}
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href={WA_LINK}
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-primary text-background rounded-2xl flex items-center justify-center shadow-[0_8px_30px_rgba(234,179,8,0.4)] border-4 border-background -mt-12 group transition-all"
        >
          <MessageCircle className="w-7 h-7 fill-current transition-transform group-hover:rotate-12" />
        </motion.a>
      </div>
    </motion.div>
  );
}
