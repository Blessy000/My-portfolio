import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Users, Code, Heart } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      title: "HSBC Hackathon 2025 - Finalist",
      description: "Secured position in Top 120 among 30,000+ applicants in one of the most competitive hackathons in the financial technology sector.",
      detail: "Top 120 / 30,000+ applicants",
      icon: Trophy,
      type: "Competition",
      color: "text-yellow-600"
    }
  ];

  const activities = [
    {
      title: "Devfest 2023",
      organization: "Google Developer Groups",
      description: "Attended Google's annual developer festival, learning about latest technologies and networking with industry professionals.",
      icon: Code,
      type: "Conference"
    },
    {
      title: "WEB-A-THON",
      organization: "ACM at VNRVJIET",
      description: "Participated in web development competition organized by ACM student chapter, showcasing frontend and backend skills.",
      icon: Code,
      type: "Competition"
    },
    {
      title: "Blood Warriors Foundation",
      organization: "Volunteer",
      description: "Active volunteer in blood donation drives and community health awareness programs, contributing to social welfare.",
      icon: Heart,
      type: "Volunteering"
    }
  ];

  return (
    <section id="achievements" className="py-20 section-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
            Achievements & Activities
          </h2>
          
          {/* Main Achievement */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-8 text-center text-primary">Featured Achievement</h3>
            {achievements.map((achievement, index) => (
              <Card 
                key={achievement.title}
                className="card-hover animate-fade-in max-w-4xl mx-auto bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200"
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-yellow-100 rounded-full">
                      <achievement.icon className={`w-8 h-8 ${achievement.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-2xl">{achievement.title}</CardTitle>
                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                          {achievement.type}
                        </Badge>
                      </div>
                      <CardDescription className="text-base font-medium text-yellow-700">
                        {achievement.detail}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted-foreground">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Extra-Curricular Activities */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-center text-accent">Extra-Curricular & Volunteering</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((activity, index) => (
                <Card 
                  key={activity.title}
                  className="card-hover animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <activity.icon className="w-6 h-6 text-primary" />
                      <Badge variant="outline">
                        {activity.type}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{activity.title}</CardTitle>
                    <CardDescription className="text-accent font-medium">
                      {activity.organization}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {activity.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;