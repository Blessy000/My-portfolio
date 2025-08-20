import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "blessymoundru@gmail.com",
      href: "mailto:blessymoundru@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-7569979389",
      href: "tel:+917569979389"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/blessy-moundru",
      href: "https://linkedin.com/in/blessy-moundru"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/Blessy000",
      href: "https://github.com/Blessy000"
    }
  ];

  return (
    <section id="contact" className="py-20 section-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
            Get In Touch
          </h2>
          
          <div className="max-w-4xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-3xl font-semibold mb-6 text-primary">Let's Connect</h3>
                <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
                  I'm always open to discussing new opportunities, collaborating on projects, 
                  or just having a conversation about technology and data analytics. 
                  Feel free to reach out through any of the channels below.
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {contactInfo.map((contact) => (
                  <Card key={contact.label} className="card-hover">
                    <CardContent className="p-6">
                      <a 
                        href={contact.href}
                        target={contact.href.startsWith('http') ? '_blank' : undefined}
                        rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-4 text-foreground hover:text-primary transition-colors"
                      >
                        <div className="p-3 bg-primary/10 rounded-full">
                          <contact.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium text-lg">{contact.label}</div>
                          <div className="text-sm text-muted-foreground">{contact.value}</div>
                        </div>
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;