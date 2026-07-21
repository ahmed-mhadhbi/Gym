import React from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { clientNav } from "./clientNav";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card, CardDescription, CardTitle } from "../../components/ui/Card";

const matches = [
  { label: "Strength partner", overlap: "Morning schedule", level: "Intermediate", score: "92%" },
  { label: "Fat loss partner", overlap: "Evening schedule", level: "Beginner", score: "88%" },
  { label: "Mobility partner", overlap: "Weekend schedule", level: "All levels", score: "81%" }
];

const ClientPartnersPage: React.FC = () => {
  const [goal, setGoal] = React.useState("Build strength");
  const [level, setLevel] = React.useState("Intermediate");
  const [time, setTime] = React.useState("Morning");
  const [requested, setRequested] = React.useState<string[]>([]);

  return (
    <AppLayout title="Gym Partners" subtitle="Privacy-first training partner matching" navItems={clientNav}>
      <div className="space-y-5">
        <Card className="bg-[#11150e] text-white">
          <Badge variant="info">Privacy first</Badge>
          <h1 className="mt-4 text-3xl font-semibold leading-tight">3 members match your goal and schedule.</h1>
          <p className="mt-3 text-sm text-white/65">Names and contact details stay hidden until both members accept.</p>
        </Card>

        <Card>
          <CardTitle>Match Preferences</CardTitle>
          <CardDescription>Set your goal, level, and preferred training time.</CardDescription>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <SelectField label="Goal" value={goal} onChange={setGoal} options={["Build strength", "Lose fat", "Improve mobility"]} />
            <SelectField label="Level" value={level} onChange={setLevel} options={["Beginner", "Intermediate", "Advanced"]} />
            <SelectField label="Time" value={time} onChange={setTime} options={["Morning", "Afternoon", "Evening", "Weekend"]} />
          </div>
        </Card>

        <div className="space-y-3">
          {matches.map((match) => (
            <Card key={match.label}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle>{match.label}</CardTitle>
                  <CardDescription>{match.overlap}</CardDescription>
                </div>
                <Badge variant="success">{match.score}</Badge>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge>{match.level}</Badge>
                <Badge variant="info">{goal}</Badge>
                <Badge variant="warning">{time}</Badge>
              </div>
              <Button
                className="mt-4 w-full"
                variant={requested.includes(match.label) ? "outline" : "primary"}
                disabled={requested.includes(match.label)}
                onClick={() => setRequested((current) => [...current, match.label])}
              >
                {requested.includes(match.label) ? "Request sent" : "Request match"}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

const SelectField: React.FC<{ label: string; value: string; options: string[]; onChange: (value: string) => void }> = ({
  label,
  value,
  options,
  onChange
}) => (
  <label className="text-sm font-semibold">
    {label}
    <select
      className="mt-2 min-h-11 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  </label>
);

export default ClientPartnersPage;
