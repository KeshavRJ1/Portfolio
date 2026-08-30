"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase, Calendar, MapPin } from "lucide-react"

const experiences = [
  {
    title: "Generative AI & Agentic Systems Engineering Intern",
    company: "Lenovo LEAP × AICTE × BharatCares",
    location: "India (Virtual)",
    period: "6-Week Internship",
    description:
      "Successfully completed the intensive 6-week AICTE internship under the Lenovo LEAP NextGen Scholar Program (a CSR initiative by Lenovo India, implemented by BharatCares). Explored cutting-edge Generative AI and Agentic Systems, engineered autonomous agent workflows, mastered prompt engineering techniques, and developed real-world AI applications under expert mentorship.",
    skills: [
      "Generative AI",
      "Agentic AI Systems",
      "Prompt Engineering",
      "LLM Workflows",
      "Real-World AI Applications",
      "Problem Solving",
    ],
    color: "#00D1FF",
  },
  {
    title: "Data Science & Analytics Intern",
    company: "Proxenix",
    location: "India",
    period: "Internship",
    description:
      "Worked on data preprocessing, exploratory data analysis (EDA), and machine learning models. Implemented sentiment analysis using TF-IDF and Logistic Regression. Deployed ML models using Flask.",
    skills: [
      "Data Preprocessing",
      "EDA",
      "ML Models",
      "Sentiment Analysis",
      "TF-IDF",
      "Logistic Regression",
      "Flask",
    ],
    color: "#7C3AED",
  },
  {
    title: "Web Development Trainee",
    company: "Sumago Infotech",
    location: "India",
    period: "Training Program",
    description:
      "Developed proficiency in web development technologies including HTML, CSS, JavaScript, PHP, and MySQL. Built responsive web applications and gained hands-on experience with frontend and backend development.",
    skills: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    color: "#EC4899",
  },
]

function TimelineItem({
  experience,
  index,
  isInView,
  isLast,
}: {
  experience: (typeof experiences)[0]
  index: number
  isInView: boolean
  isLast: boolean
}) {
  return (
    <motion.div
      className="relative flex gap-8 pb-12"
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.3 + index * 0.2, duration: 0.5 }}
    >
      {/* Timeline Line */}
      <div className="hidden md:flex flex-col items-center">
        <motion.div
          className="w-4 h-4 rounded-full relative z-10"
          style={{ backgroundColor: experience.color }}
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: 0.4 + index * 0.2 }}
        >
          <motion.div
            className="absolute inset-0 rounded-full animate-ping"
            style={{ backgroundColor: experience.color, opacity: 0.3 }}
          />
        </motion.div>
        {!isLast && (
          <motion.div
            className="w-0.5 flex-1 mt-2"
            style={{ backgroundColor: `${experience.color}40` }}
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
          />
        )}
      </div>

      {/* Content Card */}
      <motion.div
        className="flex-1 glass rounded-2xl p-6 hover:glow-cyan transition-all duration-300 group"
        whileHover={{ scale: 1.02, y: -5 }}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h3
              className="text-xl font-bold mb-1"
              style={{ color: experience.color }}
            >
              {experience.title}
            </h3>
            <div className="flex items-center gap-2 text-gray-300">
              <Briefcase className="w-4 h-4" />
              <span>{experience.company}</span>
            </div>
          </div>
          <div className="flex flex-col items-end text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{experience.period}</span>
            </div>
            <div className="flex items-center gap-1 mt-1">
              <MapPin className="w-4 h-4" />
              <span>{experience.location}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-400 mb-4 leading-relaxed">
          {experience.description}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {experience.skills.map((skill) => (
            <span
              key={skill}
              className="text-xs px-3 py-1 rounded-full transition-colors"
              style={{
                backgroundColor: `${experience.color}15`,
                color: experience.color,
              }}
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Decorative Corner Gradient */}
        <div
          className="absolute top-0 right-0 w-32 h-32 rounded-tr-2xl opacity-10 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${experience.color}30, transparent)`,
          }}
        />
      </motion.div>
    </motion.div>
  )
}

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24 relative">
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
              <span className="text-white">Work </span>
              <span className="text-[#00D1FF]">Experience</span>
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
              My professional journey and learning experiences
            </motion.p>
          </div>

          {/* Timeline */}
          <div className="max-w-3xl mx-auto">
            {experiences.map((experience, index) => (
              <TimelineItem
                key={experience.title}
                experience={experience}
                index={index}
                isInView={isInView}
                isLast={index === experiences.length - 1}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background Decorations */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#00D1FF]/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-[#7C3AED]/5 rounded-full blur-3xl" />
    </section>
  )
}
