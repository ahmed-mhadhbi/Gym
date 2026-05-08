import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";
import { ProgressCard } from "../../components/smart/SmartGymUI";

const rewards = [
  { title: "Free protein shake", cost: 400, status: "80 pts left" },
  { title: "Guest day pass", cost: 650, status: "330 pts left" },
  { title: "Personal trainer consult", cost: 1000, status: "680 pts left" }
];

const badges = ["3 week streak", "Early trainer", "Crowd planner", "14 May visits"];

const ClientRewardsPage: React.FC = () => (
  <AppLayout title="Rewards" subtitle="Loyalty points, streaks, and milestones" navItems={clientNav}>
    <div className="space-y-5">
      <Card className="bg-slate-950 text-white">
        <p className="text-sm text-white/60">Demo fallback</p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <div>
            <h1 className="text-5xl font-semibold leading-none text-primary">320</h1>
            <p className="mt-2 text-white/70">loyalty points</p>
          </div>
          <Badge variant="success">Level 2</Badge>
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-4/5 rounded-full bg-primary" />
        </div>
        <p className="mt-3 text-sm text-white/65">80 points until a free protein shake.</p>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <ProgressCard title="Current Streak" value="3 weeks" description="1 more visit to complete this week." progress={75} tone="accent" />
        <ProgressCard title="Weekly Goal" value="2 / 3" description="Finish one more check-in for a streak boost." progress={66} tone="secondary" />
      </div>

      <Card>
        <CardTitle>Reward List</CardTitle>
        <CardDescription>Motivating member perks. Demo fallback until rewards API exists.</CardDescription>
        <div className="mt-4 space-y-3">
          {rewards.map((reward) => (
            <div key={reward.title} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-muted/30 p-4">
              <div>
                <p className="font-semibold">{reward.title}</p>
                <p className="text-sm text-mutedForeground">{reward.cost} points</p>
              </div>
              <Badge variant="info">{reward.status}</Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardTitle>Badges</CardTitle>
        <CardDescription>Small wins that make members want to come back.</CardDescription>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {badges.map((badge) => (
            <div key={badge} className="rounded-2xl border border-border bg-card p-4 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                {badge.slice(0, 2).toUpperCase()}
              </div>
              <p className="mt-3 text-sm font-semibold">{badge}</p>
            </div>
          ))}
        </div>
      </Card>

      <Button className="w-full">Redeem reward</Button>
    </div>
  </AppLayout>
);

export default ClientRewardsPage;
