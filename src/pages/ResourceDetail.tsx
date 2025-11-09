import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Download, Heart, MessageCircle, ArrowLeft } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const ResourceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [resource, setResource] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user);
      
      await fetchResource();
      if (session?.user) {
        await checkLiked(session.user.id);
      }
      await fetchComments();
      setLoading(false);
    };
    init();
  }, [id]);

  const fetchResource = async () => {
    const { data } = await supabase
      .from("resources")
      .select("*")
      .eq("id", id)
      .single();
    
    if (data) {
      setResource(data);
      const { count } = await supabase
        .from("likes")
        .select("*", { count: "exact", head: true })
        .eq("resource_id", id);
      setLikeCount(count || 0);
    }
  };

  const checkLiked = async (userId: string) => {
    const { data } = await supabase
      .from("likes")
      .select("id")
      .eq("resource_id", id)
      .eq("user_id", userId)
      .maybeSingle();
    setLiked(!!data);
  };

  const fetchComments = async () => {
    const { data } = await supabase
      .from("comments")
      .select(`
        *,
        profiles:user_id (name)
      `)
      .eq("resource_id", id)
      .eq("status", "visible")
      .order("created_at", { ascending: false });
    
    if (data) setComments(data);
  };

  const handleLike = async () => {
    if (!user) {
      toast({ title: "Please sign in to like resources" });
      return;
    }

    if (liked) {
      await supabase.from("likes").delete().eq("resource_id", id).eq("user_id", user.id);
      setLiked(false);
      setLikeCount(prev => prev - 1);
    } else {
      await supabase.from("likes").insert({ resource_id: id, user_id: user.id });
      setLiked(true);
      setLikeCount(prev => prev + 1);
    }
  };

  const handleComment = async () => {
    if (!user) {
      toast({ title: "Please sign in to comment" });
      return;
    }
    if (!newComment.trim()) return;

    setSubmitting(true);
    const { error } = await supabase
      .from("comments")
      .insert({ resource_id: id, user_id: user.id, body: newComment });

    if (!error) {
      setNewComment("");
      await fetchComments();
      toast({ title: "Comment posted" });
    }
    setSubmitting(false);
  };

  const handleDownload = async () => {
    if (!user) {
      navigate("/auth");
      return;
    }

    await supabase.from("activity_logs").insert({
      user_id: user.id,
      action: "resource_download",
      metadata: { resource_id: id, title: resource.title }
    });

    toast({ title: "Download started", description: "Your resource is being prepared" });
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <p>Resource not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button variant="ghost" onClick={() => navigate("/library")} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Library
        </Button>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <CardTitle className="text-3xl mb-2">{resource.title}</CardTitle>
                <CardDescription className="text-base">{resource.description}</CardDescription>
              </div>
              {resource.is_free && <Badge>Free</Badge>}
            </div>
            
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge variant="outline">{resource.type}</Badge>
              {resource.level && <Badge variant="outline">{resource.level}</Badge>}
              {resource.duration && <Badge variant="outline">{resource.duration} min</Badge>}
            </div>

            {resource.tags && resource.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {resource.tags.map((tag: string, idx: number) => (
                  <span key={idx} className="text-sm text-muted-foreground">#{tag}</span>
                ))}
              </div>
            )}
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="flex gap-4">
              <Button onClick={handleDownload}>
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              <Button variant="outline" onClick={handleLike}>
                <Heart className={`h-4 w-4 mr-2 ${liked ? "fill-current text-red-500" : ""}`} />
                {likeCount}
              </Button>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Comments ({comments.length})
              </h3>

              {user && (
                <div className="mb-6">
                  <Textarea
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="mb-2"
                  />
                  <Button onClick={handleComment} disabled={submitting}>
                    Post Comment
                  </Button>
                </div>
              )}

              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="border-l-2 border-primary/20 pl-4">
                    <p className="font-medium text-sm">{comment.profiles?.name || "User"}</p>
                    <p className="text-sm text-muted-foreground">{comment.body}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(comment.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ResourceDetail;