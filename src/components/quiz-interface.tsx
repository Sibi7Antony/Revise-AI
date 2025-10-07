import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Brain, Clock, RefreshCw, CheckCircle, XCircle, FileText, Play } from 'lucide-react';

interface Question {
  id: string;
  type: 'mcq' | 'saq' | 'laq';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  source: { page: number; chapter: string };
}

interface QuizAttempt {
  questionId: string;
  answer: string;
  isCorrect: boolean;
  timeSpent: number;
}

interface QuizInterfaceProps {
  selectedPdf: string | null;
}

export function QuizInterface({ selectedPdf }: QuizInterfaceProps) {
  const [quizState, setQuizState] = useState<'setup' | 'active' | 'results'>('setup');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [quizSettings, setQuizSettings] = useState({
    questionCount: 10,
    types: ['mcq', 'saq'] as Array<'mcq' | 'saq' | 'laq'>,
    difficulty: 'medium' as 'easy' | 'medium' | 'hard'
  });

  // Mock quiz questions
  const questions: Question[] = [
    {
      id: '1',
      type: 'mcq',
      question: 'What is the SI unit of displacement?',
      options: ['Meter (m)', 'Kilometer (km)', 'Centimeter (cm)', 'Millimeter (mm)'],
      correctAnswer: 'Meter (m)',
      explanation: 'Displacement is measured in meters (m), which is the SI base unit for length.',
      source: { page: 34, chapter: 'Motion in a Straight Line' }
    },
    {
      id: '2',
      type: 'mcq',
      question: 'If a car travels 100m north and then 60m south, what is its displacement?',
      options: ['160m north', '40m north', '160m', '40m'],
      correctAnswer: '40m north',
      explanation: 'Displacement = Final position - Initial position = (100m - 60m) north = 40m north',
      source: { page: 35, chapter: 'Motion in a Straight Line' }
    },
    {
      id: '3',
      type: 'saq',
      question: 'Define velocity and explain how it differs from speed.',
      correctAnswer: 'Velocity is the rate of change of displacement with time, including direction. Speed is the rate of change of distance with time, without direction.',
      explanation: 'Velocity is a vector quantity (has magnitude and direction) while speed is a scalar quantity (only magnitude).',
      source: { page: 36, chapter: 'Motion in a Straight Line' }
    }
  ];

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const generateQuiz = () => {
    setQuizState('active');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowExplanation(false);
    setTimeLeft(600);
  };

  const handleAnswer = (answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: answer
    }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowExplanation(false);
    } else {
      setQuizState('results');
    }
  };

  const calculateResults = () => {
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return { correct, total: questions.length, percentage: (correct / questions.length) * 100 };
  };

  if (!selectedPdf) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center max-w-md">
          <Brain className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="mb-2">No PDF Selected</h2>
          <p className="text-muted-foreground mb-4">
            Select a PDF from Settings to generate AI-powered quizzes.
          </p>
        </div>
      </div>
    );
  }

  if (quizState === 'setup') {
    return (
      <div className="h-full p-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <h1 className="mb-2">Generate Quiz</h1>
            <p className="text-muted-foreground">
              Create an AI-powered quiz from your selected PDF
            </p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Source Material
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary" className="gap-2">
                <FileText className="w-4 h-4" />
                {selectedPdf}
              </Badge>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Quiz Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Number of Questions</Label>
                <RadioGroup
                  value={quizSettings.questionCount.toString()}
                  onValueChange={(value) => setQuizSettings(prev => ({ ...prev, questionCount: parseInt(value) }))}
                  className="flex gap-4 mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="5" id="q5" />
                    <Label htmlFor="q5">5 Questions</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="10" id="q10" />
                    <Label htmlFor="q10">10 Questions</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="20" id="q20" />
                    <Label htmlFor="q20">20 Questions</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label>Question Types</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <Badge variant="secondary" className="justify-center py-2">MCQ</Badge>
                  <Badge variant="secondary" className="justify-center py-2">Short Answer</Badge>
                  <Badge variant="outline" className="justify-center py-2">Long Answer</Badge>
                </div>
              </div>

              <div>
                <Label>Difficulty</Label>
                <RadioGroup
                  value={quizSettings.difficulty}
                  onValueChange={(value: any) => setQuizSettings(prev => ({ ...prev, difficulty: value }))}
                  className="flex gap-4 mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="easy" id="easy" />
                    <Label htmlFor="easy">Easy</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="medium" id="medium" />
                    <Label htmlFor="medium">Medium</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="hard" id="hard" />
                    <Label htmlFor="hard">Hard</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>

          <Button onClick={generateQuiz} size="lg" className="w-full gap-2">
            <Play className="w-5 h-5" />
            Generate & Start Quiz
          </Button>
        </div>
      </div>
    );
  }

  if (quizState === 'results') {
    const results = calculateResults();
    return (
      <div className="h-full p-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="mb-2">Quiz Complete!</h1>
            <p className="text-muted-foreground">
              Here are your results
            </p>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Overall Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-4xl mb-2">{results.percentage.toFixed(0)}%</div>
                <p className="text-muted-foreground">
                  {results.correct} out of {results.total} questions correct
                </p>
                <Progress value={results.percentage} className="mt-4" />
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Question Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {questions.map((question, index) => {
                  const userAnswer = answers[question.id];
                  const isCorrect = userAnswer === question.correctAnswer;
                  
                  return (
                    <div key={question.id} className="flex items-center gap-3 p-3 border rounded">
                      <div className="flex-shrink-0">
                        {isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">Question {index + 1}</p>
                        <p className="text-xs text-muted-foreground">{question.type.toUpperCase()}</p>
                      </div>
                      <Badge variant={isCorrect ? "default" : "destructive"}>
                        {isCorrect ? "Correct" : "Incorrect"}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button onClick={() => setQuizState('setup')} variant="outline" className="flex-1 gap-2">
              <RefreshCw className="w-4 h-4" />
              New Quiz
            </Button>
            <Button onClick={() => window.print()} className="flex-1">
              Save Results
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Active quiz state
  return (
    <div className="h-full flex flex-col">
      {/* Quiz Header */}
      <div className="border-b p-4">
        <div className="flex items-center justify-between mb-2">
          <h2>Quiz: {selectedPdf}</h2>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Progress value={progress} className="flex-1" />
          <span className="text-sm text-muted-foreground">
            {currentQuestionIndex + 1} of {questions.length}
          </span>
        </div>
      </div>

      {/* Question Content */}
      <div className="flex-1 p-6">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="secondary">{currentQuestion.type.toUpperCase()}</Badge>
                <Badge variant="outline">
                  Page {currentQuestion.source.page}
                </Badge>
              </div>
              <CardTitle className="text-lg">{currentQuestion.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentQuestion.type === 'mcq' && currentQuestion.options ? (
                <RadioGroup
                  value={answers[currentQuestion.id] || ''}
                  onValueChange={(value) => handleAnswer(value)}
                >
                  {currentQuestion.options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="flex-1">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              ) : (
                <Textarea
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => handleAnswer(e.target.value)}
                  placeholder="Enter your answer here..."
                  className="min-h-32"
                />
              )}

              {showExplanation && (
                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="pt-4">
                    <h4 className="mb-2">Explanation</h4>
                    <p className="text-sm">{currentQuestion.explanation}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Correct Answer: {currentQuestion.correctAnswer}
                    </p>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          <div className="flex gap-4 mt-6">
            <Button
              variant="outline"
              onClick={() => setShowExplanation(!showExplanation)}
              disabled={!answers[currentQuestion.id]}
            >
              {showExplanation ? 'Hide' : 'Show'} Explanation
            </Button>
            <Button
              onClick={nextQuestion}
              disabled={!answers[currentQuestion.id]}
              className="ml-auto"
            >
              {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}