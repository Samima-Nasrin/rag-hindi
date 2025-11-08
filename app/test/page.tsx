"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Clock, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

type Question = {
  id: number
  number: string
  type: string
  marks: number
}

export default function TestPage() {
  const [config, setConfig] = useState<any>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [timeLeft, setTimeLeft] = useState(3600)
  const [submitted, setSubmitted] = useState(false)
  const [studentName, setStudentName] = useState("")
  const [showNameInput, setShowNameInput] = useState(true)
  const [results, setResults] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const configStr = sessionStorage.getItem("testConfig")
    if (configStr) {
      const parsedConfig = JSON.parse(configStr)
      setConfig(parsedConfig)

      // Generate questions based on config
      const generatedQuestions: Question[] = []
      let questionNum = 1
      let questionCount = 1

      if (parsedConfig.mode === "manual") {
        if (parsedConfig.mcq > 0) {
          for (let i = 0; i < parsedConfig.mcq; i++) {
            generatedQuestions.push({
              id: questionNum,
              number: `Question ${questionCount}`,
              type: "MCQ",
              marks: 1,
            })
            questionNum++
            questionCount++
          }
        }
        if (parsedConfig.saq > 0) {
          for (let i = 0; i < parsedConfig.saq; i++) {
            generatedQuestions.push({
              id: questionNum,
              number: `Question ${questionCount}`,
              type: "SAQ",
              marks: 2,
            })
            questionNum++
            questionCount++
          }
        }
        if (parsedConfig.laq > 0) {
          for (let i = 0; i < parsedConfig.laq; i++) {
            generatedQuestions.push({
              id: questionNum,
              number: `Question ${questionCount}`,
              type: "LAQ",
              marks: 5,
            })
            questionNum++
            questionCount++
          }
        }
        if (parsedConfig.assignment > 0) {
          for (let i = 0; i < parsedConfig.assignment; i++) {
            generatedQuestions.push({
              id: questionNum,
              number: `Question ${questionCount}`,
              type: "Assignment",
              marks: 10,
            })
            questionNum++
            questionCount++
          }
        }
      } else if (parsedConfig.mode === "clone") {
        const randomQuestionCount = Math.floor(Math.random() * 6) + 3
        const questionTypes = ["MCQ", "SAQ", "LAQ", "Assignment"]

        for (let i = 0; i < randomQuestionCount; i++) {
          const randomType = questionTypes[Math.floor(Math.random() * questionTypes.length)]
          const marks = randomType === "MCQ" ? 1 : randomType === "SAQ" ? 2 : randomType === "LAQ" ? 5 : 10

          generatedQuestions.push({
            id: i + 1,
            number: `Question ${i + 1}`,
            type: randomType,
            marks: marks,
          })
        }
      }

      setQuestions(generatedQuestions)
      setTimeLeft(parsedConfig.timePeriod * 60)
    }
  }, [])

  useEffect(() => {
    if (!showNameInput && timeLeft > 0 && !submitted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [timeLeft, showNameInput, submitted])

  const handleStartExam = () => {
    if (!studentName.trim()) {
      alert("Please enter your name")
      return
    }
    setShowNameInput(false)
  }

  const handleAnswerChange = (answer: string) => {
    setAnswers({
      ...answers,
      [currentQuestion]: answer,
    })
  }

  const handleSubmit = () => {
    if (!confirm("Are you sure you want to submit?")) return

    // Generate random results
    const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0)
    const marksObtained = Math.floor(Math.random() * totalMarks)
    const percentage = (marksObtained / totalMarks) * 100
    const grade =
      percentage >= 90 ? "A+" : percentage >= 80 ? "A" : percentage >= 70 ? "B+" : percentage >= 60 ? "B" : "C"

    setResults({
      studentName,
      totalMarks,
      marksObtained,
      percentage: percentage.toFixed(1),
      grade,
      totalQuestions: questions.length,
      timeTaken: Math.floor((config.timePeriod * 60 - timeLeft) / 60),
    })
    setSubmitted(true)
  }

  if (!config) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center transition-colors duration-300">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (showNameInput) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center p-4 transition-colors duration-300">
        <Card className="w-full max-w-md p-8 border-blue-200 dark:border-slate-700 shadow-lg">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
            Start Exam
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mb-6">Enter your name to begin</p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Your Name</label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-2 rounded-lg border border-blue-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                onKeyPress={(e) => e.key === "Enter" && handleStartExam()}
              />
            </div>

            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800">
              <p className="font-semibold text-sm mb-3">Exam Details:</p>
              <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <p>Total Questions: {questions.length}</p>
                <p>Total Marks: {questions.reduce((sum, q) => sum + q.marks, 0)}</p>
                <p>Duration: {config.timePeriod} minutes</p>
              </div>
            </div>

            <Button onClick={handleStartExam} className="w-full bg-blue-500 hover:bg-blue-600 h-10">
              Start Exam
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  if (submitted && results) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center p-4 transition-colors duration-300">
        <Card className="w-full max-w-md p-8 border-blue-200 dark:border-slate-700 text-center shadow-lg">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">✓</span>
          </div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
            Submitted!
          </h1>

          <div className="space-y-4 my-8">
            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-1">Your Score</p>
              <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">{results.percentage}%</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <p className="text-xs text-slate-600 dark:text-slate-400">Grade</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{results.grade}</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <p className="text-xs text-slate-600 dark:text-slate-400">Marks</p>
                <p className="text-lg font-bold">
                  {results.marksObtained}/{results.totalMarks}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-slate-600 dark:text-slate-400">Questions</p>
                <p className="font-bold">{results.totalQuestions}</p>
              </div>
              <div>
                <p className="text-slate-600 dark:text-slate-400">Time Taken</p>
                <p className="font-bold">{results.timeTaken} min</p>
              </div>
            </div>
          </div>

          <Link href="/dashboard" className="block">
            <Button className="w-full bg-blue-500 hover:bg-blue-600">Back to Dashboard</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const MCQ_OPTIONS = ["A", "B", "C", "D"]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 backdrop-blur-sm sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-bold text-lg">{studentName}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Question {currentQuestion + 1} of {questions.length}
              </p>
            </div>
            <div className="flex items-center gap-2 text-lg font-bold text-blue-600 dark:text-blue-400">
              <Clock className="w-5 h-5" />
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-8 border-blue-200 dark:border-slate-700 mb-8 shadow-lg">
          <h3 className="text-2xl font-bold mb-8">
            {question.number} ({question.type} - {question.marks} marks)
          </h3>

          {question.type === "MCQ" && (
            <div className="space-y-3">
              {MCQ_OPTIONS.map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-4 p-4 rounded-lg border-2 border-blue-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer transition-all hover:bg-blue-50 dark:hover:bg-blue-900/10"
                >
                  <input
                    type="radio"
                    name={`question-${currentQuestion}`}
                    value={option}
                    checked={answers[currentQuestion] === option}
                    onChange={(e) => handleAnswerChange(e.target.value)}
                    className="w-5 h-5 accent-blue-500"
                  />
                  <span className="font-medium text-lg">{option}</span>
                </label>
              ))}
            </div>
          )}

          {(question.type === "SAQ" || question.type === "LAQ") && (
            <textarea
              value={answers[currentQuestion] || ""}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent min-h-40 text-base resize-none"
            />
          )}

          {question.type === "Assignment" && (
            <textarea
              value={answers[currentQuestion] || ""}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder="Complete your assignment here..."
              className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent min-h-64 text-base resize-none"
            />
          )}
        </Card>

        {/* Question Navigator */}
        <Card className="p-6 border-blue-200 dark:border-slate-700 mb-8 shadow-lg">
          <p className="text-sm font-medium mb-4">Question Navigator</p>
          <div className="flex flex-wrap gap-2">
            {questions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentQuestion(idx)}
                className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                  idx === currentQuestion
                    ? "bg-blue-500 text-white scale-110 shadow-lg shadow-blue-200 dark:shadow-blue-900"
                    : answers[idx]
                      ? "bg-green-500 text-white hover:scale-105"
                      : "bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600"
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </Card>

        {/* Navigation & Submit */}
        <div className="flex justify-between items-center gap-4">
          <Button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            variant="outline"
            className="gap-2"
            size="lg"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>

          <Button onClick={handleSubmit} className="bg-blue-500 hover:bg-blue-600 text-white font-bold" size="lg">
            Submit Exam
          </Button>

          <Button
            onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
            disabled={currentQuestion === questions.length - 1}
            className="gap-2"
            size="lg"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
