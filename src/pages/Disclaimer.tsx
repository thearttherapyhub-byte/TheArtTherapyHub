import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

const Disclaimer = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <Card className="border-2">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <AlertTriangle className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-3xl font-bold">Disclaimer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              The Art Therapy Resources Hub provides therapeutic tools and guidance to support 
              individuals and mental health professionals in integrating art into healing practices. 
              Whether freely accessible or part of our membership service, these resources are 
              intended to enrich and inform therapeutic work—but they are not a replacement for 
              professional medical advice, diagnosis, or treatment.
            </p>
            <p>
              We encourage users to seek qualified support when needed, and to use these materials 
              as complementary aids in their creative and emotional journey.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Disclaimer;
