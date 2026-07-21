import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from "recharts";
import { Card, CardTitle, CardDescription } from "../ui/Card";

interface ChartCardProps {
  title: string;
  description: string;
  data: { label: string; value: number }[];
  type?: "line" | "bar";
  color?: string;
}

export const ChartCard: React.FC<ChartCardProps> = ({ title, description, data, type = "line", color = "#9fdc2d" }) => (
  <Card className="space-y-4">
    <div>
      <CardTitle>{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </div>
    <div className="h-56" role="img" aria-label={`${title}: ${description}`}>
      <ResponsiveContainer width="100%" height="100%">
        {type === "line" ? (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="label" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ background: "#11150e", borderRadius: 14, border: "1px solid rgba(255,255,255,.1)", color: "#fff" }} />
            <Line type="monotone" dataKey="value" stroke={color} strokeWidth={3} dot={false} />
          </LineChart>
        ) : (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="label" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ background: "#11150e", borderRadius: 14, border: "1px solid rgba(255,255,255,.1)", color: "#fff" }} />
            <Bar dataKey="value" fill={color} radius={[8, 8, 0, 0]} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  </Card>
);
