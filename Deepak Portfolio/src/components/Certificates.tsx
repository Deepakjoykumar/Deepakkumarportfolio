import { ExternalLink, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const certificates = [
  {
    title: "Programming using Java",
    issuer: "Infosys",
    description: "Comprehensive Java programming certification covering core concepts and advanced topics",
    link: "https://drive.google.com/file/d/1PRwRzBnLPJxKCdQEQKKsbUiLuvo3u7cP/view?usp=sharing"
  },
  {
    title: "Mastering MySQL",
    issuer: "Udemy",
    description: "Advanced MySQL database management and optimization techniques",
    link: "https://drive.google.com/file/d/1iy4CNj2pxM5wNZXZYKBiAl2nJtvAMtgP/view?usp=sharing"
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL",
    description: "Fundamentals and practical implementation of cloud computing solutions",
    link: "https://drive.google.com/file/d/1ADqJ4WTmEtXSq7avsWY9qMR183lRpEUi/view?usp=sharing"
  },
  {
    title: "Object-Oriented Programming",
    issuer: "Coursera",
    description: "Advanced OOP concepts and design patterns implementation",
    link: "https://drive.google.com/file/d/1jgZlJ2Cxqry9WHAK6-LdcS6hz6TCNTQr/view?usp=sharing"
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-20 bg-gradient-to-br from-background to-violet-darker/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Award className="h-8 w-8 text-violet-medium" />
            <h2 className="text-4xl font-bold bg-gradient-to-r from-violet-medium to-accent bg-clip-text text-transparent">
              Certifications
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional certifications that demonstrate my expertise and commitment to continuous learning
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <Card key={index} className="group hover:shadow-lg hover:shadow-violet-medium/10 transition-all duration-300 border-violet-darker/20 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="group-hover:text-violet-medium transition-colors">
                    {cert.title}
                  </span>
                  <Award className="h-5 w-5 text-violet-medium" />
                </CardTitle>
                <CardDescription className="text-violet-light">
                  {cert.issuer}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  {cert.description}
                </p>
                <Button 
                  variant="violetOutline" 
                  size="sm" 
                  className="w-full" 
                  asChild
                >
                  <a href={cert.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    View Certificate
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;