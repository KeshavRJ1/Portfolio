"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  Code,
  Database,
  Brain,
  GitBranch,
  BarChart3,
  Users,
  FileCode,
  Server,
  Cpu,
  Eye,
  Terminal,
  Table,
} from "lucide-react"

const skillCategories = [
  {
    title: "Frontend",
    color: "#00D1FF",
    skills: [
      { name: "HTML", icon: FileCode },
      { name: "CSS", icon: Code },
      { name: "JavaScript", icon: Terminal },
      { name: "React", icon: Code },
      { name: "Next.js", icon: Server },
    ],
  },
  {
    title: "Backend",
    color: "#7C3AED",
    skills: [
      { name: "PHP", icon: Server },
      { name: "MySQL", icon: Database },
      { name: "Node.js", icon: Server },
    ],
  },
  {
    title: "Programming",
    color: "#10B981",
    skills: [
      { name: "Python", icon: Code },
      { name: "Java", icon: Cpu },
      { name: "C++", icon: Terminal },
      { name: "Arduino (C)", icon: Cpu },
    ],
  },
  {
    title: "AI/ML & Generative AI",
    color: "#F59E0B",
    skills: [
      { name: "Generative AI & LLMs", icon: Brain },
      { name: "Agentic AI Systems", icon: Cpu },
      { name: "Prompt Engineering", icon: Terminal },
      { name: "Machine Learning & DL", icon: Brain },
      { name: "YOLOv8 & OpenCV", icon: Eye },
      { name: "Streamlit", icon: BarChart3 },
      { name: "NumPy & Pandas", icon: Table },
    ],
  },
  {
    title: "IoT & Embedded",
    color: "#EF4444",
    skills: [
      { name: "Arduino", icon: Cpu },
      { name: "GSM Module", icon: Server },
      { name: "Raspberry Pi", icon: Cpu },
      { name: "Sensor Integration", icon: Eye },
    ],
  },
  {
    title: "Tools & Other",
    color: "#8B5CF6",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GitBranch },
      { name: "VS Code", icon: Terminal },
      { name: "Data Analytics", icon: BarChart3 },
      { name: "Excel", icon: Table },
      { name: "Teamwork", icon: Users },
    ],
  },
]

function SkillCard({
  category,
  index,
  isInView,
}: {
  category: (typeof skillCategories)[0]
  index: number
  isInView: boolean
}) {
  return (
    <motion.div
      className="glass rounded-2xl p-6 relative overflow-hidden group"
      initial={{ opacity: 0, y: 50, rotateX: -10 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
      whileHover={{
        scale: 1.02,
        rotateY: 5,
        rotateX: 5,
        z: 50,
      }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Glow Effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at center, ${category.color}15, transparent 70%)`,
        }}
      />

      {/* Category Header */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: category.color }}
        />
        <h3 className="text-white font-semibold text-lg">{category.title}</h3>
      </div>

      {/* Skills */}
      <div className="space-y-3">
        {category.skills.map((skill, skillIndex) => (
          <motion.div
            key={skill.name}
            className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 + index * 0.1 + skillIndex * 0.05 }}
          >
            <skill.icon
              className="w-5 h-5 flex-shrink-0"
              style={{ color: category.color }}
            />
            <span className="text-sm">{skill.name}</span>
          </motion.div>
        ))}
      </div>

      {/* Decorative Corner */}
      <div
        className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full opacity-10"
        style={{ backgroundColor: category.color }}
      />
    </motion.div>
  )
}

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div ref={ref}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <span className="text-white">My </span>
              <span className="text-[#00D1FF]">Skills</span>
            </motion.h2>
            <motion.div
              className="w-20 h-1 bg-gradient-to-r from-[#00D1FF] to-[#7C3AED] mx-auto rounded-full"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4 }}
            />
            <motion.p
              className="text-gray-400 mt-4 max-w-xl mx-auto"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              Technologies and tools I work with to bring ideas to life
            </motion.p>
          </div>

          {/* Skills Grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            style={{ perspective: "1000px" }}
          >
            {skillCategories.map((category, index) => (
              <SkillCard
                key={category.title}
                category={category}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background Decorations */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-[#00D1FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-[#7C3AED]/5 rounded-full blur-3xl" />
    </section>
  )
}
