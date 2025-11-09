import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Users, Sparkles, Shield } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Healing Through Creativity",
      description: "We believe in the transformative power of art as a path to emotional healing and personal growth.",
    },
    {
      icon: Users,
      title: "Inclusive & Accessible",
      description: "Our resources are designed to be accessible to practitioners at all levels, in diverse settings.",
    },
    {
      icon: Sparkles,
      title: "Evidence-Based",
      description: "All our materials are grounded in research and best practices in art therapy and trauma-informed care.",
    },
    {
      icon: Shield,
      title: "Safe & Supportive",
      description: "We foster a trauma-informed environment that honors dignity, choice, and empowerment.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 animate-fade-in-up text-shimmer">About Mindful Arts Therapy</h1>
          
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-lg text-muted-foreground leading-relaxed animate-blur-in stagger-1">
              The Art Therapy Resources Hub by <strong>Mindful Arts Therapy</strong> is dedicated to supporting
              healing through creativity. Founded by Susan Day, our platform provides art therapists, counsellors,
              and creative practitioners with high-quality, trauma-informed resources.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed animate-blur-in stagger-2">
              We understand the unique needs of professionals working in mental health, education, and therapeutic
              settings. Our comprehensive library includes activities, worksheets, workbooks, and business tools
              designed to enhance your practice and support your clients' journey toward healing and self-discovery.
            </p>
          </div>

          <h2 className="text-3xl font-bold mb-8 animate-fade-in-up stagger-2">Our Values</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {values.map((value, index) => (
              <Card key={index} className={`group hover-lift hover-glow animate-scale-in stagger-${index + 3} transition-all duration-500 border-primary/10`}>
                <CardHeader>
                  <value.icon className="h-10 w-10 text-primary mb-4 transition-all duration-500 group-hover:scale-125 group-hover:rotate-6" />
                  <CardTitle className="transition-colors duration-300 group-hover:text-primary">{value.title}</CardTitle>
                  <CardDescription className="text-base transition-all duration-300 group-hover:text-foreground/70">{value.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <h2 className="text-3xl font-bold mb-8 animate-fade-in-up">Who We Serve</h2>
          <Card className="mb-12 hover-lift animate-slide-up border-primary/10">
            <CardContent className="pt-6">
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3 animate-slide-in-left stagger-1 hover:text-primary transition-colors duration-300">
                  <span className="text-primary">•</span>
                  <span><strong>Art Therapists & Counsellors:</strong> Expand your toolkit with evidence-based activities and resources</span>
                </li>
                <li className="flex items-start gap-3 animate-slide-in-left stagger-2 hover:text-primary transition-colors duration-300">
                  <span className="text-primary">•</span>
                  <span><strong>Creative Practitioners:</strong> Access professional development and business resources</span>
                </li>
                <li className="flex items-start gap-3 animate-slide-in-left stagger-3 hover:text-primary transition-colors duration-300">
                  <span className="text-primary">•</span>
                  <span><strong>Educators:</strong> Bring trauma-informed creative practices into educational settings</span>
                </li>
                <li className="flex items-start gap-3 animate-slide-in-left stagger-4 hover:text-primary transition-colors duration-300">
                  <span className="text-primary">•</span>
                  <span><strong>Coaches & Facilitators:</strong> Enhance your mindfulness and wellness programs</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <div className="relative bg-gradient-to-br from-primary/5 via-muted/30 to-accent/5 rounded-lg p-8 text-center overflow-hidden animate-scale-in hover-lift hover-glow">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1),transparent_70%)]"></div>
            <h3 className="text-2xl font-bold mb-4 relative z-10 text-shimmer">Our Vision</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto relative z-10">
              To create a world where creative expression is recognized as a vital pathway to
              healing, and where every practitioner has access to the resources they need to
              facilitate transformative therapeutic experiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;