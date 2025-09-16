"use client";

import { ExternalLink, TrendingUp, Target, Tag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

interface QuestionCardProps {
  question: Question;
}

const difficultyColors = {
  EASY: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  MEDIUM:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  HARD: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
};

const companyIcons: Record<string, string> = {
  Google: "🔍",
  Amazon: "📦",
  Microsoft: "🪟",
  Apple: "🍎",
  Meta: "👥",
  Netflix: "🎬",
  Uber: "🚗",
  LinkedIn: "💼",
  Adobe: "🎨",
  Salesforce: "☁️",
  "Goldman Sachs": "🏦",
  Oracle: "🔮",
  IBM: "💻",
  Cisco: "🌐",
  Intel: "🔧",
  Qualcomm: "📱",
  Samsung: "📺",
  PayPal: "💳",
  Tesla: "⚡",
  Nvidia: "🎮",
};

const timePeriodLabels: Record<string, string> = {
  "30days": "30 Days",
  "3months": "3 Months",
  "6months": "6 Months",
  "6months+": "6+ Months",
  all: "All Time",
};

export function QuestionCard({ question }: QuestionCardProps) {
  const difficultyColor = difficultyColors[question.difficulty];
  const companyIcon = companyIcons[question.company] || "🏢";
  const timePeriodLabel =
    timePeriodLabels[question.timePeriod] || question.timePeriod;

  const topicsList = question.topics
    ? question.topics
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t)
    : [];

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{companyIcon}</span>
              <h3 className="font-semibold text-lg text-balance truncate">
                {question.title}
              </h3>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Target className="w-4 h-4" />
                <span>{question.acceptance}% acceptance</span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span>{question.frequency}% frequency</span>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <Badge className={difficultyColor}>{question.difficulty}</Badge>
              <Badge variant="outline" className="capitalize">
                {question.company}
              </Badge>
              <Badge variant="secondary">{timePeriodLabel}</Badge>
            </div>

            {topicsList.length > 0 && (
              <div className="flex items-start gap-2 mb-2">
                <Tag className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                <div className="flex flex-wrap gap-1">
                  {topicsList.slice(0, 4).map((topic, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                  {topicsList.length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{topicsList.length - 4} more
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </div>

          <Button asChild className="shrink-0">
            <a
              href={question.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <span>Solve</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
