import { Navbar } from "@/components/Navbar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import faqHero from "@/assets/faq-hero.png";
import { Link } from "react-router-dom";

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Image */}
          <div className="mb-12 flex justify-center">
            <img 
              src={faqHero} 
              alt="FAQ Art Therapy Hub" 
              className="w-full max-w-md"
            />
          </div>

          {/* About Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">About The Hub</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="what-is">
                <AccordionTrigger className="text-left">
                  What is The Art Therapy Resources Hub?
                </AccordionTrigger>
                <AccordionContent>
                  The Art Therapy Resources Hub is a membership-based platform offering ready-to-use art therapy activities, professional guidance, and expert coaching designed specifically for mental healthcare professionals.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="who-for">
                <AccordionTrigger className="text-left">
                  🔹 Who is this membership for?
                </AccordionTrigger>
                <AccordionContent>
                  This membership is designed for therapists, counselors, social workers, educators, and mental health professionals who want to integrate creative therapy techniques into their client sessions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="help-clients">
                <AccordionTrigger className="text-left">
                  🔹 How will these resources help my clients?
                </AccordionTrigger>
                <AccordionContent>
                  The activities are structured to support emotional healing, mindfulness, trauma recovery, and self-expression—especially for clients who struggle with traditional talk therapy.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          {/* Membership & Pricing */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Membership & Pricing</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="membership-levels">
                <AccordionTrigger className="text-left">
                  🔹 Are there different membership levels?
                </AccordionTrigger>
                <AccordionContent>
                  Yes! We offer different tiers to fit your needs—Essential, Professional, Premium, and Institutional memberships.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="cancel">
                <AccordionTrigger className="text-left">
                  🔹 Can I cancel my membership at any time?
                </AccordionTrigger>
                <AccordionContent>
                  Absolutely! You can cancel at any time, and your access will remain until the end of your billing period.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="refunds">
                <AccordionTrigger className="text-left">
                  🔹 Are there refunds if I cancel early?
                </AccordionTrigger>
                <AccordionContent>
                  Since all resources are downloadable upon joining, refunds are not available. However, you can cancel anytime to avoid future charges.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="training">
                <AccordionTrigger className="text-left">
                  🔹 Do I need special training to use these resources?
                </AccordionTrigger>
                <AccordionContent>
                  No, our activities are designed to be intuitive and easy to apply in therapeutic settings. Sit with your client and go through the activity together. They are designed for anyone, including children. Remember, live coaching and training sessions are available for those who want deeper guidance.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          {/* Using the Resources */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Using the Resources</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="delivery">
                <AccordionTrigger className="text-left">
                  🔹 How are the resources delivered?
                </AccordionTrigger>
                <AccordionContent>
                  All activities, worksheets, and templates are accessible through a secure member portal, where you can download resources instantly.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="group-therapy">
                <AccordionTrigger className="text-left">
                  🔹 Can I use these resources for group therapy?
                </AccordionTrigger>
                <AccordionContent>
                  Yes! Many activities can be adapted for individual sessions, group work, or even telehealth settings.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="clinically-sound">
                <AccordionTrigger className="text-left">
                  🔹 Are these activities clinically sound?
                </AccordionTrigger>
                <AccordionContent>
                  All resources are designed with evidence-based practices in mind, integrating therapeutic approaches rooted in art therapy, mindfulness, and emotional resilience.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          {/* Technical & Support */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Technical & Support</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="access">
                <AccordionTrigger className="text-left">
                  🔹 How do I access my membership after signing up?
                </AccordionTrigger>
                <AccordionContent>
                  Once you join, you'll receive login details to access your exclusive member portal where all resources are available.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="trouble">
                <AccordionTrigger className="text-left">
                  🔹 I'm having trouble accessing materials. Who can help?
                </AccordionTrigger>
                <AccordionContent>
                  If you experience any technical issues, our support team is available to assist you—just reach out via the <Link to="/contact" className="text-primary hover:underline">Contact Page</Link>.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="new-resources">
                <AccordionTrigger className="text-left">
                  🔹 Are new resources added regularly?
                </AccordionTrigger>
                <AccordionContent>
                  Yes! We continually update and expand our collection, ensuring members always have fresh, innovative art therapy activities to use.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          {/* Contact */}
          <section className="text-center py-8 bg-card rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Do you have a specific question?</h2>
            <p className="mb-6">You can reach us here</p>
            <Link to="/contact">
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors">
                Contact
              </button>
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}
