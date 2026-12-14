import { motion } from 'framer-motion';
import { ExternalLink, Github, Play, Code, Users, Shield, Zap } from 'lucide-react';

function Projects() {
  const proyectos = [
    {
      titulo: "RUMI Educational Platform",
      descripcion: "An educational technology project with interactive learning resources and numerical and symbolic computation, developed with React and Python.",
      tecnologias: ["React", "Python", "FastAPI", "NumPy", "SymPy"],
      imagen: "/projects/rumi.png",
      link: "https://github.com/RumiSoftware2/RUMI-educational-platform",
      demo: "https://rumieducation.vercel.app/",
      status: "ready",
      features: [
        "Interactive learning resources",
        "Numerical and symbolic computation",
        "React frontend and Python API"
        
        
      ]
    },
    {
      titulo: "AI Mathematics Tutor",
      descripcion: "An AI-powered mathematics tutor with a FastAPI backend for document uploads, validation, text extraction, and context-aware queries. The frontend is hosted on Vercel and the backend on Render, where it may take a moment to wake after inactivity.",
      tecnologias: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Alembic", "JWT", "Pytest"],
      imagen: "/projects/zeusIA.png",
      link: "https://github.com/RumiSoftware2/tutorIA",
      demo: "https://tutor-ia-sand.vercel.app/",
      status: "ready",
      features: [
        "PDF, DOCX, and PPTX upload and validation",
        "Text extraction and chunking for contextual queries",
        "JWT authentication, database migrations, and automated tests"
      ]
    },
    {
      titulo: "N-Mal Number Systems Tools",
      descripcion: "A set of interactive tools developed for Numerical Systems tutoring at the National Pedagogical University. It supports base conversions and continued fractions, with step-by-step mathematical rendering.",
      tecnologias: ["React", "Python", "FastAPI", "NumPy", "SymPy", "KaTeX"],
      imagen: "/projects/nmal2.png",
      link: "https://github.com/RumiSoftware2/nmal_fraccion",
      demo: "https://nmal-fraccion.vercel.app/",
      status: "ready",
      features: [
        "Nine tools for number systems and base conversions",
        "Continued fraction calculations and simulations",
        "Interactive mathematical explanations"
      ]
    },
    {
      titulo: "Mini Projects Gallery",
      descripcion: "An interactive collection of small software projects, highlighting their goals, technologies, and implementation details.",
      tecnologias: ["React", "GitHub Actions", "Node.js", "Python", "JavaScript", "Mathematics"],
      imagen: "/projects/logoproyectos.png",
      
      link: "https://github.com/RumiSoftware2/galeria-miniproyectos",
      demo: "https://galeria-miniproyectos.vercel.app/",
      status: "ready",
      features: [
        "Integrated React frontend",
        "Python microservice",
        "GitHub Actions for CI/CD",
        "Linear algebra lab"
      ]
    }
    
    
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="proyectos" className="py-12 bg-gray-50/60 dark:bg-gray-900/70 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50/30 via-transparent to-purple-50/30 dark:from-blue-900/20 dark:via-transparent dark:to-purple-900/20"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl dark:bg-blue-600/10"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl dark:bg-purple-600/10"></div>
      
      <div className="relative container mx-auto px-4 max-w-7xl">
        <motion.div
          className="text-center mb-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium mb-6"
            variants={itemVariants}
          >
            <Code className="w-4 h-4" />
            Selected Work
          </motion.div>
          
          <motion.h2 
            className="text-3xl lg:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4"
            variants={itemVariants}
          >
            Projects
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Highlights
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-base text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Academic and personal projects where I’m developing practical data analysis skills alongside Python applications, APIs, and interactive mathematics tools.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 xl:grid-cols-4 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {proyectos.map((proyecto) => (
            <motion.div
              key={proyecto.titulo}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 dark:border-gray-700"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              {/* Project Image */}
              <div className={`relative overflow-hidden ${proyecto.imagenContain ? 'h-40 py-4 px-3 flex items-center justify-center bg-gradient-to-b from-slate-100 to-slate-200/80 dark:from-slate-800 dark:to-slate-900/90' : 'h-36'}`}>
                {!proyecto.imagenContain && (
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 dark:from-blue-600/10 dark:to-purple-600/10" />
                )}
                {proyecto.imagenContain ? (
                  <div className="relative w-full h-full flex items-center justify-center rounded-xl bg-white/80 dark:bg-slate-800/80 shadow-inner border border-slate-200/80 dark:border-slate-600/50 overflow-hidden">
                    <img
                      src={proyecto.imagen}
                      alt={proyecto.titulo}
                      className="max-w-full max-h-full w-auto h-auto object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <img
                    src={proyecto.imagen}
                    alt={proyecto.titulo}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                )}

                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                  {proyecto.status === 'ready' ? (
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm font-medium flex items-center gap-1 shadow-sm">
                      <Play className="w-3 h-3" />
                      Live
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded-full text-sm font-medium flex items-center gap-1 shadow-sm">
                      <Code className="w-3 h-3" />
                      In Development
                    </span>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {proyecto.titulo}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-3 leading-relaxed text-sm line-clamp-3">
                  {proyecto.descripcion}
                </p>

                {/* Technologies */}
                <div className="mb-3">
                  <h4 className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                    <Zap className="w-3 h-3" />
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {proyecto.tecnologias.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features - Compact */}
                <div className="mb-3">
                  <h4 className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                    <Shield className="w-3 h-3" />
                    Highlights
                  </h4>
                  <ul className="space-y-1">
                    {proyecto.features.slice(0, 2).map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                        <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <a
                    href={proyecto.link}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-3 h-3" />
                    Source Code
                  </a>
                  {proyecto.status === 'ready' && (
                    <a
                      href={proyecto.demo}
                      className="flex items-center justify-center gap-2 px-3 py-2 border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-lg font-medium hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-white transition-all duration-300 text-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Demo
                    </a>
                  )}
                  {proyecto.status === 'building' && proyecto.demo && (
                    <a
                      href={proyecto.demo}
                      className="flex items-center justify-center gap-2 px-3 py-2 border-2 border-yellow-600 dark:border-yellow-400 text-yellow-600 dark:text-yellow-400 rounded-lg font-medium hover:bg-yellow-600 hover:text-white dark:hover:bg-yellow-400 dark:hover:text-white transition-all duration-300 text-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-10"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Interested in one of these projects or open to collaborating on something new?
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <Users className="w-5 h-5" />
            Let's talk about your project
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;

