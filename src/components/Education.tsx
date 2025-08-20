import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: "B.Tech in Information Technology",
      institution: "VNR VJIET",
      period: "2023 – 2026",
      cgpa: "8.1/10",
      status: "Current",
      description: "Pursuing Bachelor's degree with focus on software development, data structures, algorithms, and emerging technologies.",
      color: "bg-primary/10 border-primary/20"
    },
    {
      degree: "Diploma in Computer Science Engineering",
      institution: "Government Polytechnic Hyderabad",
      period: "2020 – 2023",
      cgpa: "8.5/10",
      status: "Completed",
      description: "Comprehensive diploma covering programming fundamentals, web development, database management, and system analysis.",
      color: "bg-accent/10 border-accent/20"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Saint Francis High School",
      period: "2019 – 2020",
      gpa: "10/10",
      status: "Completed",
      description: "Achieved perfect GPA in secondary education with strong foundation in mathematics and sciences.",
      color: "bg-blue-500/10 border-blue-500/20"
    }
  ];

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
            Education
          </h2>
          
          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card 
                key={edu.degree}
                className={`card-hover animate-slide-up ${edu.color}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="w-8 h-8 text-primary" />
                      <div>
                        <CardTitle className="text-xl">{edu.degree}</CardTitle>
                        <CardDescription className="text-lg font-medium text-primary">
                          {edu.institution}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge 
                      variant={edu.status === 'Current' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {edu.status}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <span className="text-primary">
                        {edu.cgpa ? `CGPA: ${edu.cgpa}` : `GPA: ${edu.gpa}`}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground">
                    {edu.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Academic Highlights */}
          <div className="mt-12 bg-card rounded-lg p-8 shadow-lg">
            <h3 className="text-2xl font-semibold mb-6 text-center text-primary">Academic Highlights</h3>
            <div className="grid sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">8.5</div>
                <div className="text-sm text-muted-foreground">Diploma CGPA</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">10</div>
                <div className="text-sm text-muted-foreground">Perfect SSC GPA</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">3+</div>
                <div className="text-sm text-muted-foreground">Years of Learning</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;