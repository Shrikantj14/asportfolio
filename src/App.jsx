import React, { useState, useEffect } from 'react';
import { 
  Moon, Sun, Mail, Phone, ChevronRight, Stethoscope, Activity, 
  Heart, Award, ChevronDown, CheckCircle2, Menu, X, Linkedin, Github
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'light' : 'dark');
  };

  const sections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      {/* Navigation */}
      <nav className={`glass-nav transition-all duration-300 ${isScrolled ? 'py-3' : 'py-5'}`}>
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#0d9488] rounded-xl flex items-center justify-center text-white font-bold text-xl brand">
              AS
            </div>
            <span className="text-base sm:text-xl font-bold tracking-tight">Aananya Sharma</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="text-sm font-medium hover:text-[#0d9488] transition-colors">
                {s.label}
              </a>
            ))}
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile Nav Toggle */}
          <div className="flex md:hidden items-center gap-4">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 overflow-hidden"
            >
              <div className="container py-6 flex flex-col gap-4">
                {sections.map((s) => (
                  <a 
                    key={s.id} 
                    href={`#${s.id}`} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium py-2 border-b border-gray-50 dark:border-gray-800"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full md:w-1/3 h-64 md:h-full bg-teal-50 dark:bg-teal-900/10 -z-10 rounded-b-[50px] md:rounded-l-[100px] opacity-50" />
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left px-2"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 text-xs md:text-sm font-semibold mb-4 md:mb-6">
              Future Physiotherapist
            </span>
            <h1 className="text-3xl md:text-7xl font-bold mb-4 md:mb-6 leading-tight tracking-tight">
              Compassionate Care for <span className="text-[#0d9488]">Optimal Movement.</span>
            </h1>
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 mb-6 md:mb-8 max-w-lg mx-auto md:mx-0">
              Dedicated Physiotherapy Intern specialized in orthopedic, neurological, and cardiopulmonary rehabilitation.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a href="#contact" className="btn btn-primary">
                Get in Touch <Mail size={18} />
              </a>
              <a href="#experience" className="btn btn-outline">
                View Work
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative px-4"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border-4 md:border-8 border-white dark:border-gray-800 shadow-2xl aspect-[4/5] max-w-sm mx-auto group">
              <img 
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1000&auto=format&fit=crop" 
                alt="Aananya Sharma" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-2 md:-bottom-6 md:-left-6 w-24 h-24 md:w-32 md:h-32 bg-teal-200 dark:bg-teal-800 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
            <div className="absolute -top-4 -right-2 md:-top-6 md:-right-6 w-24 h-24 md:w-32 md:h-32 bg-blue-200 dark:bg-blue-800 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-700" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-gray-50 dark:bg-gray-800/50 py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
               <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center md:text-left">Professional Summary</h2>
               <div className="space-y-6">
                 <p className="text-gray-600 dark:text-gray-400 text-lg text-center md:text-left">
                   Bachelor of Physiotherapy (BPT) graduate from St. Andrews College of Physiotherapy. Specialized in evidence-based rehabilitation techniques to restore mobility and health.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   {[
                     { icon: <Stethoscope size={20} />, text: "Patient Assessment" },
                     { icon: <Activity size={20} />, text: "Therapeutic Planning" },
                     { icon: <Award size={20} />, text: "Clinical Excellence" },
                     { icon: <Heart size={20} />, text: "Compassionate Care" }
                   ].map((item, index) => (
                     <div key={index} className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                       <span className="text-teal-600 dark:text-teal-400">{item.icon}</span>
                       <span className="font-medium text-sm">{item.text}</span>
                     </div>
                   ))}
                 </div>
               </div>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-12 md:pt-0">
              <div className="space-y-4">
                <div className="bg-teal-600 h-48 rounded-3xl flex flex-col justify-end p-6 text-white relative overflow-hidden group">
                   <h3 className="text-2xl font-bold z-10">BPT</h3>
                   <p className="text-teal-100 text-sm z-10">St. Andrews College</p>
                   <Activity className="absolute -top-4 -right-4 w-24 h-24 text-teal-400 opacity-20 group-hover:rotate-12 transition-transform" />
                </div>
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 h-32 rounded-3xl flex items-center justify-center p-6 text-center">
                  <p className="font-semibold text-gray-500">Quick Learner</p>
                </div>
              </div>
              <div className="space-y-4 pt-8 md:pt-12">
                <div className="border border-teal-600/30 h-32 rounded-3xl flex items-center justify-center p-6 text-center">
                   <p className="font-semibold text-teal-600">Detail Oriented</p>
                </div>
                <div className="bg-dark h-48 rounded-3xl flex flex-col justify-end p-6 text-white relative overflow-hidden group">
                   <h3 className="text-2xl font-bold z-10">Intern</h3>
                   <p className="opacity-70 text-sm z-10">Physiotherapy</p>
                   <Stethoscope className="absolute -top-4 -right-4 w-24 h-24 text-white opacity-10 group-hover:rotate-12 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24">
        <div className="container">
          <div className="text-center mb-16 px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Clinical Experience</h2>
            <div className="w-16 h-1 bg-teal-600 mx-auto rounded-full" />
          </div>

          <div className="grid gap-6">
            {[
              {
                title: 'Orthopedic Rehabilitation',
                desc: 'Assisted in management of fracture cases, post-operative rehabilitation, and joint conditions. Applied exercises to improve mobility.',
                tags: ['Fracture MGMT', 'Post-Op', 'Mobility']
              },
              {
                title: 'Neurological Rehabilitation',
                desc: 'Assisted in stroke rehabilitation including balance training and gait re-education. Supported functional recovery techniques.',
                tags: ['Stroke Rehab', 'Balance', 'Gait']
              },
              {
                title: 'Cardiopulmonary Rehabilitation',
                desc: 'Performed chest physiotherapy techniques and breathing exercises. Monitored patient vitals during therapy sessions.',
                tags: ['Respiratory', 'Chest Physio', 'Vitals']
              }
            ].map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="experience-card bg-white dark:bg-gray-800/80 p-6 md:p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col md:flex-row gap-6 md:gap-12"
              >
                <div className="md:w-1/3">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-xl flex items-center justify-center text-teal-600 font-bold text-lg">
                      0{index + 1}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold leading-tight">{exp.title}</h3>
                  </div>
                  <div className="badge-list">
                    {exp.tags.map(tag => (
                      <span key={tag} className="badge">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="md:w-2/3 md:pl-8 border-t md:border-t-0 md:border-l border-gray-100 dark:border-gray-700 pt-6 md:pt-0">
                  <p className="text-gray-600 dark:text-gray-400 mb-6 font-medium">
                    {exp.desc}
                  </p>
                  <div className="flex items-center gap-2 text-teal-600 text-sm font-bold cursor-pointer hover:gap-3 transition-all">
                    CASE DETAILS <ChevronRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-[#0f172a] text-white py-20 px-4">
        <div className="container">
          <div className="text-center md:text-left mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Expertise & <span className="text-teal-400">Skills</span></h2>
            <p className="text-gray-400 max-w-2xl">
              Combining clinical reasoning with hands-on techniques for evidence-based therapy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Patient Assessment', items: ['MMT', 'ROM', 'Functional Eval'] },
              { title: 'Rehabilitation', items: ['Exercise Therapy', 'Planning', 'Post-Op'] },
              { title: 'Manual Therapy', items: ['Basic Techniques', 'Soft Tissue', 'Joint Play'] },
              { title: 'Soft Skills', items: ['Communication', 'Counselling', 'Empathy'] },
              { title: 'Clinical Logic', items: ['Reasoning', 'Planning', 'Evidence Based'] },
              { title: 'Academic Focus', items: ['Frozen Shoulder', 'ACL Injury', 'Case Studies'] }
            ].map((skill, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -8 }}
                className="p-8 bg-gray-800/40 rounded-3xl border border-gray-700 hover:border-teal-500/50 transition-all group"
              >
                <h3 className="text-lg font-bold mb-6 flex items-center justify-between">
                  {skill.title}
                  <CheckCircle2 size={18} className="text-teal-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <ul className="space-y-3">
                  {skill.items.map(item => (
                    <li key={item} className="flex items-center gap-3 text-sm text-gray-400">
                      <div className="w-1 h-1 bg-teal-400 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16">
        <div className="container">
          <div className="bg-gradient-to-br from-teal-600 to-[#0f766e] rounded-[40px] md:rounded-[60px] p-10 md:p-20 text-white text-center shadow-2xl relative overflow-hidden">
            <h2 className="text-3xl md:text-6xl font-bold mb-6">Ready to connect?</h2>
            <p className="text-teal-100 mb-10 max-w-lg mx-auto">
              Open to physiotherapy opportunities and collaborations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="mailto:aananya0707@gmail.com" className="w-full sm:w-auto bg-white text-teal-700 px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-3">
                <Mail size={20} /> Email Me
              </a>
              <a href="tel:+919623271913" className="w-full sm:w-auto bg-teal-800/40 backdrop-blur-sm px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 border border-white/20">
                <Phone size={20} /> Call Me
              </a>
            </div>
          </div>
          
          <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-8 text-gray-500 px-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-sm brand">AS</div>
              <span className="font-bold text-gray-900 dark:text-white">Aananya Sharma</span>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-teal-600 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-teal-600 transition-colors"><Github size={20} /></a>
            </div>
            <p className="text-xs">© 2026 Aananya Sharma</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
