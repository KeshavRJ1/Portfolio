"use client"

import { motion } from "framer-motion"


export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 border-t border-[#00D1FF]/10">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {/* Logo */}
          <div className="text-lg font-bold">
            <span className="text-[#00D1FF]">K</span>
            <span className="text-white">eshav</span>
            <span className="text-[#7C3AED]">.</span>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>&copy; {currentYear} Keshav Joshi. Made with passion and code.</span>
          </div>

          {/* Quick Links */}
          <div className="flex items-center gap-6 text-sm">
            <a
              href="#home"
              className="text-gray-400 hover:text-[#00D1FF] transition-colors"
            >
              Home
            </a>
            <a
              href="#projects"
              className="text-gray-400 hover:text-[#00D1FF] transition-colors"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-gray-400 hover:text-[#00D1FF] transition-colors"
            >
              Contact
            </a>
            <a
              href="/Keshav_Joshi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-400 text-gray-300 font-medium text-sm transition-all hover:bg-gray-400/10 hover:shadow-[0_0_15px_rgba(156,163,175,0.3)]"
            >
              My CV
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
