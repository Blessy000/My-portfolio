import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["C", "C++", "Java", "Python", "SQL", "ML Algorithms"],
      icon: "💻"
    },
    {
      title: "Web Technologies",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      icon: "🌐"
    },
    {
      title: "Platforms & Tools",
      skills: ["Power BI", "Excel", "Star UML", "Jupyter Notebook", "VS Code"],
      icon: "🛠️"
    },
    {
      title: "Soft Skills",
      skills: ["Adaptability", "Communication", "Team Work"],
      icon: "🤝"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
            Skills & Technologies
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <div 
                key={category.title}
                className="bg-card rounded-lg p-6 shadow-lg card-hover animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center mb-6">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2 justify-center">
                  {category.skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary"
                      className="text-xs"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;