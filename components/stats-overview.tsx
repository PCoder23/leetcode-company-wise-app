"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Target, Zap, BarChart3 } from "lucide-react";

interface Question {
  id: string;
  title: string;
  acceptance: number;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  frequency: number;
  link: string;
  topics: string;
  company: string;
  timePeriod: string;
}

interface StatsOverviewProps {
  questions: Question[];
}

export function StatsOverview({ questions }: StatsOverviewProps) {
  const totalQuestions = questions.length;
  const avgAcceptance =
    questions.length > 0
      ? Math.round(
          questions.reduce((sum, q) => sum + q.acceptance, 0) / questions.length
        )
      : 0;
  const avgFrequency =
    questions.length > 0
      ? Math.round(
          questions.reduce((sum, q) => sum + q.frequency, 0) / questions.length
        )
      : 0;

  const difficultyBreakdown = questions.reduce((acc, q) => {
    acc[q.difficulty] = (acc[q.difficulty] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Questions</CardTitle>
          <BarChart3 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalQuestions}</div>
          <p className="text-xs text-muted-foreground">Available problems</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Acceptance</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{avgAcceptance}%</div>
          <p className="text-xs text-muted-foreground">Success rate</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Frequency</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{avgFrequency}%</div>
          <p className="text-xs text-muted-foreground">Interview frequency</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Difficulty Mix</CardTitle>
          <Zap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="flex gap-1 mb-2">
            {Object.entries(difficultyBreakdown).map(([difficulty, count]) => (
              <Badge
                key={difficulty}
                variant="secondary"
                className="text-xs px-1 py-0"
              >
                {difficulty.charAt(0)}: {count}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">Problem distribution</p>
        </CardContent>
      </Card>
    </div>
  );
}
