"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Copy, Sun, Moon, Sparkles } from "lucide-react"

const aiModelsByCategory = {
  "Conversational & Creative Text AI": [
    { value: "chatgpt", label: "ChatGPT", hint: "Logical reasoning, coding, creative writing" },
    { value: "claude", label: "Claude", hint: "Long documents, nuance, human tone" },
    { value: "gemini", label: "Gemini", hint: "Multimodal and Workspace-style tasks" },
  ],
  "Search & Research AI": [
    { value: "perplexity", label: "Perplexity AI", hint: "Live answers with citations" },
    { value: "grok", label: "Grok", hint: "Real-time X/Twitter-aware research" },
    { value: "copilot", label: "Microsoft Copilot", hint: "Bing-backed cited information" },
  ],
  "Image Generation AI": [
    { value: "midjourney", label: "Midjourney", hint: "Artistic, cinematic, photorealistic visuals" },
    { value: "dalle3", label: "DALL-E 3", hint: "Complex instruction following and readable text" },
    { value: "stable-diffusion", label: "Stable Diffusion", hint: "Open-source control and customization" },
  ],
  "Specialized & Analytical AI": [
    { value: "github-copilot", label: "GitHub Copilot", hint: "IDE coding and debugging" },
    { value: "tableau-ai", label: "Tableau Pulse/AI", hint: "Structured data trends and visualization" },
    { value: "deepl", label: "DeepL", hint: "High-quality translation" },
  ],
}

const categoryNames = Object.keys(aiModelsByCategory) as Array<keyof typeof aiModelsByCategory>

