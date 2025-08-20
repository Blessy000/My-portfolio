const About = () => {
  return (
    <section id="about" className="py-20 section-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
            About Me
          </h2>
          
          <div className="bg-card rounded-lg p-8 shadow-lg animate-fade-in">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold mb-6 text-primary">Career Objective</h3>
            </div>
            
            <p className="text-lg leading-relaxed text-muted-foreground text-center">
              Technically skilled IT under-graduate with strong foundational knowledge in programming, 
              exploratory data analysis, web development, and database management. Seeking an entry-level 
              position in the IT industry to apply problem solving, software development, and analytical 
              skills in building scalable, real-world solutions while continuously learning and growing 
              in a collaborative environment.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💻</span>
                </div>
                <h4 className="font-semibold mb-2">Development</h4>
                <p className="text-sm text-muted-foreground">Full-stack web development with modern technologies</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h4 className="font-semibold mb-2">Data Analytics</h4>
                <p className="text-sm text-muted-foreground">Exploratory data analysis and business intelligence</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🚀</span>
                </div>
                <h4 className="font-semibold mb-2">Problem Solving</h4>
                <p className="text-sm text-muted-foreground">Building scalable, real-world solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;