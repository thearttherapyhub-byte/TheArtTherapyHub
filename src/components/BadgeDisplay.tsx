import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BadgeDisplayProps {
  userId?: string;
  limit?: number;
}

export const BadgeDisplay = ({ userId, limit }: BadgeDisplayProps) => {
  const [badges, setBadges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      fetchUserBadges(userId);
    }
  }, [userId]);

  const fetchUserBadges = async (uid: string) => {
    const { data } = await supabase
      .from("user_badges")
      .select(`
        *,
        badges:badge_id (code, name, description, icon)
      `)
      .eq("user_id", uid)
      .order("earned_at", { ascending: false });

    if (data) {
      const userBadges = limit ? data.slice(0, limit) : data;
      setBadges(userBadges);
    }
    setLoading(false);
  };

  if (loading || !userId) return null;
  if (badges.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Badges Earned</CardTitle>
        <CardDescription>Your achievements and milestones</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {badges.map((userBadge) => (
            <div
              key={userBadge.id}
              className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="text-3xl mb-2">{userBadge.badges.icon}</div>
              <p className="font-semibold text-sm">{userBadge.badges.name}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {userBadge.badges.description}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {new Date(userBadge.earned_at).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};