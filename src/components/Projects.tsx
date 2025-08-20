import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const projects = [
    {
      title: "NIDSense - Network Intrusion Detection System",
      description: "Advanced network security system using machine learning algorithms to detect and prevent intrusion attempts in real-time network traffic.",
      technologies: ["Python", "Flask", "Random Forest", "Machine Learning"],
      icon: "🛡️"
    },
    {
      title: "MindSprint - Console-Based Quiz Game",
      description: "Interactive quiz application built with Core Java, featuring multiple categories, scoring system, and user progress tracking.",
      technologies: ["Core Java", "OOP", "CLI", "Data Structures"],
      icon: "🧠"
    },
    {
      title: "Online Voting System",
      description: "Secure web-based voting platform with user authentication, vote encryption, and real-time result visualization.",
      technologies: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"],
      icon: "🗳️"
    }
  ];

  return (
    <section id="projects" className="py-20 section-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
            Featured Projects
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={project.title}
                className="card-hover animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="text-4xl mb-4">{project.icon}</div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;