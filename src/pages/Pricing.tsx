import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "",
      description: "Perfect for exploring our resources",
      features: [
        "Access to free resources",
        "Limited downloads per month",
        "Community access",
        "Email newsletters",
      ],
      cta: "Get Started",
      href: "/auth",
      variant: "outline" as const,
    },
    {
      name: "Basic",
      price: "$29",
      period: "/month",
      description: "For individual practitioners",
      features: [
        "Full library access",
        "Unlimited downloads",
        "Priority support",
        "Member-only resources",
        "10% course discount",
        "Monthly new content",
      ],
      cta: "Start Basic",
      href: "/auth",
      variant: "default" as const,
      popular: true,
    },
    {
      name: "Pro",
      price: "$49",
      period: "/month",
      description: "For active professionals",
      features: [
        "Everything in Basic",
        "Premium workbooks",
        "Video library access",
        "20% course discount",
        "1:1 support sessions",
        "Business resources",
        "Early access to new content",
      ],
      cta: "Start Pro",
      href: "/auth",
      variant: "default" as const,
    },
    {
      name: "Practice",
      price: "$89",
      period: "/month",
      description: "For practices & organizations",
      features: [
        "Everything in Pro",
        "Up to 5 team members",
        "Custom resources",
        "30% course discount",
        "Priority 1:1 support",
        "Practice management tools",
        "Marketing templates",
        "Quarterly strategy calls",
      ],
      cta: "Start Practice",
      href: "/auth",
      variant: "default" as const,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Choose Your Plan</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select the membership that best supports your practice and growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative ${plan.popular ? "border-primary shadow-lg scale-105" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-0 right-0 flex justify-center">
                  <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full mb-6" variant={plan.variant}>
                  <Link to={plan.href}>{plan.cta}</Link>
                </Button>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <Check className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>All Plans Include</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Trauma-Informed Resources</p>
                    <p className="text-sm text-muted-foreground">All materials follow best practices in trauma-informed care</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Regular Updates</p>
                    <p className="text-sm text-muted-foreground">New content added monthly to keep your practice fresh</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Flexible Cancellation</p>
                    <p className="text-sm text-muted-foreground">Cancel anytime, no long-term commitment required</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Secure Platform</p>
                    <p className="text-sm text-muted-foreground">Your data and downloads are protected and private</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Pricing;