import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Navbar } from "@/components/Navbar";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Download, Sparkles } from "lucide-react";

const FreeToolkit = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke("send-toolkit", {
        body: { name, email },
      });

      if (error) throw error;

      toast({
        title: "Success!",
        description: "Your free toolkit has been sent to your email.",
      });

      setName("");
      setEmail("");
    } catch (error) {
      console.error("Error sending toolkit:", error);
      toast({
        title: "Error",
        description: "Failed to send toolkit. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-primary/10 text-primary">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Free Download</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-shimmer">
              Free Art Therapy Tool Kit
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed animate-blur-in stagger-1">
              Unlock a world of creative, trauma-informed support with this free art therapy toolkit—designed especially for therapists who value emotional safety, agency, and gentle connection. Inside, you'll find printable art therapy activities, an art therapy journal, and a guided meditation to share. All designed to help clients express, reflect, and heal at their own pace. Whether you're working with children, teens, or adults, this toolkit offers accessible, therapist-friendly tools to enrich your sessions and nurture trust through creativity.
            </p>
          </div>

          {/* Form Card */}
          <Card className="p-8 md:p-12 hover-lift hover-glow animate-scale-in stagger-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-primary/10">
                <Download className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">Get Your Free Toolkit</h2>
                <p className="text-muted-foreground">We'll send it straight to your inbox</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="transition-all focus:scale-[1.02]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="transition-all focus:scale-[1.02]"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full hover-glow"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Download className="mr-2 h-4 w-4" />
                    Send Me The Toolkit
                  </>
                )}
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                By submitting this form, you agree to receive emails from us. You can unsubscribe at any time.
              </p>
            </form>
          </Card>

          {/* What's Inside */}
          <div className="mt-16 animate-fade-in-up stagger-3">
            <h3 className="text-2xl font-semibold mb-6 text-center">What's Inside the Toolkit</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Printable Activities",
                  description: "Ready-to-use art therapy exercises for various age groups and therapeutic goals"
                },
                {
                  title: "Art Therapy Journal",
                  description: "A structured journal template for clients to document their creative journey"
                },
                {
                  title: "Guided Meditation",
                  description: "A calming audio meditation to share with clients for grounding and relaxation"
                }
              ].map((item, index) => (
                <Card key={index} className="p-6 hover-lift hover-glow animate-bounce-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FreeToolkit;
