import { Github, Linkedin, Twitter, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-medium to-accent bg-clip-text text-transparent">
            Deepak Kumar L
          </h1>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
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
            
            <Button variant="violet" asChild>
              <a href="https://drive.google.com/file/d/1SVUOqaJkD00Pbx68AB3MovwMneA0_QhT/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4" />
                Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;