import { motion } from 'framer-motion';
import MagnetButton from './MagnetButton';
import { Github, Linkedin, Mail } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.25 } },
};
const item = {
  hidden: { y: 60, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 45, damping: 10 } },
};

const socials = [
  { Icon: Github,   href: 'https://adityapurigithub.com',   label: 'GitHub'   },
  { Icon: Linkedin, href: 'https://www.linkedin.com/in/aditya-p-a92771202',  label: 'LinkedIn' },
  { Icon: Mail,     href: 'mailto:adityapuri85@gmail.com', label: 'Email' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 overflow-hidden">
      {/* Orbs */}
      <div className="blob-glow bg-primary-600/50 w-[45vw] h-[45vw] top-[-5vw] left-[-10vw]" />
      <div className="blob-glow bg-accent/35 w-[35vw] h-[35vw] bottom-[-5vw] right-[-5vw]" style={{ animationDelay: '2s' }} />
      <div className="blob-glow bg-indigo-500/20 w-[25vw] h-[25vw] top-1/2 left-1/2" style={{ animationDelay: '5s' }} />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
        {/* Left — text */}
        <motion.div variants={container} initial="hidden" animate="visible" className="flex flex-col gap-7">
          {/* Badge */}
          <motion.div variants={item} className="inline-block">
            <span className="px-4 py-1.5 rounded-full text-sm font-semibold tracking-widest uppercase glass border border-primary-500/30 text-primary-300">
              MERN Stack Developer
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={item} className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.08]">
            Hello, I'm <br />
            <span className="text-gradient">Aditya Puri</span>
          </motion.h1>

          {/* Sub */}
          <motion.p variants={item} className="text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed">
            A Frontend Developer with 3 years of experience building scalable,
            high‑performance applications. I specialize in React, TypeScript, and
            delivering accessible, user‑centric solutions.
          </motion.p>

          {/* Actions */}
          <motion.div variants={item} className="flex flex-wrap items-center gap-5 mt-2">
            <MagnetButton href="#projects" className="!rounded-full">View Projects</MagnetButton>

            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 glass rounded-full text-gray-400 hover:text-white hover:border-primary-500/40 hover:shadow-[0_0_16px_rgba(139,92,246,0.3)] transition-all duration-300"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right — avatar card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, type: 'spring', damping: 14 }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Floating card */}
          <motion.div
            animate={{ y: [-18, 18, -18] }}
            transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
            className="relative w-72 h-[420px] md:w-80 md:h-[460px] rounded-[2.5rem] overflow-hidden glass-panel glow-ring"
          >
            {/* Inner gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-transparent to-accent/20" />
            {/* Top shine */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="w-24 h-24 rounded-full glass border border-white/15 flex items-center justify-center text-5xl mb-5 shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                👨‍💻
              </div>
              <p className="text-xl font-bold text-white mb-1">Aditya Puri</p>
              <p className="text-sm text-primary-300 tracking-wide">Frontend Developer</p>

              <div className="mt-8 w-full space-y-2">
                {['React', 'TypeScript', 'Node.js'].map((s) => (
                  <div key={s} className="flex items-center justify-between px-4 py-2 rounded-xl glass border border-white/[0.07]">
                    <span className="text-xs text-gray-400">{s}</span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded-full ${i < 4 ? 'bg-primary-500' : 'bg-white/10'}`} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative blurs */}
            <div className="absolute -top-8 -right-8 w-28 h-28 bg-primary-500 rounded-full filter blur-[50px] opacity-30" />
            <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-accent rounded-full filter blur-[50px] opacity-30" />
          </motion.div>

          {/* Halo ring behind card */}
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-primary-500/10 to-accent/10 blur-[40px] -z-10 scale-110" />
        </motion.div>
      </div>
    </section>
  );
}
