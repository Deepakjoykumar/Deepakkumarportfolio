import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-violet-darker to-background border-t border-violet-darker/30">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-violet-medium to-accent bg-clip-text text-transparent">
              Deepak Kumar L
            </h3>
            <p className="text-muted-foreground">
              Full Stack Developer passionate about creating innovative solutions with modern technologies.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.linkedin.com/in/deepak-kumar-l-732332281" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://github.com/Deepakjoykumar" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://x.com/DeepakKumar_joy?t=EfiHgMgMp7P-lBVmG0LYUA&s=09" target="_blank" rel="noopener noreferrer">
                  <Twitter className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-violet-light">Quick Links</h4>
            <div className="space-y-2">
              <a href="#projects" className="block text-muted-foreground hover:text-violet-medium transition-colors">
                Projects
              </a>
              <a href="#certificates" className="block text-muted-foreground hover:text-violet-medium transition-colors">
                Certifications
              </a>
              <a href="#contact" className="block text-muted-foreground hover:text-violet-medium transition-colors">
                Contact
              </a>
              <a href="https://drive.google.com/file/d/1SVUOqaJkD00Pbx68AB3MovwMneA0_QhT/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-violet-medium transition-colors">
                Resume
              </a>
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-violet-light">Contact Info</h4>
            <div className="space-y-3">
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
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-violet-medium" />
                <span>Erode, India</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-violet-darker/30 mt-8 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2024 Deepak Kumar L. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;