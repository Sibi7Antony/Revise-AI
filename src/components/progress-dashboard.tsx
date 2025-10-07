import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import {
  TrendingUp,
  Target,
  Clock,
  Brain,
  Award,
  BookOpen,
} from "lucide-react";

export function ProgressDashboard() {
  // Mock progress data
  const overallStats = {
    totalQuizzes: 15,
    averageScore: 78,
    timeSpent: 12.5,
    streak: 5,
  };

  const subjectProgress = [
    { subject: "Motion", completed: 8, total: 10, score: 85 },
    { subject: "Forces", completed: 5, total: 8, score: 72 },
    { subject: "Energy", completed: 3, total: 6, score: 91 },
    { subject: "Waves", completed: 1, total: 4, score: 65 },
  ];

  const weeklyProgress = [
    { day: "Mon", quizzes: 2, score: 85 },
    { day: "Tue", quizzes: 1, score: 78 },
    { day: "Wed", quizzes: 3, score: 92 },
    { day: "Thu", quizzes: 2, score: 76 },
    { day: "Fri", quizzes: 1, score: 88 },
    { day: "Sat", quizzes: 0, score: 0 },
    { day: "Sun", quizzes: 2, score: 82 },
  ];

  const recentQuizzes = [
    {
      id: "1",
      topic: "Motion in Straight Line",
      score: 85,
      date: "2024-10-06",
      type: "MCQ",
    },
    {
      id: "2",
      topic: "Displacement vs Distance",
      score: 92,
      date: "2024-10-05",
      type: "Mixed",
    },
    {
      id: "3",
      topic: "Velocity and Acceleration",
      score: 78,
      date: "2024-10-04",
      type: "SAQ",
    },
    {
      id: "4",
      topic: "Kinematics Equations",
      score: 88,
      date: "2024-10-03",
      type: "MCQ",
    },
  ];

  const strengths = [
    "Kinematics",
    "Basic Concepts",
    "Problem Solving",
  ];
  const weaknesses = [
    "Graph Interpretation",
    "Complex Calculations",
    "Application Problems",
  ];

  return (
    <div className="h-full overflow-auto p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-2">Progress Dashboard</h1>
          <p className="text-muted-foreground">
            Track your learning journey and identify areas for
            improvement
          </p>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Total Quizzes
                  </p>
                  <p className="text-2xl">
                    {overallStats.totalQuizzes}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Average Score
                  </p>
                  <p className="text-2xl">
                    {overallStats.averageScore}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Study Time
                  </p>
                  <p className="text-2xl">
                    {overallStats.timeSpent}h
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Current Streak
                  </p>
                  <p className="text-2xl">
                    {overallStats.streak} days
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Subject Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Subject Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {subjectProgress.map((subject) => (
                  <div key={subject.subject}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">
                        {subject.subject}
                      </span>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="secondary"
                          className="text-xs"
                        >
                          {subject.score}%
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {subject.completed}/{subject.total}
                        </span>
                      </div>
                    </div>
                    <Progress
                      value={
                        (subject.completed / subject.total) *
                        100
                      }
                      className="h-2"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Weekly Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Weekly Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={weeklyProgress}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="quizzes" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Quizzes */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Quiz Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentQuizzes.map((quiz) => (
                  <div
                    key={quiz.id}
                    className="flex items-center justify-between p-3 border rounded"
                  >
                    <div className="flex-1">
                      <p className="text-sm">{quiz.topic}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge
                          variant="outline"
                          className="text-xs"
                        >
                          {quiz.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(
                            quiz.date,
                          ).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant={
                        quiz.score >= 80
                          ? "default"
                          : quiz.score >= 60
                            ? "secondary"
                            : "destructive"
                      }
                      className="ml-3"
                    >
                      {quiz.score}%
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Strengths & Weaknesses */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="text-sm mb-2 text-green-600">
                  Strengths
                </h4>
                <div className="space-y-1">
                  {strengths.map((strength, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="mr-1 mb-1 text-xs"
                    >
                      {strength}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm mb-2 text-orange-600">
                  Areas to Improve
                </h4>
                <div className="space-y-1">
                  {weaknesses.map((weakness, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="mr-1 mb-1 text-xs"
                    >
                      {weakness}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground">
                  Focus on graph interpretation and complex
                  calculations to improve your overall
                  performance.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Score Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Score Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={weeklyProgress.filter(
                  (d) => d.quizzes > 0,
                )}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: "#10b981" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}