"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { Hero3D } from "@/components/hero-3d"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Background */}
      <Hero3D />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.p
            className="text-[#00D1FF] text-lg md:text-xl font-medium mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <span className="text-white">Keshav </span>
            <span className="text-[#00D1FF] text-glow-cyan">Joshi</span>
          </motion.h1>

          <motion.h2
            className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <span className="text-[#7C3AED]">Data Scientist</span>
            <span className="text-gray-500 mx-3">&</span>
            <span className="text-[#00D1FF]">AI/ML Developer</span>
          </motion.h2>

          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 text-pretty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Turning data into decisions and models into impact. Passionate about
            machine learning, computer vision, and building intelligent systems
            that solve real-world problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <motion.a
              href="#projects"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#00D1FF] text-[#0B132B] font-semibold text-lg transition-all hover:shadow-[0_0_30px_rgba(0,209,255,0.5)] hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Projects
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-4 mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
          >
            <a
              href="https://github.com/KeshavRJ1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#00D1FF] text-[#00D1FF] font-medium text-base transition-all hover:bg-[#00D1FF]/10 hover:shadow-[0_0_20px_rgba(0,209,255,0.3)]"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/keshav-joshi-132580368"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#7C3AED] text-[#7C3AED] font-medium text-base transition-all hover:bg-[#7C3AED]/10 hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]"
            >
              LinkedIn
            </a>
            <a
              href="/Keshav_Joshi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-400 text-gray-300 font-medium text-base transition-all hover:bg-gray-400/10 hover:shadow-[0_0_20px_rgba(156,163,175,0.3)]"
            >
              My Resume
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute right-8 bottom-8 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-gray-500 text-sm tracking-widest rotate-90 origin-center mb-16">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="text-[#00D1FF]" size={24} />
        </motion.div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-[#7C3AED]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#00D1FF]/10 rounded-full blur-3xl" />
    </section>
  )
}
