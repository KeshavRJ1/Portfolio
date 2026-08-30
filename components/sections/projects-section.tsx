"use client"

import { motion, useInView, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { ExternalLink, Github, Eye, Car, Shield, X, Info, Code2, ListChecks, Bot, Brain } from "lucide-react"

const projects = [
  {
    title: "InterviewAce AI – Career & Interview Assistant",
    description:
      "An AI-powered web application that helps students and graduates prepare for interviews and improve employability with resume ATS scoring, skill gap analysis, and real-time AI mock interviews.",
    longDescription:
      "InterviewAce AI is a full-featured intelligent career and interview assistant powered by Next.js 16, TypeScript, and Google Gemini API. It empowers job seekers by offering real-time AI mock interviews across HR, Technical, and Behavioral tracks, automated ATS resume scoring (0-100) with detailed feedback, skill gap analysis against target job requirements, structured learning paths, and an interactive progress analytics dashboard.",
    keyFeatures: [
      "AI Mock Interviews with real-time feedback across HR, Technical, and Behavioral tracks",
      "ATS Resume Analysis & Scoring (0-100) with strengths, weaknesses, and improvement insights",
      "Skill Gap Analysis comparing candidate skills directly against job requirements",
      "Personalized Career Guidance with structured learning roadmaps and course recommendations",
      "Modern full-stack architecture built with Next.js 16, React 19, PostgreSQL, and Gemini AI"
    ],
    image: "/projects/interviewace.jpg",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Gemini API", "PostgreSQL", "Drizzle ORM"],
    icon: Bot,
    color: "#38BDF8",
    links: {
      github: "https://github.com/KeshavRJ1/InterviewAce-AI---Your-Personal-AI-Interview-Coach",
    },
  },
  {
    title: "Digital Memory Twin – Enterprise RAG Platform",
    description:
      "An enterprise-grade knowledge retention and RAG AI platform designed for Smart India Hackathon (SIH) 2026 to capture expert experience and eliminate organizational knowledge loss.",
    longDescription:
      "Digital Memory Twin is an enterprise-grade AI knowledge retention platform built for SIH 2026. It preserves critical organizational tacit knowledge and eliminates single points of failure. The platform ingests multi-format documentation (PDF, DOCX, TXT), extracts semantic text, analyzes institutional knowledge risks, and provides instant, source-backed answers via a high-speed RAG engine powered by the Groq API (Llama 3.3 70B).",
    keyFeatures: [
      "AI Knowledge Assistant with RAG retrieval delivering source-backed answers and confidence scores",
      "Knowledge Risk Analysis & Single Point of Failure (SPOF) detection across departments",
      "Automated Knowledge Gap Detection with actionable capture recommendations",
      "Multi-format document ingestion (PDF, DOCX, TXT) via pdfplumber and python-docx",
      "Enterprise full-stack architecture with React 19, Vite, Python Flask, SQLAlchemy, and Groq API"
    ],
    image: "/projects/memory-twin.jpg",
    tech: ["React 19", "Python Flask", "Groq API (Llama)", "SQLAlchemy", "SQLite", "Tailwind CSS", "Recharts"],
    icon: Brain,
    color: "#EC4899",
    links: {
      github: "https://github.com/KeshavRJ1/Digital-Memory-Twin",
    },
  },
  {
    title: "Pothole Detection System",
    description:
      "Developed an AI-powered pothole detection system using YOLOv8 for real-time road damage detection. The system processes images and video streams, detects potholes with bounding boxes and confidence scores, and visualizes results using a Streamlit dashboard.",
    longDescription: "An advanced computer vision application aimed at improving road safety and infrastructure maintenance. By leveraging the state-of-the-art YOLOv8 object detection model, this system can analyze real-time video streams or static images to pinpoint road anomalies. The integration with Streamlit provides an intuitive, accessible dashboard for users to upload files and instantly see the detection results with overlaid bounding boxes and confidence metrics.",
    keyFeatures: [
      "Real-time object detection using YOLOv8 architecture",
      "Interactive web dashboard built with Streamlit",
      "Support for both image and video file processing",
      "High accuracy detection with bounding boxes and confidence scores",
      "Scalable for integration with dashcams or traffic cameras"
    ],
    image: "/projects/pothole.jpg",
    tech: ["Python", "YOLOv8", "OpenCV", "Streamlit"],
    icon: Eye,
    color: "#00D1FF",
    links: {
      github: "https://github.com/KeshavRJ1/pothole-detection-yolov8",
    },
  },
  {
    title: "Vehicle Detection System",
    description:
      "Built a computer vision-based vehicle detection system using image processing techniques. The system detects vehicles from video input and can be used for traffic monitoring and analysis.",
    longDescription: "A robust traffic analysis tool designed to identify and track vehicles across video feeds. Utilizing OpenCV and core image processing techniques, the system isolates moving vehicles from static backgrounds, allowing for continuous monitoring. This technology forms the foundation for automated traffic flow analysis, speed estimation, and smart city infrastructure planning.",
    keyFeatures: [
      "Automated vehicle detection from video streams",
      "Background subtraction and contour detection",
      "Real-time processing capabilities",
      "Foundation for speed estimation and traffic counting",
      "Lightweight implementation using OpenCV"
    ],
    image: "/projects/speed.jpg",
    tech: ["Python", "OpenCV"],
    icon: Car,
    color: "#7C3AED",
    links: {
      github: "https://github.com/KeshavRJ1/Vehicle-Detection-System",
    },
  },
  {
    title: "GSM Laser Tripwire Alarm System",
    description:
      "Designed a security system using a laser tripwire mechanism integrated with GSM technology. The system detects intrusion and sends alert messages using a GSM module.",
    longDescription: "A hardware-based security solution that combines simple yet effective laser tripwire technology with cellular communication. When the laser beam is broken, the Arduino microcontroller triggers an immediate response, not only sounding a local alarm but also utilizing a GSM module to send real-time SMS alerts to designated phone numbers, ensuring property owners are notified instantly regardless of their location.",
    keyFeatures: [
      "Instant intrusion detection via laser and LDR sensors",
      "Automated SMS alerting via integrated GSM module",
      "Local audio and visual indicators (Buzzer & LEDs)",
      "Standalone embedded system operation",
      "Cost-effective and reliable security implementation"
    ],
    image: "/projects/iot.jpg",
    tech: ["Embedded Systems", "Arduino", "GSM Module"],
    icon: Shield,
    color: "#10B981",
    links: {
      github: "https://github.com/KeshavRJ1/Gsm-Laser-Tripwire-Alarm",
    },
  },
  {
    title: "Forest Wildlife Intrusion Detection",
    description:
      "Built an AI-based Forest Wildlife Intrusion Detection and Alert System that monitors forest boundaries and detects unauthorized intrusions by humans or animals using computer vision, triggering real-time alerts.",
    longDescription: "An intelligent surveillance system designed to protect forest boundaries from unauthorized intrusion by humans and wildlife poachers. The system uses AI-powered computer vision to analyze live camera feeds, detect intrusions in real-time, and immediately trigger alerts to forest authorities. It combines object detection with a web-based dashboard for remote monitoring, making it a practical and scalable solution for wildlife conservation and forest security.",
    keyFeatures: [
      "Real-time intrusion detection using AI/computer vision",
      "Automated alert system for forest authorities",
      "Web-based monitoring dashboard (HTML/CSS/JS)",
      "Detection of both human and animal intrusions",
      "Scalable for multiple camera deployments"
    ],
    image: "/projects/iot.jpg",
    tech: ["Python", "OpenCV", "HTML", "CSS", "JavaScript"],
    icon: Shield,
    color: "#F59E0B",
    links: {
      github: "https://github.com/KeshavRJ1/Forest-Security-System",
    },
  },
]

function ProjectCard({
  project,
  index,
  isInView,
  onViewDetails,
}: {
  project: (typeof projects)[0]
  index: number
  isInView: boolean
  onViewDetails: (project: typeof projects[0]) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      className="relative group cursor-pointer h-full"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.3 + index * 0.15, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onViewDetails(project)}
      style={{
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
        transformStyle: "preserve-3d",
      }}
    >
      <div className="glass rounded-2xl overflow-hidden h-full transform-gpu flex flex-col">
        {/* Project Image Placeholder */}
        <div
          className="h-48 relative overflow-hidden shrink-0"
          style={{
            background: `linear-gradient(135deg, ${project.color}20, ${project.color}05)`,
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
            <project.icon
              size={64}
              className="opacity-30"
              style={{ color: project.color }}
            />
          </div>

          {/* Subtle overlay gradient on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <h3
            className="text-xl font-bold mb-3"
            style={{ color: project.color }}
          >
            {project.title}
          </h3>
          <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-grow">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="text-xs px-3 py-1 rounded-full"
                style={{
                  backgroundColor: `${project.color}15`,
                  color: project.color,
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(project);
            }}
            className="inline-flex items-center justify-center w-full gap-2 px-4 py-3 text-sm font-medium transition-all rounded-lg border hover:bg-white/5"
            style={{ borderColor: `${project.color}50`, color: project.color }}
          >
            <Eye className="w-4 h-4" /> View Details
          </button>
        </div>

        {/* Animated Border */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${project.color}40, transparent, ${project.color}40)`,
            padding: "1px",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
      </div>
    </motion.div>
  )
}

function ProjectModal({
  project,
  onClose,
}: {
  project: typeof projects[0]
  onClose: () => void
}) {
  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass border border-[#00D1FF]/20 rounded-2xl shadow-2xl bg-[#0B132B]/95"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors z-10"
          >
            <X className="w-6 h-6 text-gray-400 hover:text-white" />
          </button>

          {/* Modal Content */}
          <div className="p-6 md:p-8">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <div
                className="p-3 rounded-xl"
                style={{ backgroundColor: `${project.color}15`, color: project.color }}
              >
                <project.icon className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{project.title}</h2>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-300 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              {/* Project Information */}
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                  <Info className="w-5 h-5" style={{ color: project.color }} />
                  Project Information
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  {project.longDescription}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                  <ListChecks className="w-5 h-5" style={{ color: project.color }} />
                  Key Features
                </h3>
                <ul className="space-y-3">
                  {project.keyFeatures.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: project.color }}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* GitHub Button */}
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] mt-2"
                style={{
                  backgroundColor: project.color,
                  color: "#0B132B",
                  boxShadow: `0 0 20px ${project.color}40`
                }}
              >
                <Github className="w-5 h-5" />
                View GitHub Repository
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  return (
    <section id="projects" className="py-24 relative">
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
              <span className="text-[#00D1FF]">Projects</span>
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
              A showcase of my work in Generative AI, Computer Vision, and Intelligent Systems
            </motion.p>
          </div>

          {/* Projects Grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            style={{ perspective: "1500px" }}
          >
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                isInView={isInView}
                onViewDetails={setSelectedProject}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Background Decorations */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-[#00D1FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#7C3AED]/5 rounded-full blur-3xl" />
    </section>
  )
}
