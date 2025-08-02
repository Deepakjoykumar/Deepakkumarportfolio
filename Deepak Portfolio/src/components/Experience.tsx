import { Briefcase, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-background to-violet-darker/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Briefcase className="h-8 w-8 text-violet-medium" />
            <h2 className="text-4xl font-bold bg-gradient-to-r from-violet-medium to-accent bg-clip-text text-transparent">
              Experience & Activities
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional experience and achievements that showcase my growth and skills
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Work Experience */}
          <Card className="group hover:shadow-2xl hover:shadow-violet-medium/20 transition-all duration-500 border-violet-darker/20 bg-card/50 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-medium/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-2 text-xl">
                <Briefcase className="h-6 w-6 text-violet-medium" />
                <span className="group-hover:text-violet-medium transition-colors">
                  Work Experience
                </span>
              </CardTitle>
            </CardHeader>
            
            <CardContent className="relative z-10 space-y-4">
              <div className="border-l-2 border-violet-medium/30 pl-4 space-y-2">
                <h3 className="font-semibold text-lg text-violet-light">Web Developer Intern</h3>
                <p className="text-violet-medium font-medium">Pixel Perfect Software Solution</p>
                <p className="text-muted-foreground">Coimbatore • August 2024 - September 2024</p>
              </div>
            </CardContent>
          </Card>

          {/* Co-Curricular Activities */}
          <Card className="group hover:shadow-2xl hover:shadow-violet-medium/20 transition-all duration-500 border-violet-darker/20 bg-card/50 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-medium/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-2 text-xl">
                <Award className="h-6 w-6 text-violet-medium" />
                <span className="group-hover:text-violet-medium transition-colors">
                  Co-Curricular Activities
                </span>
              </CardTitle>
            </CardHeader>
            
            <CardContent className="relative z-10 space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-violet-medium rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-violet-light">1st Prize - Poster Designing Competition</h4>
                    <p className="text-muted-foreground text-sm">KPR College</p>
                    <p className="text-muted-foreground text-sm mt-1">
                      Designed an innovative poster showcasing creative concepts and visual design skills
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;