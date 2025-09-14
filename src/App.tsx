import React, { useState, useEffect } from 'react';
import { ChevronDown, User, Briefcase, Star, Mail, Phone, MapPin, Microscope, Stethoscope, Monitor, Settings, Users, Award, ArrowRight, Play, CheckCircle } from 'lucide-react';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [isOverBlueSection, setIsOverBlueSection] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Detectar si estamos sobre una sección azul o blanca
      const heroSection = document.getElementById('inicio');
      
      if (heroSection) {
        const heroHeight = heroSection.offsetHeight;
        const currentScrollY = window.scrollY;
        
        // Si estamos en el hero section (fondo azul), usar texto blanco
        // Si estamos en otras secciones (fondo blanco), usar texto negro
        setIsOverBlueSection(currentScrollY < heroHeight - 100);
      }
    };
    
    // Configurar Intersection Observer para detectar sección activa
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };
    
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };
    
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observar todas las secciones
    const sections = ['inicio', 'perfil', 'servicios', 'contacto'];
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Llamar una vez al cargar
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const services = [
    {
      icon: Settings,
      title: "Instalación y Validación",
      description: "Instalación profesional y validación completa de equipos médicos de diagnóstico por imágenes, asegurando el cumplimiento de estándares técnicos y normativos.",
      features: ["Calibración de precisión", "Validación técnica", "Certificación normativa"]
    },
    {
      icon: Stethoscope,
      title: "Soporte Técnico",
      description: "Soporte técnico especializado y solución eficiente de problemas relacionados con la imagenología médica, minimizando tiempos de inactividad.",
      features: ["Diagnóstico rápido", "Solución inmediata", "Mantenimiento preventivo"]
    },
    {
      icon: Users,
      title: "Formación y Asistencia",
      description: "Programas de formación integral para radiólogos, técnicos y personal clínico en el uso, mantenimiento y optimización de sistemas de bioimágenes.",
      features: ["Capacitación personalizada", "Protocolos de seguridad", "Mejores prácticas"]
    },
    {
      icon: Award,
      title: "Control de Calidad",
      description: "Implementación de protocolos rigurosos de control de calidad de imágenes y procesos, garantizando resultados precisos y de alta fiabilidad diagnóstica.",
      features: ["Pruebas de calidad", "Optimización continua", "Resultados certificados"]
    },
    {
      icon: Monitor,
      title: "Optimización de Flujos",
      description: "Colaboración con equipos multidisciplinarios para mejorar los flujos de trabajo, reducir tiempos de espera y optimizar el aprovechamiento de recursos disponibles.",
      features: ["Análisis de procesos", "Mejora de eficiencia", "Reducción de tiempos"]
    },
    {
      icon: Microscope,
      title: "Tecnología de Vanguardia",
      description: "Mantenimiento actualizado en las últimas tendencias tecnológicas, normativas y mejores prácticas en el campo de las bioimágenes médicas.",
      features: ["Innovación constante", "Actualización tecnológica", "Tendencias globales"]
    }
  ];

  const values = [
    {
      icon: Award,
      title: "Precisión y Detalle",
      description: "Atención meticulosa a cada detalle técnico para garantizar la máxima precisión en los procesos de diagnóstico por imágenes."
    },
    {
      icon: Stethoscope,
      title: "Ética Profesional",
      description: "Profesionalismo y ética en el cuidado del paciente y el uso responsable de tecnologías con radiación."
    },
    {
      icon: Users,
      title: "Comunicación Efectiva",
      description: "Comunicación clara y capacidad de enseñanza para facilitar el aprendizaje y uso de equipos médicos."
    },
    {
      icon: Monitor,
      title: "Actualización Continua",
      description: "Compromiso constante con el aprendizaje de nuevas tecnologías, tendencias, normativas y mejores prácticas."
    },
    {
      icon: Settings,
      title: "Trabajo Colaborativo",
      description: "Capacidad para trabajar en equipo y adaptarse a distintos entornos clínicos con flexibilidad y profesionalismo."
    },
    {
      icon: Microscope,
      title: "Innovación Técnica",
      description: "Orientación hacia la innovación y la implementación de soluciones técnicas avanzadas en diagnóstico médico."
    }
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Floating Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/20">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className={isOverBlueSection ? "text-white" : "text-gray-900"}>
                <h1 className="text-lg font-bold">Lenin Moronta</h1>
                <p className={`text-xs ${isOverBlueSection ? "text-blue-200" : "text-gray-700"}`}>Aplicacionista en Bioimágenes</p>
              </div>
            </div>
            
            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-2">
              {['inicio', 'perfil', 'servicios', 'contacto'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`px-8 py-3 rounded-full text-xs font-medium transition-all duration-300 hover:bg-white/20 ${
                    isOverBlueSection 
                      ? `hover:text-white ${activeSection === section ? 'bg-white/20 text-white shadow-lg' : 'text-blue-100 hover:text-white'}`
                      : `hover:text-gray-900 ${activeSection === section ? 'bg-white/20 text-gray-900 shadow-lg' : 'text-gray-800 hover:text-gray-900'}`
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
            </div>
            
            {/* Contact Button */}
            <div className="hidden md:block">
              <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-full text-xs font-medium hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                Contactar
              </button>
            </div>
            
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button className={`${isOverBlueSection ? "text-white" : "text-gray-900"} p-3 rounded-lg hover:bg-white/10 transition-colors duration-300`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <div className="md:hidden bg-white/10 backdrop-blur-xl border-t border-white/20">
          <div className="px-8 py-6 space-y-3">
          {['inicio', 'perfil', 'servicios', 'contacto'].map((section) => (
            <a
              key={section}
              href={`#${section}`}
              className={`block px-6 py-3 rounded-lg text-xs font-medium transition-all duration-300 ${
                isOverBlueSection
                  ? `${activeSection === section ? 'bg-white/20 text-white' : 'text-blue-100 hover:bg-white/10 hover:text-white'}`
                  : `${activeSection === section ? 'bg-white/20 text-gray-900' : 'text-gray-800 hover:bg-white/10 hover:text-gray-900'}`
              }`}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </a>
          ))}
            <button className="w-full mt-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-lg text-xs font-medium">
              Contactar
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
          <div className="absolute inset-0 bg-black/20"></div>
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage: 'url(https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)',
              transform: `translateY(${scrollY * 0.5}px)`
            }}
          ></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl animate-pulse"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-8 text-center">
          <div className="mt-16 animate-fade-in-up">
            <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-full px-8 py-3 mb-8 border border-white/20">
              <Microscope className="w-4 h-4 text-blue-300" />
              <span className="text-blue-100 text-xs font-medium">Especialista en Bioimágenes Médicas</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-8 text-white animate-fade-in-up animation-delay-200">
            <span className="bg-gradient-to-r from-white via-blue-100 to-blue-200 bg-clip-text text-transparent">
              Lenin Moronta
            </span>
          </h1>

          <p className="text-lg md:text-xl mb-6 text-blue-100 animate-fade-in-up animation-delay-400">
            Aplicacionista en Bioimágenes Médicas
          </p>

          <div className="inline-flex items-center space-x-3 mb-10 animate-fade-in-up animation-delay-600">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <p className="text-sm text-blue-200 font-medium">BP Medical S.A.</p>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          </div>

          <p className="text-sm max-w-4xl mx-auto mb-16 leading-relaxed text-gray-200 animate-fade-in-up animation-delay-800">
            Especialista dedicado a la implementación, optimización y capacitación de equipos de diagnóstico por imágenes, 
            combinando conocimientos técnicos con una fuerte vocación de servicio para asegurar procesos de imagenología 
            con precisión, seguridad y calidad.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up animation-delay-1000">
            <button className="group bg-white text-blue-900 px-10 py-4 rounded-full text-sm font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center space-x-3">
              <span>Conoce mi perfil</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button className="group border-2 border-white/30 text-white px-10 py-4 rounded-full text-sm font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm flex items-center justify-center space-x-3">
              <Play className="w-4 h-4" />
              <span>Ver servicios</span>
            </button>
          </div>
        </div>
      </section>

      {/* Perfil Profesional */}
      <section id="perfil" className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-8 relative">
          <div className="text-center mb-24">
            <div className="inline-flex items-center space-x-4 mb-8">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Perfil Profesional
              </h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Imagen de perfil */}
            <div className="order-2 lg:order-1 flex justify-center">
              <div className="relative">
                <img 
                  src="/images/profile/lenin.png"
                  alt="Lenin Moronta - Aplicacionista en Bioimágenes"
                  className="w-[36rem] h-[36rem] object-cover rounded-3xl shadow-2xl"
                />
              </div>
            </div>

            {/* Información del perfil */}
            <div className="order-1 lg:order-2 space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Lenin Moronta</h3>
                <p className="text-blue-600 font-semibold text-lg mb-6">Aplicacionista en Bioimágenes Médicas</p>
                <p className="text-gray-600 leading-relaxed text-sm mb-8">
                  Especialista dedicado a la implementación, optimización y capacitación de equipos de diagnóstico por imágenes, 
                  combinando conocimientos técnicos con una fuerte vocación de servicio para asegurar procesos de imagenología 
                  con precisión, seguridad y calidad.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Empresa</h4>
                    <p className="text-gray-600 text-sm">BP Medical S.A.</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Settings className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Especialidad</h4>
                    <p className="text-gray-600 text-sm">Equipos de Diagnóstico por Imágenes</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Enfoque</h4>
                    <p className="text-gray-600 text-sm">Capacitación y Mejora Continua</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm mb-2">Compromiso Profesional</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Garantizo la excelencia técnica y la calidad en cada proyecto, aplicando las mejores prácticas 
                      y manteniéndome actualizado con las últimas tecnologías en bioimágenes médicas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-36 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-24">
            <div className="inline-flex items-center space-x-4 mb-8">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Servicios Especializados
              </h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-10"></div>
            <p className="text-sm text-gray-600 max-w-3xl mx-auto">
              Servicios de excelencia para garantizar el óptimo funcionamiento de equipos de bioimágenes médicas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <div key={index} className="group bg-gradient-to-br from-white to-gray-50 p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-600/10 to-indigo-600/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
                
                <div className="relative">
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-800 mb-6 group-hover:text-blue-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-8 text-sm">
                    {service.description}
                  </p>
                  
                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <button className="text-blue-600 text-sm font-semibold flex items-center space-x-2 group-hover:space-x-3 transition-all duration-300">
                      <span>Más información</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Posts */}
      <section className="pb-36 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-24">
            <div className="inline-flex items-center space-x-4 mb-8">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Últimos Posts de Instagram
              </h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full mb-10"></div>
            <p className="text-sm text-gray-600 max-w-3xl mx-auto">
              Sígueme en Instagram para ver las últimas actualizaciones sobre mi trabajo en bioimágenes médicas
            </p>
          </div>

          {/* Carrusel de Instagram */}
          <div className="relative">
            <div id="instagram-carousel" className="flex transition-transform duration-500 ease-in-out overflow-hidden">
              {/* Post 1 */}
              <div className="flex-none w-80">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center">
                    <svg className="w-16 h-16 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
                      <div>
                        <h4 className="font-semibold text-gray-800 text-sm">@leninmoronta</h4>
                        <p className="text-xs text-gray-500">hace 2 días</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Trabajando en la calibración de equipos de resonancia magnética. La precisión es clave en el diagnóstico médico.
                    </p>
                    <div className="flex items-center space-x-4 mt-4 text-gray-400">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        <span className="text-xs">124</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M21 6h-2l-1.27-1.27c-.19-.19-.44-.29-.7-.29-.26 0-.51.1-.7.29L15 6H9L7.68 4.68c-.19-.19-.44-.29-.7-.29-.26 0-.51.1-.7.29L5 6H3c-.55 0-1 .45-1 1v11c0 .55.45 1 1 1h18c.55 0 1-.45 1-1V7c0-.55-.45-1-1-1zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
                        </svg>
                        <span className="text-xs">8</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Post 2 */}
              <div className="flex-none w-80">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="aspect-square bg-gradient-to-br from-blue-200 to-indigo-200 flex items-center justify-center">
                    <svg className="w-16 h-16 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
                      <div>
                        <h4 className="font-semibold text-gray-800 text-sm">@leninmoronta</h4>
                        <p className="text-xs text-gray-500">hace 1 semana</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Capacitación del personal médico en nuevos protocolos de tomografía. La educación continua es fundamental.
                    </p>
                    <div className="flex items-center space-x-4 mt-4 text-gray-400">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        <span className="text-xs">89</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M21 6h-2l-1.27-1.27c-.19-.19-.44-.29-.7-.29-.26 0-.51.1-.7.29L15 6H9L7.68 4.68c-.19-.19-.44-.29-.7-.29-.26 0-.51.1-.7.29L5 6H3c-.55 0-1 .45-1 1v11c0 .55.45 1 1 1h18c.55 0 1-.45 1-1V7c0-.55-.45-1-1-1zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
                        </svg>
                        <span className="text-xs">12</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Post 3 */}
              <div className="flex-none w-80">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="aspect-square bg-gradient-to-br from-green-200 to-emerald-200 flex items-center justify-center">
                    <svg className="w-16 h-16 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
                      <div>
                        <h4 className="font-semibold text-gray-800 text-sm">@leninmoronta</h4>
                        <p className="text-xs text-gray-500">hace 2 semanas</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Instalación exitosa de nuevo equipo de ultrasonido. Tecnología de vanguardia al servicio de la medicina.
                    </p>
                    <div className="flex items-center space-x-4 mt-4 text-gray-400">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        <span className="text-xs">156</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M21 6h-2l-1.27-1.27c-.19-.19-.44-.29-.7-.29-.26 0-.51.1-.7.29L15 6H9L7.68 4.68c-.19-.19-.44-.29-.7-.29-.26 0-.51.1-.7.29L5 6H3c-.55 0-1 .45-1 1v11c0 .55.45 1 1 1h18c.55 0 1-.45 1-1V7c0-.55-.45-1-1-1zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
                        </svg>
                        <span className="text-xs">23</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Post 4 */}
              <div className="flex-none w-80">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="aspect-square bg-gradient-to-br from-orange-200 to-red-200 flex items-center justify-center">
                    <svg className="w-16 h-16 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
                      <div>
                        <h4 className="font-semibold text-gray-800 text-sm">@leninmoronta</h4>
                        <p className="text-xs text-gray-500">hace 3 semanas</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Control de calidad semanal completado. Manteniendo los estándares más altos en imagenología médica.
                    </p>
                    <div className="flex items-center space-x-4 mt-4 text-gray-400">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        <span className="text-xs">203</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M21 6h-2l-1.27-1.27c-.19-.19-.44-.29-.7-.29-.26 0-.51.1-.7.29L15 6H9L7.68 4.68c-.19-.19-.44-.29-.7-.29-.26 0-.51.1-.7.29L5 6H3c-.55 0-1 .45-1 1v11c0 .55.45 1 1 1h18c.55 0 1-.45 1-1V7c0-.55-.45-1-1-1zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
                        </svg>
                        <span className="text-xs">31</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Botón para ver más */}
            <div className="text-center mt-12">
              <a 
                href="https://instagram.com/leninmoronta" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full text-sm font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Ver más en Instagram</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Valores y Habilidades */}
      <section className="py-36 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-2xl animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-8 relative">
          <div className="text-center mb-24">
            <div className="inline-flex items-center space-x-4 mb-8">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">
                Valores y Habilidades
              </h2>
            </div>
            <div className="w-24 h-1 bg-white/50 mx-auto rounded-full mb-10"></div>
            <p className="text-sm text-blue-100 max-w-3xl mx-auto">
              Principios fundamentales que guían mi práctica profesional en bioimágenes médicas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {values.map((value, index) => (
              <div key={index} className="group bg-white/10 backdrop-blur-sm p-10 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105">
                <div className="text-center">
                  <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-6 group-hover:text-blue-200 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-blue-100 leading-relaxed text-sm">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-gray-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-blue-900/20 to-gray-900"></div>
        
        <div className="max-w-6xl mx-auto px-8 relative">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <div className="flex items-center space-x-4 mb-10">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                  <Microscope className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Lenin Moronta</h3>
              </div>
              <p className="text-gray-300 text-sm mb-10 leading-relaxed">
                Aplicacionista en Bioimágenes Médicas comprometido con la excelencia técnica 
                y la calidad en el diagnóstico por imágenes médicas.
              </p>
              <div className="flex items-center space-x-4 text-blue-400 mb-6">
                <Briefcase className="w-5 h-5" />
                <span className="text-gray-300 text-sm">BP Medical S.A.</span>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-10">Información de Contacto</h4>
              <div className="space-y-8">
                {[
                  { icon: Mail, text: "Disponible bajo solicitud" },
                  { icon: Phone, text: "Contacto profesional disponible" },
                  { icon: MapPin, text: "República Dominicana" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-5 text-gray-300 hover:text-white transition-colors duration-300 group">
                    <div className="bg-blue-600/20 p-3 rounded-full group-hover:bg-blue-600/30 transition-colors duration-300">
                      <item.icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-20 pt-10 text-center">
            <p className="text-gray-400 text-xs">
              © {new Date().getFullYear()} Lenin Moronta - Aplicacionista en Bioimágenes Médicas. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;