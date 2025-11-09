import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Mail, Send, Inbox, Loader2, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Messages = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [inbox, setInbox] = useState<any[]>([]);
  const [sent, setSent] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [composing, setComposing] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth");
        return;
      }
      setUser(session.user);
      await Promise.all([fetchMessages(session.user.id), fetchUsers()]);
      setLoading(false);
    };

    checkAuth();

    // Subscribe to new messages
    const channel = supabase
      .channel('messages-changes')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages'
      }, () => {
        if (user) fetchMessages(user.id);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [navigate, user?.id]);

  const fetchMessages = async (userId: string) => {
    const [inboxData, sentData] = await Promise.all([
      supabase
        .from("messages")
        .select(`
          *,
          from_profile:from_user_id(name),
          to_profile:to_user_id(name)
        `)
        .eq("to_user_id", userId)
        .order("created_at", { ascending: false }),
      supabase
        .from("messages")
        .select(`
          *,
          from_profile:from_user_id(name),
          to_profile:to_user_id(name)
        `)
        .eq("from_user_id", userId)
        .order("created_at", { ascending: false })
    ]);

    if (inboxData.data) setInbox(inboxData.data);
    if (sentData.data) setSent(sentData.data);
  };

  const fetchUsers = async () => {
    const { data } = await supabase
      .from("profiles")
      .select("id, name, email")
      .order("name");
    if (data) setUsers(data);
  };

  const handleSendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setComposing(true);

    const formData = new FormData(e.currentTarget);
    const message = {
      from_user_id: user.id,
      to_user_id: formData.get("to_user_id") as string,
      subject: formData.get("subject") as string,
      body: formData.get("body") as string,
    };

    const { error } = await supabase.from("messages").insert(message);

    if (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({ title: "Message sent!" });
      (e.target as HTMLFormElement).reset();
      await fetchMessages(user.id);
    }
    setComposing(false);
  };

  const markAsRead = async (messageId: string) => {
    await supabase
      .from("messages")
      .update({ read_at: new Date().toISOString() })
      .eq("id", messageId);
    await fetchMessages(user.id);
  };

  const unreadCount = inbox.filter(m => !m.read_at).length;

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Messages</h1>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Send className="h-4 w-4 mr-2" />
                New Message
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>Compose Message</DialogTitle>
                <DialogDescription>
                  Send a message to another member or admin
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSendMessage} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="to_user_id">To</Label>
                  <Select name="to_user_id" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select recipient" />
                    </SelectTrigger>
                    <SelectContent>
                      {users.filter(u => u.id !== user.id).map(u => (
                        <SelectItem key={u.id} value={u.id}>
                          {u.name} ({u.email})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="body">Message</Label>
                  <Textarea id="body" name="body" rows={6} required />
                </div>
                <Button type="submit" disabled={composing}>
                  {composing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</> : "Send Message"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="inbox">
          <TabsList className="mb-6">
            <TabsTrigger value="inbox" className="relative">
              <Inbox className="h-4 w-4 mr-2" />
              Inbox
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-2 h-5 w-5 rounded-full p-0 text-xs">
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="sent">
              <Send className="h-4 w-4 mr-2" />
              Sent
            </TabsTrigger>
          </TabsList>

          <TabsContent value="inbox">
            {inbox.length === 0 ? (
              <Card>
                <CardContent className="py-16 text-center">
                  <Mail className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No messages in your inbox</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {inbox.map((message) => (
                  <Card
                    key={message.id}
                    className={`cursor-pointer hover:shadow-md transition-shadow ${!message.read_at ? 'border-l-4 border-l-primary' : ''}`}
                    onClick={() => {
                      setSelectedMessage(message);
                      if (!message.read_at) markAsRead(message.id);
                    }}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg flex items-center gap-2">
                            {message.subject}
                            {!message.read_at && <Badge variant="secondary">New</Badge>}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            From: {message.from_profile?.name}
                            <Clock className="h-3 w-3" />
                            {new Date(message.created_at).toLocaleDateString()}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    {selectedMessage?.id === message.id && (
                      <CardContent>
                        <p className="whitespace-pre-wrap">{message.body}</p>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="sent">
            {sent.length === 0 ? (
              <Card>
                <CardContent className="py-16 text-center">
                  <Send className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No sent messages</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {sent.map((message) => (
                  <Card
                    key={message.id}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setSelectedMessage(selectedMessage?.id === message.id ? null : message)}
                  >
                    <CardHeader>
                      <CardTitle className="text-lg">{message.subject}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        To: {message.to_profile?.name}
                        <Clock className="h-3 w-3" />
                        {new Date(message.created_at).toLocaleDateString()}
                      </CardDescription>
                    </CardHeader>
                    {selectedMessage?.id === message.id && (
                      <CardContent>
                        <p className="whitespace-pre-wrap">{message.body}</p>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Messages;