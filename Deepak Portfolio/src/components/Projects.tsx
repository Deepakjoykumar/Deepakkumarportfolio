import { Github, ExternalLink, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ewasteImage from "@/assets/ewaste-project.jpg";
import busReservationImage from "@/assets/bus-reservation-project.jpg";

const projects = [
  {
    title: "Smart E-Waste Eco-Track Monitoring & Recycling System",
    description: "A sustainable e-waste management platform enabling seamless collection, recycling, and refurbishment of electronic devices. Promotes circular economy and responsible electronic consumption.",
    technologies: ["React", "Node.js", "IoT Integration", "Database Management", "System Design"],
    projectLink: "https://smartewasteecotracksystem.netlify.app/",
    githubLink: "https://smartewasteecotracksystem.netlify.app/",
    image: ewasteImage,
    duration: "February 02 – April 2025",
    features: [
      "Seamless e-waste collection and tracking",
      "Device recycling and refurbishment system",
      "Circular economy marketplace for refurbished devices",
      "Eco-friendly disposal of non-recyclable components",
      "Smart monitoring and transparency systems"
    ]
  },
  {
    title: "Bus Reservation System",
    description: "A comprehensive bus reservation system built with Object-Oriented Programming principles. Features include seat booking, payment processing, and user management.",
    technologies: ["Java", "OOP", "Database Management", "System Design"],
    githubLink: "https://github.com/Deepakjoykumar/BusReservation-oops",
    image: busReservationImage,
    features: [
      "User registration and authentication",
      "Bus schedule management",
      "Seat reservation system",
      "Payment processing",
      "Admin dashboard"
    ]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-violet-darker/10 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Code className="h-8 w-8 text-violet-medium" />
            <h2 className="text-4xl font-bold bg-gradient-to-r from-violet-medium to-accent bg-clip-text text-transparent">
              Projects
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing my technical skills through practical implementations and innovative solutions
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-2xl hover:shadow-violet-medium/20 transition-all duration-500 border-violet-darker/20 bg-card/50 backdrop-blur-sm overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-medium/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-violet-darker/80 to-transparent"></div>
                {project.duration && (
                  <div className="absolute bottom-2 left-2 px-2 py-1 bg-violet-medium/90 text-white text-xs rounded">
                    {project.duration}
                  </div>
                )}
              </div>
              
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center justify-between text-xl">
                  <span className="group-hover:text-violet-medium transition-colors">
                    {project.title}
                  </span>
                  <Code className="h-6 w-6 text-violet-medium" />
                </CardTitle>
                <CardDescription className="text-base">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="relative z-10 space-y-6">
                {/* Technologies */}
                <div>
                  <h4 className="font-semibold mb-2 text-violet-light">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-violet-darker/30 text-violet-light text-sm rounded-full border border-violet-darker/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Features */}
                <div>
                  <h4 className="font-semibold mb-2 text-violet-light">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-muted-foreground text-sm flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-violet-medium rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  {project.projectLink ? (
                    <>
                      <Button variant="violet" size="sm" className="flex-1" asChild>
                        <a href={project.projectLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          View Live
                        </a>
                      </Button>
                      <Button variant="violetOutline" size="sm" asChild>
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                          Code
                        </a>
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button variant="violet" size="sm" className="flex-1" asChild>
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                          View Code
                        </a>
                      </Button>
                      <Button variant="violetOutline" size="sm" asChild>
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          Details
                        </a>
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;