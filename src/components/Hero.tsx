import { Button } from "@/components/ui/button";
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center hero-gradient relative pt-20">
      <div className="container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Profile Image */}
          <div className="mb-8 mt-8">
            <img
              src="/lovable-uploads/3907fc33-6ee5-4fbf-9d15-9839ce960a17.png"
              alt="Blessy Moundru"
              className="w-56 h-56 rounded-full mx-auto object-cover border-6 border-white/30 shadow-[0_0_50px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform duration-300"
            />
          </div>
          
          {/* Main Content */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Blessy Moundru
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Aspiring Data Analyst & IT Enthusiast
          </p>
          <p className="text-lg md:text-xl mb-12 text-white/80 max-w-2xl mx-auto">
            Building scalable solutions with passion for data analytics and modern web technologies
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button 
              variant="secondary" 
              size="lg"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/95 text-primary hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg font-semibold px-8 py-3"
            >
              View My Work
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-white/80 text-white hover:bg-white/20 hover:border-white hover:scale-105 transition-all duration-300 backdrop-blur-sm bg-white/10 font-semibold px-8 py-3"
            >
              Get In Touch
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-16">
            <a
              href="https://linkedin.com/in/blessy-moundru"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-white transition-colors p-2"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com/Blessy000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-white transition-colors p-2"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="mailto:blessymoundru@gmail.com"
              className="text-white/80 hover:text-white transition-colors p-2"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToNext}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
          aria-label="Scroll to next section"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default Hero;