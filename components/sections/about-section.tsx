"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Brain, Code2, Lightbulb, Rocket } from "lucide-react"

const highlights = [
  {
    icon: Brain,
    title: "AI/ML Enthusiast",
    description: "Exploring machine learning and computer vision technologies",
  },
  {
    icon: Code2,
    title: "Problem Solver",
    description: "Building solutions that address real-world challenges",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learner",
    description: "Always expanding knowledge in emerging technologies",
  },
  {
    icon: Rocket,
    title: "Tech Passionate",
    description: "Driven by curiosity and innovation in software development",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <span className="text-white">About </span>
              <span className="text-[#00D1FF]">Me</span>
            </motion.h2>
            <motion.div
              className="w-20 h-1 bg-gradient-to-r from-[#00D1FF] to-[#7C3AED] mx-auto rounded-full"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4 }}
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                I&apos;m a{" "}
                <span className="text-[#00D1FF]">
                  Computer Engineering (AI/ML)
                </span>{" "}
                student with a passion for building intelligent systems that
                solve real-world problems. My journey in tech started with
                curiosity about how things work, and it has evolved into a
                deep-rooted commitment to creating impactful solutions.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                With a strong foundation in both{" "}
                <span className="text-[#7C3AED]">frontend and backend</span>{" "}
                development, I enjoy bridging the gap between complex AI
                algorithms and user-friendly applications. I believe in writing
                clean, efficient code and continuously learning new
                technologies.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                When I&apos;m not coding, you&apos;ll find me exploring the
                latest in AI research, contributing to open-source projects, or
                brainstorming ideas for the next innovative project.
              </p>

            </motion.div>

            {/* Highlight Cards */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="glass rounded-xl p-6 hover:glow-cyan transition-all duration-300 group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <item.icon className="w-10 h-10 text-[#00D1FF] mb-4 group-hover:text-[#7C3AED] transition-colors" />
                  <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#7C3AED]/5 rounded-full blur-3xl -translate-y-1/2" />
    </section>
  )
}
