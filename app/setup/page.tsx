"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Upload, Settings, FileDown } from "lucide-react"
import Link from "next/link"

type SetupMode = "manual" | "clone" | null

export default function SetupPage() {
  const [mode, setMode] = useState<SetupMode>(null)
  const [basePdf, setBasePdf] = useState<File | null>(null)
  const [samplePdf, setSamplePdf] = useState<File | null>(null)
  const [config, setConfig] = useState({
    mcq: 0,
    saq: 0,
    laq: 0,
    assignment: 0,
    difficulty: "medium",
    language: "English",
    cognitiveLevel: "understanding",
    customInstructions: "",
    timePeriod: 60,
    giveHints: false,
  })
  const router = useRouter()

  const handleBasePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setBasePdf(e.target.files[0])
    }
  }

  const handleSamplePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSamplePdf(e.target.files[0])
    }
  }

  const handleProceed = () => {
    if (!basePdf) {
      alert("Please upload the base PDF")
      return
    }

    if (mode === "clone" && !samplePdf) {
      alert("Please upload the sample question paper PDF")
      return
    }

    if (mode === "manual") {
      const total = config.mcq + config.saq + config.laq + config.assignment
      if (total === 0) {
        alert("Please select at least one question type")
        return
      }
    }

    // Store config in session storage and proceed
    sessionStorage.setItem(
      "testConfig",
      JSON.stringify({
        mode,
        basePdfName: basePdf?.name,
        samplePdfName: samplePdf?.name,
        ...config,
      }),
    )
    router.push("/test")
  }

  if (!mode) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
        <nav className="border-b border-slate-200 dark:border-slate-800 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Dashboard</span>
            </Link>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-300 bg-clip-text text-transparent">
              Create Your Exam
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Choose how you want to set up your exam questions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card
              onClick={() => setMode("manual")}
              className="p-8 border-2 border-blue-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer transition-all hover:shadow-lg hover:shadow-blue-200/50 dark:hover:shadow-blue-900/30 group"
            >
              <Settings className="w-12 h-12 mb-4 text-blue-500 group-hover:scale-110 transition-transform" />
              <h2 className="text-2xl font-bold mb-3">Manual Setup</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Create a custom exam by selecting the number of questions, difficulty level, language, and other
                settings
              </p>
              <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                <p>✓ Choose question types and quantities</p>
                <p>✓ Select difficulty and language</p>
                <p>✓ Set cognitive levels</p>
                <p>✓ Configure exam duration</p>
              </div>
            </Card>

            <Card
              onClick={() => setMode("clone")}
              className="p-8 border-2 border-blue-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer transition-all hover:shadow-lg hover:shadow-blue-200/50 dark:hover:shadow-blue-900/30 group"
            >
              <FileDown className="w-12 h-12 mb-4 text-blue-500 group-hover:scale-110 transition-transform" />
              <h2 className="text-2xl font-bold mb-3">Clone Question Paper</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Upload an existing question paper to use as a template for generating similar exams
              </p>
              <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                <p>✓ Upload reference question paper</p>
                <p>✓ Copy question structure</p>
                <p>✓ Random question count</p>
                <p>✓ Customize as needed</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
      <nav className="border-b border-slate-200 dark:border-slate-800 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <button onClick={() => setMode(null)} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
          <h1 className="text-xl font-bold">{mode === "manual" ? "Manual Setup" : "Clone Question Paper"}</h1>
          <div className="w-10"></div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="p-8 border-blue-200 dark:border-slate-700 shadow-lg">
          <div className="space-y-8">
            <div>
              <label className="block text-sm font-medium mb-3">
                Upload Base PDF <span className="text-red-500">*</span>
              </label>
              <div className="border-2 border-dashed border-blue-300 dark:border-slate-600 rounded-lg p-8 text-center hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-pointer">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleBasePdfChange}
                  className="hidden"
                  id="base-pdf-upload"
                />
                <label htmlFor="base-pdf-upload" className="cursor-pointer block">
                  <Upload className="w-12 h-12 mx-auto mb-3 text-blue-500" />
                  <p className="font-medium">{basePdf ? basePdf.name : "Click to upload or drag and drop"}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">PDF files only</p>
                </label>
              </div>
            </div>

            {mode === "clone" && (
              <>
                <div className="border-t border-slate-200 dark:border-slate-700"></div>
                <div>
                  <label className="block text-sm font-medium mb-3">
                    Upload Sample Question Paper <span className="text-red-500">*</span>
                  </label>
                  <div className="border-2 border-dashed border-blue-300 dark:border-slate-600 rounded-lg p-8 text-center hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-pointer">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleSamplePdfChange}
                      className="hidden"
                      id="sample-pdf-upload"
                    />
                    <label htmlFor="sample-pdf-upload" className="cursor-pointer block">
                      <FileDown className="w-12 h-12 mx-auto mb-3 text-blue-500" />
                      <p className="font-medium">{samplePdf ? samplePdf.name : "Click to upload or drag and drop"}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">PDF files only</p>
                    </label>
                  </div>
                </div>
              </>
            )}

            {mode === "manual" && (
              <>
                <div className="border-t border-slate-200 dark:border-slate-700"></div>

                {/* Manual Setup Form */}
                <div>
                  <h2 className="text-xl font-bold mb-6">Question Types & Count</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { key: "mcq", label: "MCQ" },
                      { key: "saq", label: "SAQ" },
                      { key: "laq", label: "LAQ" },
                      { key: "assignment", label: "Assignment" },
                    ].map((type) => (
                      <div key={type.key} className="space-y-2">
                        <label className="block text-sm font-medium">{type.label}</label>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setConfig({
                                ...config,
                                [type.key]: Math.max(0, (config[type.key as keyof typeof config] as number) - 1),
                              })
                            }
                            className="px-2 py-1 rounded bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                          >
                            −
                          </button>
                          <input
                            type="number"
                            value={config[type.key as keyof typeof config] as number}
                            onChange={(e) =>
                              setConfig({
                                ...config,
                                [type.key]: Math.max(0, Number.parseInt(e.target.value) || 0),
                              })
                            }
                            className="w-12 text-center px-2 py-1 border border-blue-200 dark:border-slate-600 rounded bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                          />
                          <button
                            onClick={() =>
                              setConfig({
                                ...config,
                                [type.key]: (config[type.key as keyof typeof config] as number) + 1,
                              })
                            }
                            className="px-2 py-1 rounded bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-700"></div>

                {/* Difficulty & Language */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-3">Difficulty Level</label>
                    <select
                      value={config.difficulty}
                      onChange={(e) => setConfig({ ...config, difficulty: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-blue-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      <option value="very-easy">Very Easy</option>
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                      <option value="very-hard">Very Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-3">Language</label>
                    <select
                      value={config.language}
                      onChange={(e) => setConfig({ ...config, language: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-blue-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      <option value="English">English</option>
                      <option value="Hindi">Hindi</option>
                      <option value="Tamil">Tamil</option>
                      <option value="Telugu">Telugu</option>
                      <option value="Kannada">Kannada</option>
                      <option value="Malayalam">Malayalam</option>
                    </select>
                  </div>
                </div>

                {/* Cognitive Level & Time */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-3">Cognitive Level</label>
                    <select
                      value={config.cognitiveLevel}
                      onChange={(e) => setConfig({ ...config, cognitiveLevel: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-blue-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      <option value="remembering">Remembering</option>
                      <option value="understanding">Understanding</option>
                      <option value="application">Application Based</option>
                      <option value="creativity">Creativity</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-3">Time Period (minutes)</label>
                    <input
                      type="number"
                      value={config.timePeriod}
                      onChange={(e) =>
                        setConfig({ ...config, timePeriod: Math.max(1, Number.parseInt(e.target.value) || 1) })
                      }
                      className="w-full px-4 py-2 rounded-lg border border-blue-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                </div>

                {/* Custom Instructions */}
                <div>
                  <label className="block text-sm font-medium mb-3">Custom Instructions</label>
                  <textarea
                    value={config.customInstructions}
                    onChange={(e) => setConfig({ ...config, customInstructions: e.target.value })}
                    placeholder="Add any custom instructions for the exam..."
                    className="w-full px-4 py-3 rounded-lg border border-blue-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-24"
                  />
                </div>

                {/* Give Hints */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.giveHints}
                    onChange={(e) => setConfig({ ...config, giveHints: e.target.checked })}
                    className="w-4 h-4 rounded border-blue-200 dark:border-slate-600 accent-blue-500"
                  />
                  <span className="font-medium">Provide hints during exam</span>
                </label>
              </>
            )}

            {mode === "clone" && (
              <>
                <div className="border-t border-slate-200 dark:border-slate-700"></div>

                {/* Clone Mode Settings */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-3">Difficulty Level</label>
                    <select
                      value={config.difficulty}
                      onChange={(e) => setConfig({ ...config, difficulty: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-blue-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      <option value="very-easy">Very Easy</option>
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                      <option value="very-hard">Very Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-3">Language</label>
                    <select
                      value={config.language}
                      onChange={(e) => setConfig({ ...config, language: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-blue-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      <option value="English">English</option>
                      <option value="Hindi">Hindi</option>
                      <option value="Tamil">Tamil</option>
                      <option value="Telugu">Telugu</option>
                      <option value="Kannada">Kannada</option>
                      <option value="Malayalam">Malayalam</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-3">Cognitive Level</label>
                    <select
                      value={config.cognitiveLevel}
                      onChange={(e) => setConfig({ ...config, cognitiveLevel: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-blue-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      <option value="remembering">Remembering</option>
                      <option value="understanding">Understanding</option>
                      <option value="application">Application Based</option>
                      <option value="creativity">Creativity</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-3">Time Period (minutes)</label>
                    <input
                      type="number"
                      value={config.timePeriod}
                      onChange={(e) =>
                        setConfig({ ...config, timePeriod: Math.max(1, Number.parseInt(e.target.value) || 1) })
                      }
                      className="w-full px-4 py-2 rounded-lg border border-blue-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3">Custom Instructions</label>
                  <textarea
                    value={config.customInstructions}
                    onChange={(e) => setConfig({ ...config, customInstructions: e.target.value })}
                    placeholder="Add any custom instructions for the exam..."
                    className="w-full px-4 py-3 rounded-lg border border-blue-200 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-24"
                  />
                </div>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.giveHints}
                    onChange={(e) => setConfig({ ...config, giveHints: e.target.checked })}
                    className="w-4 h-4 rounded border-blue-200 dark:border-slate-600 accent-blue-500"
                  />
                  <span className="font-medium">Provide hints during exam</span>
                </label>
              </>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
              <Button onClick={() => setMode(null)} variant="outline" className="flex-1">
                Back
              </Button>
              <Button onClick={handleProceed} className="flex-1 bg-blue-500 hover:bg-blue-600">
                Proceed to Test
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
