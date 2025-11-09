import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, FileText, BookOpen, Video, Palette } from "lucide-react";
import { Link } from "react-router-dom";

const Resources = () => {
  const [loading, setLoading] = useState(true);
  const [resources, setResources] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .not("published_at", "is", null)
      .or("is_free.eq.true")
      .order("created_at", { ascending: false })
      .limit(12);

    if (!error && data) {
      setResources(data);
    }
    setLoading(false);
  };

  const filteredResources = resources.filter((resource) =>
    resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "workbook":
        return BookOpen;
      case "video":
        return Video;
      case "activity":
      case "worksheet":
      case "template":
        return FileText;
      default:
        return Palette;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 animate-fade-in-up text-shimmer">Browse Resources</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-blur-in stagger-1">
            Explore our collection of free resources. Sign up for full access to our complete library.
          </p>
          
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-64" />
            ))}
          </div>
        ) : filteredResources.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <p className="text-muted-foreground mb-4">No resources found.</p>
              <Button asChild>
                <Link to="/auth">Sign up to access our full library</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource, idx) => {
              const Icon = getTypeIcon(resource.type);
              return (
                <Card key={resource.id} className={`group hover-lift hover-glow animate-scale-in stagger-${(idx % 3) + 1} border-primary/10 transition-all duration-500`}>
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Icon className="h-5 w-5 text-primary transition-all duration-500 group-hover:scale-125 group-hover:rotate-6" />
                      <Badge variant="secondary" className="transition-all duration-300 group-hover:scale-110">Free</Badge>
                    </div>
                    <CardTitle className="line-clamp-2 transition-colors duration-300 group-hover:text-primary">{resource.title}</CardTitle>
                    <CardDescription className="line-clamp-2 transition-all duration-300 group-hover:text-foreground/70">
                      {resource.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="text-xs transition-transform duration-300 hover:scale-110">{resource.type}</Badge>
                      {resource.level && (
                        <Badge variant="outline" className="text-xs transition-transform duration-300 hover:scale-110">{resource.level}</Badge>
                      )}
                    </div>
                    <Button className="w-full hover-lift hover-glow" asChild>
                      <Link to="/auth">View Resource</Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Want Full Access?</CardTitle>
              <CardDescription className="text-base">
                Sign up for a membership to unlock our complete library of resources,
                including premium workbooks, videos, and exclusive content.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link to="/auth">Get Started</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/pricing">View Pricing</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Resources;