export function MainContent() {
  const [goal, setGoal] = useState("Write a blog post about productivity tips for remote workers.")
  const [aiCategory, setAiCategory] = useState<keyof typeof aiModelsByCategory>("Conversational & Creative Text AI")
  const [model, setModel] = useState("chatgpt")
  const [goalType, setGoalType] = useState("Create")
  const [outputType, setOutputType] = useState("Blog Post")
  const [expectedFormat, setExpectedFormat] = useState("Structured sections")
  const [promptStrength, setPromptStrength] = useState("Expert")
  const [tone, setTone] = useState("Professional")
  const [targetAudience, setTargetAudience] = useState("Remote workers")
  const [language, setLanguage] = useState("English")
  const [keyPoints, setKeyPoints] = useState("- Time management\n- Focus and motivation\n- Tools and techniques\n- Work-life balance")
  const [goodExample, setGoodExample] = useState("")
  const [mustAvoid, setMustAvoid] = useState("Generic advice, long introductions, and vague tips.")
  const [additionalContext, setAdditionalContext] = useState("")
  const [askClarifyingQuestions, setAskClarifyingQuestions] = useState(true)

  const [generatedPrompt, setGeneratedPrompt] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    setIsDarkMode(document.documentElement.classList.contains("dark"))
  }, [])

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark")
      setIsDarkMode(false)
    } else {
      document.documentElement.classList.add("dark")
      setIsDarkMode(true)
    }
  }

  const handleGenerate = async () => {
    if (!goal.trim()) {
      setGeneratedPrompt("Please describe your goal first so the prompt can match what you need.")
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          goal,
          aiCategory,
          model,
          goalType,
          outputType,
          expectedFormat,
          promptStrength,
          tone,
          targetAudience,
          language,
          keyPoints,
          goodExample,
          mustAvoid,
          additionalContext,
          askClarifyingQuestions,
        })
      })
      const data = await response.json()
      if (response.ok && data.prompt) {
        setGeneratedPrompt(data.prompt)
      } else if (data.error) {
        setGeneratedPrompt(data.error)
      } else {
        setGeneratedPrompt("Failed to generate prompt.")
      }
    } catch (e) {
      console.error(e)
      setGeneratedPrompt("Error connecting to the API.")
    }
    setIsLoading(false)
  }

  const handleCopy = () => {
    if (generatedPrompt) {
      navigator.clipboard.writeText(generatedPrompt)
    }
  }

  const handleNewPrompt = () => {
    setGoal("")
    setAiCategory("Conversational & Creative Text AI")
    setModel("chatgpt")
    setGoalType("Create")
    setOutputType("Blog Post")
    setExpectedFormat("Structured sections")
    setPromptStrength("Expert")
    setTone("Professional")
    setTargetAudience("Remote workers")
    setLanguage("English")
    setKeyPoints("")
    setGoodExample("")
    setMustAvoid("")
    setAdditionalContext("")
    setAskClarifyingQuestions(true)
    setGeneratedPrompt("")
  }

  return (
    <main className="flex-1 flex flex-col h-full overflow-hidden bg-background text-foreground transition-colors duration-200">
      <header className="relative flex items-center justify-between p-6 border-b border-border bg-card transition-colors duration-200 min-h-[100px]">
        <div className="flex-1"></div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <img src="/logo.svg" alt="Promt Studio Logo" className="h-20 object-contain" />
        </div>
        <div className="flex items-center gap-3 flex-1 justify-end">
          <Button variant="outline" size="icon" className="rounded-full bg-card text-foreground border-border hover:bg-muted" onClick={toggleDarkMode}>
            {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
          </Button>
          <Button className="bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-md flex items-center gap-2" onClick={handleNewPrompt}>
            New Prompt <span>+</span>
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-7xl mx-auto flex gap-6 items-start h-full pb-10">
          {/* Left Column - Form */}
          <div className="w-[55%] space-y-6">
            <div className="space-y-2">
              <Label className="font-semibold text-base">1. Describe your goal</Label>
              <p className="text-sm text-muted-foreground">What do you want the AI to do?</p>
              <Textarea 
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="h-24 resize-none bg-card text-card-foreground border-border"
              />
              <div className="text-right text-sm text-muted-foreground">{goal.length}/500</div>
            </div>

            <div className="space-y-2">
              <Label className="font-semibold text-base">2. Select AI type and model</Label>
              <div className="grid grid-cols-2 gap-4">
                <Select
                  value={aiCategory}
                  onValueChange={(value) => {
                    const nextCategory = value as keyof typeof aiModelsByCategory
                    setAiCategory(nextCategory)
                    setModel(aiModelsByCategory[nextCategory][0].value)
                  }}
                >
                  <SelectTrigger className="bg-card text-card-foreground border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {categoryNames.map((category) => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={model} onValueChange={(value) => setModel(value ?? aiModelsByCategory[aiCategory][0].value)}>
                  <SelectTrigger className="bg-card text-card-foreground border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {aiModelsByCategory[aiCategory].map((aiModel) => (
                      <SelectItem key={aiModel.value} value={aiModel.value}>{aiModel.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <p className="text-sm text-muted-foreground">
                {aiModelsByCategory[aiCategory].find((aiModel) => aiModel.value === model)?.hint}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="font-semibold">3. Goal type</Label>
                <Select value={goalType} onValueChange={(value) => setGoalType(value ?? "Create")}>
                  <SelectTrigger className="bg-card text-card-foreground border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Create">Create</SelectItem>
                    <SelectItem value="Improve">Improve</SelectItem>
                    <SelectItem value="Analyze">Analyze</SelectItem>
                    <SelectItem value="Explain">Explain</SelectItem>
                    <SelectItem value="Sell">Sell</SelectItem>
                    <SelectItem value="Code">Code</SelectItem>
                    <SelectItem value="Plan">Plan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-semibold">4. Output type</Label>
                <Select value={outputType} onValueChange={(value) => setOutputType(value ?? "Blog Post")}>
                  <SelectTrigger className="bg-card text-card-foreground border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Blog Post">Blog Post</SelectItem>
                    <SelectItem value="Email">Email</SelectItem>
                    <SelectItem value="Code">Code</SelectItem>
                    <SelectItem value="Summary">Summary</SelectItem>
                    <SelectItem value="Research Answer">Research Answer</SelectItem>
                    <SelectItem value="Image Prompt">Image Prompt</SelectItem>
                    <SelectItem value="Translation">Translation</SelectItem>
                    <SelectItem value="Data Analysis">Data Analysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-semibold">5. Expected format</Label>
                <Select value={expectedFormat} onValueChange={(value) => setExpectedFormat(value ?? "Structured sections")}>
                  <SelectTrigger className="bg-card text-card-foreground border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Structured sections">Structured sections</SelectItem>
                    <SelectItem value="Step-by-step guide">Step-by-step guide</SelectItem>
                    <SelectItem value="Checklist">Checklist</SelectItem>
                    <SelectItem value="Table">Table</SelectItem>
                    <SelectItem value="JSON">JSON</SelectItem>
                    <SelectItem value="Email format">Email format</SelectItem>
                    <SelectItem value="Short bullets">Short bullets</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-semibold">6. Prompt strength</Label>
                <Select value={promptStrength} onValueChange={(value) => setPromptStrength(value ?? "Expert")}>
                  <SelectTrigger className="bg-card text-card-foreground border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Simple">Simple</SelectItem>
                    <SelectItem value="Detailed">Detailed</SelectItem>
                    <SelectItem value="Expert">Expert</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-semibold">7. Tone</Label>
                <Select value={tone} onValueChange={(value) => setTone(value ?? "Professional")}>
                  <SelectTrigger className="bg-card text-card-foreground border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Professional">Professional</SelectItem>
                    <SelectItem value="Casual">Casual</SelectItem>
                    <SelectItem value="Humorous">Humorous</SelectItem>
                    <SelectItem value="Academic">Academic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-semibold">8. Target audience</Label>
                <Select value={targetAudience} onValueChange={(value) => setTargetAudience(value ?? "Remote workers")}>
                  <SelectTrigger className="bg-card text-card-foreground border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Remote workers">Remote workers</SelectItem>
                    <SelectItem value="Developers">Developers</SelectItem>
                    <SelectItem value="Students">Students</SelectItem>
                    <SelectItem value="General Public">General Public</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-semibold">9. Language</Label>
                <Select value={language} onValueChange={(value) => setLanguage(value ?? "English")}>
                  <SelectTrigger className="bg-card text-card-foreground border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Spanish">Spanish</SelectItem>
                    <SelectItem value="French">French</SelectItem>
                    <SelectItem value="German">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-semibold text-base">10. Key points or requirements</Label>
              <p className="text-sm text-muted-foreground">Enter the key points the prompt should include.</p>
              <Textarea 
                value={keyPoints}
                onChange={(e) => setKeyPoints(e.target.value)}
                className="h-32 resize-none bg-card text-card-foreground border-border"
              />
              <div className="text-right text-sm text-muted-foreground">{keyPoints.length}/1000</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="font-semibold text-base">11. Good example</Label>
                <p className="text-sm text-muted-foreground">Paste a sample style, format, or answer you like.</p>
                <Textarea
                  value={goodExample}
                  onChange={(e) => setGoodExample(e.target.value)}
                  placeholder="Example: Start with a hook, use short sections, include practical examples..."
                  className="h-28 resize-none bg-card text-card-foreground border-border"
                />
              </div>
              <div className="space-y-2">
                <Label className="font-semibold text-base">12. Must avoid</Label>
                <p className="text-sm text-muted-foreground">Tell the AI what makes the answer bad.</p>
                <Textarea
                  value={mustAvoid}
                  onChange={(e) => setMustAvoid(e.target.value)}
                  placeholder="Avoid generic advice, fake stats, complicated wording..."
                  className="h-28 resize-none bg-card text-card-foreground border-border"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="font-semibold text-base">13. Additional context (optional)</Label>
              <p className="text-sm text-muted-foreground">Any extra information that can help give better results.</p>
              <Textarea 
                value={additionalContext}
                onChange={(e) => setAdditionalContext(e.target.value)}
                placeholder="Add any extra details..."
                className="h-20 resize-none bg-card text-card-foreground border-border"
              />
              <div className="text-right text-sm text-muted-foreground">{additionalContext.length}/1000</div>
            </div>

            <button
              type="button"
              onClick={() => setAskClarifyingQuestions((value) => !value)}
              className={`flex w-full items-center justify-between rounded-lg border bg-card text-card-foreground border-border px-4 py-3 text-left transition-colors ${askClarifyingQuestions ? "border-primary text-primary" : "border-border text-muted-foreground"}`}
            >
              <span>
                <span className="block font-semibold">Ask clarifying questions when details are missing</span>
                <span className="text-sm text-muted-foreground">This helps the final AI avoid guessing when the request is unclear.</span>
              </span>
              <span className={`rounded-full px-3 py-1 text-sm font-semibold ${askClarifyingQuestions ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                {askClarifyingQuestions ? "On" : "Off"}
              </span>
            </button>

            <Button 
              className="w-full bg-[#111827] hover:bg-primary/90 text-white py-6 text-base rounded-lg"
              onClick={handleGenerate}
              disabled={isLoading}
            >
              <Sparkles className="mr-2" size={18} />
              {isLoading ? "Generating..." : "Generate Prompt"}
            </Button>
          </div>

          {/* Right Column - Preview */}
          <div className="w-[45%] flex flex-col gap-6">
            <div className="flex-1 bg-card text-card-foreground border-border border rounded-xl p-6 shadow-sm flex flex-col h-[600px]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">Generated Prompt</h3>
                <Button variant="outline" size="sm" className="h-8 rounded-md flex items-center gap-2" onClick={handleCopy}>
                  <Copy size={14} /> Copy
                </Button>
              </div>
              <div className="flex-1 bg-muted rounded-lg p-6 font-mono text-base overflow-auto text-foreground border">
                {generatedPrompt ? (
                  <pre className="whitespace-pre-wrap font-sans leading-relaxed">{generatedPrompt}</pre>
                ) : (
                  <div className="text-muted-foreground h-full flex flex-col items-center justify-center italic text-center p-4">
                    <Sparkles className="mb-2 opacity-50" size={32} />
                    Click &ldquo;Generate Prompt&rdquo; to create your structured prompt.
                  </div>
                )}
              </div>
            </div>

            <div className="bg-card text-card-foreground border-border border rounded-xl p-5 shadow-sm">
              <h4 className="font-bold flex items-center gap-2 mb-2 text-foreground">
                <span className="text-yellow-500">💡</span> Prompt Tips
              </h4>
              <p className="text-base text-muted-foreground mb-1">Be specific and provide context to get better results.</p>
              <p className="text-base text-muted-foreground">Add examples, format requirements, and key points.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
