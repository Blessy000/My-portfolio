import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Calendar } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: "Deloitte Australia Technology Job Simulation",
      issuer: "Forage",
      year: "2025",
      description: "Comprehensive technology consulting simulation covering digital transformation and solution architecture.",
      type: "Professional"
    },
    {
      title: "HackerRank Certificate on SQL",
      issuer: "HackerRank",
      year: "2025",
      description: "Advanced SQL programming and database management certification.",
      type: "Technical"
    },
    {
      title: "Introduction to IoT",
      issuer: "NPTEL, IIT Kharagpur",
      year: "2025",
      description: "Foundational course on Internet of Things concepts, protocols, and applications.",
      type: "Academic"
    },
    {
      title: "Workshop on Data Analytics using Power BI",
      issuer: "Professional Development",
      year: "2025",
      description: "Hands-on workshop covering data visualization and business intelligence with Power BI.",
      type: "Workshop"
    },
    {
      title: "Business Analysis & Process Management",
      issuer: "Coursera",
      year: "2025",
      description: "Comprehensive course on business process optimization and analysis methodologies.",
      type: "Professional"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Professional': return 'bg-primary/10 text-primary';
      case 'Technical': return 'bg-accent/10 text-accent';
      case 'Academic': return 'bg-blue-500/10 text-blue-600';
      case 'Workshop': return 'bg-purple-500/10 text-purple-600';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section id="certifications" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
            Certifications & Learning
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card 
                key={cert.title}
                className="card-hover animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Award className="w-8 h-8 text-primary" />
                    <Badge className={getTypeColor(cert.type)}>
                      {cert.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{cert.title}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <span>{cert.issuer}</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {cert.year}
                    </span>
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {cert.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;