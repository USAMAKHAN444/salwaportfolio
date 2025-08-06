import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  Download, 
  MessageCircle, 
  Github, 
  Linkedin, 
  ChevronUp,
  Code,
  Database,
  Brain,
  Award,
  BookOpen,
  Briefcase,
  User,
  Settings,
  ExternalLink,
  Calendar,
  MapPin,
  Star
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = async () => {
    try {
      // Fetch the PDF file as a blob
      const response = await fetch('/SALWA_BATOOL.pdf');
      if (!response.ok) {
        throw new Error('Failed to fetch CV');
      }
      
      const blob = await response.blob();
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'SALWA_BATOOL_CV.pdf';
      link.style.display = 'none';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up the URL object
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading CV:', error);
      // Fallback: direct link
      const link = document.createElement('a');
      link.href = '/SALWA_BATOOL.pdf';
      link.download = 'SALWA_BATOOL_CV.pdf';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/923336546156', '_blank');
  };

  const handleEmail = () => {
    window.open('mailto:salwabatool56@gmail.com', '_blank');
  };

  const stats = [
    { label: 'Years Experience', value: '4+' },
    { label: 'Projects Completed', value: '80+' },
    { label: 'Client Satisfaction', value: '100%' },
    { label: 'Certificates', value: '10+' }
  ];

  const services = [
    {
      title: 'Data Engineering & ETL Solutions',
      description: 'Building scalable ETL/ELT pipelines using Python, PySpark, and cloud platforms.',
      icon: <Database className="w-8 h-8" />
    },
    {
      title: 'Machine Learning & AI Development',
      description: 'Implementing ML models, NLP solutions, and data-driven applications.',
      icon: <Brain className="w-8 h-8" />
    },
    {
      title: 'Cloud Solutions',
      description: 'Deploying and managing applications on Google Cloud, Firebase, and BigQuery.',
      icon: <Settings className="w-8 h-8" />
    },
    {
      title: 'Web & Mobile App Development',
      description: 'Creating responsive websites and Android applications with modern frameworks.',
      icon: <Code className="w-8 h-8" />
    },
    {
      title: 'API Integration & Automation',
      description: 'Seamless integration of third-party APIs to enhance functionality and efficiency.',
      icon: <ExternalLink className="w-8 h-8" />
    }
  ];

  const projects = [
    {
      title: 'UniTrackRide – Real-Time Campus Commute',
      description: 'The project entails developing a real-time bus tracking system for university transportation management. It utilizes PHP, HTML, and CSS for the web interface, while Firebase handles data management. The system comprises an Android app for students to track buses and a web application for administrators to manage drivers, routes, and monitor bus movements. Key features include real-time updates, fuel level notifications, and overspeed alerts for administrators, enhancing safety and operational efficiency on campus. This integrated solution streamlines commute management, ensuring a smoother transportation experience for university students and staff.',
      skills: ['PHP', 'Android', 'HTML', 'CSS', 'Bootstrap', 'Firebase', 'Google Cloud API'],
      featured: true
    },
    {
      title: 'dARse: Augmented Reality (AR) Application',
      description: 'dARse is an innovative AR application created to revolutionize the educational experience for students. It specifically targets the curriculum of the 5th class Punjab Text Board book, aiming to clarify complex scientific concepts through interactive AR visualizations. By integrating with Unity and Vuforia Engine, dARse allows students to see 3D models and animations directly from their textbooks using smartphones.',
      skills: ['Unity', 'Vuforia Engine', 'AR App Development', 'Android Development'],
      featured: true
    },
    {
      title: 'Anomalous Cell Detection using Faster R-CNN',
      description: 'The project enhances malaria diagnosis by identifying anomalous cells within blood smear images using the Faster R-CNN architecture. This ensures accurate identification of infected cells, aiding early disease detection and treatment.',
      skills: ['Deep Learning', 'Computer Vision', 'Colab Pro'],
      featured: true
    },
    {
      title: 'Hate Speech Detection on Urdu Language',
      description: 'Detection of hate and offensive tweets in Urdu using ML models such as KNN, SVM, ADABoost, and Decision Tree. Dataset included 10,529 tweets categorized into hate speech, offensive, and neutral.',
      skills: ['Django', 'NLP', 'Data Preprocessing'],
      featured: true
    },
    {
      title: 'Cloud-Based System for Stock Exchange Data',
      description: 'Developed a cloud-based system for analyzing stock exchange data (NASDAQ, NYSE), providing real-time insights into trends and predictions using Google Cloud Storage, BigQuery, and PowerBI.',
      skills: ['NLP', 'GCP', 'BigQuery', 'Data Analysis'],
      featured: true
    },
    {
      title: 'Adapting Vision-Language Models for Medical Anomaly Detection',
      description: 'Developed an advanced anomaly detection framework for medical imaging by adapting CLIP-based Vision-Language Models using Multi-Level Visual Feature Adaptation (MVFA) and Prompt Engineering. Achieved state-of-the-art results across MRI, CT, ultrasound, and X-ray datasets.',
      skills: ['CLIP', 'Deep Learning', 'PyTorch', 'Few-Shot Learning', 'Medical Imaging'],
      featured: true
    }
  ];

  const certificates = [
    'Cisco Certification',
    'Microsoft Certification',
    'DICE Data Engineering',
    'Internship at NIOFOX',
    'Pakistan Freelancing Training Program',
    'Board Infinity Big Data',
    'Hafiz e Quran'
  ];

  const programmingLanguages = [
    { name: 'Python', level: 95 },
    { name: 'PySpark', level: 90 },
    { name: 'SQL', level: 92 },
    { name: 'SparkSQL', level: 88 },
    { name: 'JavaScript', level: 85 },
    { name: 'PHP', level: 80 },
    { name: 'HTML', level: 90 },
    { name: 'CSS', level: 88 },
    { name: 'Bootstrap', level: 85 }
  ];

  const toolsAndPlatforms = [
    { name: 'Google Cloud', level: 90 },
    { name: 'Hadoop', level: 85 },
    { name: 'Firebase', level: 88 },
    { name: 'MySQL', level: 92 },
    { name: 'Django', level: 85 },
    { name: 'Git', level: 90 },
    { name: 'Jira', level: 80 },
    { name: 'Bitbucket', level: 85 },
    { name: 'Android Studio', level: 82 },
    { name: 'VS Code', level: 95 },
    { name: 'Colab', level: 88 }
  ];

  const technicalExpertise = [
    { name: 'ETL/ELT', level: 93 },
    { name: 'Data Analysis', level: 90 },
    { name: 'Machine Learning', level: 88 },
    { name: 'Computer Vision', level: 92 },
    { name: 'Web & Mobile Development', level: 85 },
    { name: 'API Integration', level: 88 }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}>
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Salwa Batool
            </div>
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Services', 'Experience', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-gray-700 hover:text-purple-600 transition-colors duration-300 font-medium"
                >
                  {item}
                </button>
              ))}
            </div>
            <button
              onClick={handleDownloadCV}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <Download className="w-4 h-4 inline mr-2" />
              Download CV
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-20 bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="mb-16">
              <h1 className="text-5xl md:text-7xl font-bold mb-8">
                <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent animate-pulse">
                  Salwa Batool
                </span>
              </h1>
              <p className="text-2xl md:text-3xl text-gray-600 mb-8 font-light">
                Data Engineer & Software Developer
              </p>
              <p className="text-xl md:text-2xl font-bold max-w-3xl mx-auto leading-relaxed mb-12 animate-pulse">
                <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent">
                  Building Software that drive business value and innovation.
                </span>
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </div>
                    <div className="text-gray-600 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-6 mt-16">
              <button
                onClick={handleEmail}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-10 py-4 rounded-full hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 font-semibold text-lg"
              >
                <Mail className="w-6 h-6 inline mr-3" />
                Get In Touch
              </button>
              <button
                onClick={handleWhatsApp}
                className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-10 py-4 rounded-full hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 font-semibold text-lg"
              >
                <MessageCircle className="w-6 h-6 inline mr-3" />
                WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              A results-driven <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent animate-pulse font-semibold">Data Engineering</span> and <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent animate-pulse font-semibold">Software Development</span> professional with a strong foundation in ETL/ELT pipelines, cloud technologies, and <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent animate-pulse font-semibold">AI-powered solutions</span>. Skilled in designing scalable data pipelines, implementing cloud-native architectures on Google Cloud, and developing intelligent systems using Python, PySpark, and Machine Learning frameworks. Experienced in big data processing, API integrations, and end-to-end application development (Web & Mobile) with a focus on performance, scalability, and <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent animate-pulse font-semibold">automation</span>. Passionate about leveraging data engineering and AI to build impactful, real-world solutions that optimize business processes and drive innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Education</h3>
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-xl">
                  <div className="flex items-start space-x-4">
                    <BookOpen className="w-6 h-6 text-purple-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-800">Master in Data Science</h4>
                      <p className="text-purple-600 font-medium">Information Technology University</p>
                      <p className="text-gray-600">Lahore, Punjab, Pakistan • Jun 2022</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-6 rounded-xl">
                  <div className="flex items-start space-x-4">
                    <BookOpen className="w-6 h-6 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-800">Bachelor in Computer Science</h4>
                      <p className="text-blue-600 font-medium">National Textile University</p>
                      <p className="text-gray-600">Faisalabad, Punjab, Pakistan • Jun 2020</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Core Skills</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Languages</h4>
                  <p className="text-gray-600">Python, PySpark, SQL, SparkSQL, JavaScript, PHP, HTML, CSS</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Tools & Technologies</h4>
                  <p className="text-gray-600">Google Cloud, AWS, Firebase, MySQL, Django, Git, Android Studio, VS Code</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Technical Concepts</h4>
                  <p className="text-gray-600">ETL/ELT, Data Analysis, Machine Learning, Computer Vision, NLP, API Integrations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Services I Offer
              </span>
            </h2>
            <p className="text-xl text-gray-600">Comprehensive solutions across data engineering and software development</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="text-purple-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Professional Experience
              </span>
            </h2>
          </div>

          <div className="space-y-12">
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-8 rounded-2xl">
              <div className="flex items-start space-x-6">
                <div className="bg-purple-600 p-3 rounded-lg">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">Software Engineer</h3>
                      <p className="text-purple-600 font-medium">Vertekx, Lahore</p>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      2022 - 2024
                    </div>
                  </div>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Developed and maintained web applications using HTML, CSS, Bootstrap for responsive design</li>
                    <li>• Designed and implemented database solutions using SQL, optimizing queries and ensuring data integrity</li>
                    <li>• Customized and extended functionalities of SuiteCRM, improving business processes</li>
                    <li>• Integrated various external APIs to enhance application features and capabilities</li>
                    <li>• Developed and maintained backend services using PHP, focusing on performance and scalability</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-8 rounded-2xl">
              <div className="flex items-start space-x-6">
                <div className="bg-blue-600 p-3 rounded-lg">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">Research Analyst</h3>
                      <p className="text-blue-600 font-medium">Information Technology University, Lahore</p>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      2022 - 2023
                    </div>
                  </div>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Developed cloud-based systems utilizing Python, PySpark, SQL, and SparkSQL for ETL/ELT processes</li>
                    <li>• Built optimal data extraction, transformation, and loading (ETL) pipelines for large datasets</li>
                    <li>• Leveraged expertise in Natural Language Processing (NLP) and data analysis techniques</li>
                    <li>• Proficiently utilized Google Cloud Platform (GCP) and Google BigQuery for data management</li>
                    <li>• Identified and implemented scalable data pipelines to optimize data delivery and automation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
            <p className="text-xl text-gray-600">Innovative solutions across various domains</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                project.featured ? 'ring-2 ring-purple-200' : ''
              }`}>
                {project.featured && (
                  <div className="flex items-center mb-4">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium text-purple-600 ml-1">Featured</span>
                  </div>
                )}
                <h3 className="text-xl font-bold mb-4 text-gray-800">{project.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Technical Skills & Tools
              </span>
            </h2>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="space-y-12">
              {/* Programming Languages */}
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                    <Code className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800">Programming Languages</h3>
                </div>
                <div className="relative overflow-hidden bg-gray-100 rounded-full h-12 flex items-center">
                  <div className="flex items-center animate-scroll-left whitespace-nowrap">
                    {programmingLanguages.map((skill, index) => (
                      <span key={index} className="mx-8 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent animate-pulse font-semibold text-lg">
                        {skill.name}
                      </span>
                    ))}
                    {programmingLanguages.map((skill, index) => (
                      <span key={`duplicate-${index}`} className="mx-8 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent animate-pulse font-semibold text-lg">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tools & Platforms */}
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4">
                    <Database className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800">Tools & Platforms</h3>
                </div>
                <div className="relative overflow-hidden bg-gray-100 rounded-full h-12 flex items-center">
                  <div className="flex items-center animate-scroll-right whitespace-nowrap">
                    {toolsAndPlatforms.map((tool, index) => (
                      <span key={index} className="mx-8 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent animate-pulse font-semibold text-lg">
                        {tool.name}
                      </span>
                    ))}
                    {toolsAndPlatforms.map((tool, index) => (
                      <span key={`duplicate-${index}`} className="mx-8 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent animate-pulse font-semibold text-lg">
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technical Expertise */}
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mr-4">
                    <Brain className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800">Technical Expertise</h3>
                </div>
                <div className="relative overflow-hidden bg-gray-100 rounded-full h-12 flex items-center">
                  <div className="flex items-center animate-scroll-left whitespace-nowrap">
                    {technicalExpertise.map((expertise, index) => (
                      <span key={index} className="mx-8 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent animate-pulse font-semibold text-lg">
                        {expertise.name}
                      </span>
                    ))}
                    {technicalExpertise.map((expertise, index) => (
                      <span key={`duplicate-${index}`} className="mx-8 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent animate-pulse font-semibold text-lg">
                        {expertise.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Certificates & Achievements
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center space-x-4">
                  <Award className="w-8 h-8 text-purple-600" />
                  <span className="font-medium text-gray-800">{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h2>
            <p className="text-xl text-gray-600">Let's discuss how we can work together</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-8 text-gray-800">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-3 rounded-lg">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Email</p>
                      <p className="text-gray-600">salwabatool56@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-r from-green-500 to-teal-500 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Phone</p>
                      <p className="text-gray-600">+92 333 6546156</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Location</p>
                      <p className="text-gray-600">Lahore, Punjab, Pakistan</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="flex space-x-4">
                    <button
                      onClick={handleEmail}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                    >
                      <Mail className="w-5 h-5 inline mr-2" />
                      Send Email
                    </button>
                    <button
                      onClick={handleWhatsApp}
                      className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                    >
                      <MessageCircle className="w-5 h-5 inline mr-2" />
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Send a Message</h3>
                <form className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all duration-300"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all duration-300"
                    />
                  </div>
                  <div>
                    <textarea
                      placeholder="Your Message"
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all duration-300 resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 font-medium"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Salwa Batool
            </div>
            <p className="text-gray-300 mb-6">Data Engineer & Software Developer</p>
            <div className="flex justify-center space-x-6 mb-8">
              <button
                onClick={handleEmail}
                className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
              >
                <Mail className="w-6 h-6" />
              </button>
              <button
                onClick={handleWhatsApp}
                className="text-gray-300 hover:text-green-400 transition-colors duration-300"
              >
                <MessageCircle className="w-6 h-6" />
              </button>
              <button className="text-gray-300 hover:text-blue-400 transition-colors duration-300">
                <Linkedin className="w-6 h-6" />
              </button>
              <button className="text-gray-300 hover:text-gray-100 transition-colors duration-300">
                <Github className="w-6 h-6" />
              </button>
            </div>
            <div className="border-t border-gray-700 pt-8">
              <p className="text-gray-400">
                © 2024 Salwa Batool. All rights reserved. Built with passion and precision.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 z-50"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

export default App;