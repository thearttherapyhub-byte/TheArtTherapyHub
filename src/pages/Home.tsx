import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/Navbar";
import {
  FileText,
  BookOpen,
  Video,
  Briefcase,
  GraduationCap,
  MessageCircle,
  Sparkles,
  Heart,
  Users,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
} from "lucide-react";
import resourcesImage from "@/assets/art-therapy-resources.png";

const Home = () => {
  const benefits = [
    {
      icon: FileText,
      title: "Activities & Templates",
      description: "Ready-to-use art therapy activities and creative templates for your practice.",
    },
    {
      icon: BookOpen,
      title: "Digital Workbooks",
      description: "Comprehensive resources for anxiety, depression, mindfulness, and more.",
    },
    {
      icon: Briefcase,
      title: "Business Tools",
      description: "Planning, marketing, and productivity resources for your practice.",
    },
  ];

  const features = [
    { icon: Sparkles, text: "Trauma-informed resources" },
    { icon: Heart, text: "Evidence-based activities" },
    { icon: Users, text: "Supportive community" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative container mx-auto px-4 py-20 text-center bg-gradient-to-b from-primary/5 via-background to-background overflow-hidden particle-bg">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 animate-gradient"></div>
        <div className="relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent animate-fade-in-up hover-pulse-slow">
            Nurture Healing Through Creativity
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-blur-in stagger-1">
            Access a comprehensive library of art therapy resources designed to support healing,
            growth, and creative expression in trauma-informed practice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in stagger-2">
            <Button asChild size="lg" className="text-lg hover-lift hover-glow group">
              <Link to="/auth">
                <span className="relative z-10">Get Started Free</span>
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg hover-lift hover-glow">
              <Link to="/resources">Browse Resources</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* What You'll Get Section */}
      <section className="relative bg-gradient-to-br from-accent/20 via-muted/30 to-secondary/20 py-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary)/0.05),transparent_50%)]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl font-bold text-center mb-12 animate-fade-in-up">What You'll Get</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className={`group border-none shadow-sm hover-lift hover-glow animate-bounce-in stagger-${index + 1} bg-card/80 backdrop-blur-sm transition-all duration-500`}>
                <CardHeader>
                  <benefit.icon className="h-10 w-10 text-primary mb-4 transition-all duration-500 group-hover:scale-125 group-hover:rotate-6" />
                  <CardTitle className="transition-colors duration-300 group-hover:text-primary">{benefit.title}</CardTitle>
                  <CardDescription className="transition-all duration-300 group-hover:text-foreground/80">{benefit.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How We Support You */}
      <section className="container mx-auto px-4 py-16 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 animate-fade-in">
            How the Art Therapy Resources Hub Supports You
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {[
                "Saves prep time with ready-to-print art therapy activities, videos, meditations, and guides—no need to start from scratch.",
                "Deepens client engagement through sensory-rich, reflective prompts that invite authentic self-expression.",
                "Helps you meet diverse needs with ease, offering resources for grief, anxiety, sleep, body image, neurodivergence, and more.",
                "Provides trauma-informed, emotionally safe materials that foster trust, agency, and healing.",
                "Gives you instant access to a growing library of resources, with new tools added regularly to support your evolving practice."
              ].map((benefit, index) => (
                <div 
                  key={index} 
                  className={`flex items-start gap-3 animate-slide-in-left stagger-${index + 1} opacity-0`}
                  style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
                >
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1 transition-transform duration-300 hover:scale-110" />
                  <p className="text-muted-foreground leading-relaxed">{benefit}</p>
                </div>
              ))}
            </div>
            
            <div className="animate-scale-in opacity-0" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
              <img 
                src={resourcesImage} 
                alt="Art therapy resources including processing image worksheets, emotion wheel, self-care assessment, and my safe place activities" 
                className="rounded-lg shadow-lg w-full hover-lift transition-transform duration-500"
              />
            </div>
          </div>
          
          <p className="text-center text-lg text-muted-foreground mt-12 max-w-3xl mx-auto animate-fade-in opacity-0" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
            Explore a growing library of art therapy activities thoughtfully designed to support a diverse range of mental health needs.
          </p>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="container mx-auto px-4 py-16 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,hsl(var(--accent)/0.1),transparent_60%)]"></div>
        <div className="text-center mb-12 animate-blur-in relative z-10">
          <h2 className="text-3xl font-bold mb-4 text-shimmer">Plus Much More</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Access courses, video content, and 1:1 support to enhance your practice
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto relative z-10">
          <div className="group flex flex-col items-center text-center p-6 hover-lift hover-glow animate-slide-in-left stagger-1 rounded-lg bg-gradient-to-br from-primary/5 to-transparent border border-primary/10 transition-all duration-500">
            <GraduationCap className="h-12 w-12 text-primary mb-4 transition-all duration-500 group-hover:rotate-12 group-hover:scale-125" />
            <h3 className="font-semibold mb-2 transition-colors duration-300 group-hover:text-primary">Courses</h3>
            <p className="text-sm text-muted-foreground transition-all duration-300 group-hover:text-foreground/70">Expert-led training with member discounts</p>
          </div>
          <div className="group flex flex-col items-center text-center p-6 hover-lift hover-glow animate-bounce-in stagger-2 rounded-lg bg-gradient-to-br from-accent/10 to-transparent border border-accent/20 transition-all duration-500">
            <Video className="h-12 w-12 text-primary mb-4 transition-all duration-500 group-hover:scale-125 hover-float" />
            <h3 className="font-semibold mb-2 transition-colors duration-300 group-hover:text-primary">Video Library</h3>
            <p className="text-sm text-muted-foreground transition-all duration-300 group-hover:text-foreground/70">Guided meditations and tutorials</p>
          </div>
          <div className="group flex flex-col items-center text-center p-6 hover-lift hover-glow animate-slide-in-right stagger-3 rounded-lg bg-gradient-to-br from-secondary/10 to-transparent border border-secondary/20 transition-all duration-500">
            <MessageCircle className="h-12 w-12 text-primary mb-4 transition-all duration-500 group-hover:rotate-12 group-hover:scale-125" />
            <h3 className="font-semibold mb-2 transition-colors duration-300 group-hover:text-primary">1:1 Support</h3>
            <p className="text-sm text-muted-foreground transition-all duration-300 group-hover:text-foreground/70">Personalized guidance when you need it</p>
          </div>
        </div>
      </section>

      {/* Why Members Love It */}
      <section className="relative bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 py-16 overflow-hidden animate-gradient">
        <div className="absolute inset-0 opacity-30 bg-[linear-gradient(45deg,transparent_25%,hsl(var(--primary)/0.05)_50%,transparent_75%)] bg-[length:20px_20px]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl font-bold text-center mb-12 animate-fade-in-up">Why Members Love It</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className={`group flex items-start gap-3 animate-rotate-in stagger-${index + 1} hover-lift hover-glow p-6 rounded-lg bg-card/70 backdrop-blur-md border border-primary/10 transition-all duration-500`}>
                <feature.icon className="h-6 w-6 text-primary flex-shrink-0 mt-1 transition-all duration-500 group-hover:scale-150 group-hover:rotate-12" />
                <div>
                  <p className="font-medium transition-colors duration-300 group-hover:text-primary">{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-gradient-to-b from-muted/20 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,hsl(var(--primary)/0.05),transparent_70%)]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="animate-fade-in-up stagger-1">
              <h3 className="font-semibold mb-4">Mindful Arts Therapy</h3>
              <p className="text-sm text-muted-foreground">
                Supporting healing through creativity with trauma-informed, evidence-based resources.
              </p>
            </div>
            <div className="animate-fade-in-up stagger-2">
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">About</Link></li>
                <li><Link to="/pricing" className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">Pricing</Link></li>
                <li><Link to="/resources" className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">Resources</Link></li>
                <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">Contact</Link></li>
                <li><Link to="/disclaimer" className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">Disclaimer</Link></li>
              </ul>
            </div>
            <div className="animate-fade-in-up stagger-3">
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2 transition-all duration-300 hover:text-primary hover:translate-x-1">
                  <Mail className="h-4 w-4" />
                  sday@mindfulartstherapy.com.au
                </li>
                <li className="flex items-center gap-2 transition-all duration-300 hover:text-primary hover:translate-x-1">
                  <Phone className="h-4 w-4" />
                  +61 421 582 067
                </li>
                <li className="flex items-center gap-2 transition-all duration-300 hover:text-primary hover:translate-x-1">
                  <MapPin className="h-4 w-4" />
                  Maryborough, Australia
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground animate-fade-in stagger-4">
            © {new Date().getFullYear()} Mindful Arts Therapy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;