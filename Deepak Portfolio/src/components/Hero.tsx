import { MapPin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-violet-darker/20 to-background"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-violet-medium/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="mb-6">
              <h1 className="text-5xl lg:text-7xl font-bold mb-4">
                <span className="bg-gradient-to-r from-violet-light via-violet-medium to-accent bg-clip-text text-transparent">
                  Deepak Kumar L
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground mb-2">
                Full Stack Developer
              </p>
              <p className="text-lg text-muted-foreground">
                Passionate about creating innovative solutions with modern technologies
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-violet-medium" />
                <span>Erode, India</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 text-violet-medium" />
                <a href="mailto:deepakkumar63856@gmail.com" className="hover:text-violet-medium transition-colors">
                  deepakkumar63856@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-violet-medium" />
                <span>+91 8870779525</span>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="violet" size="lg" asChild>
                <a href="#contact">Get In Touch</a>
              </Button>
              <Button variant="violetOutline" size="lg" asChild>
                <a href="#projects">View Projects</a>
              </Button>
            </div>
          </div>
          
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-medium to-accent rounded-full blur-xl opacity-30 animate-pulse"></div>
              <img
                src="/lovable-uploads/c620cf41-b9ef-4386-ae56-8ca26b1488ae.png"
                alt="Deepak Kumar L"
                className="relative w-80 h-80 rounded-full object-cover border-4 border-violet-medium/30 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;