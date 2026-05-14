import { NextResponse } from 'next/server';

function getText(value: unknown, fallback = "") {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function getModelName(model: string) {
  const modelNames: Record<string, string> = {
    chatgpt: "ChatGPT",
    claude: "Claude",
    gemini: "Gemini",
    perplexity: "Perplexity AI",
    grok: "Grok",
    copilot: "Microsoft Copilot",
    midjourney: "Midjourney",
    dalle3: "DALL-E 3",
    "stable-diffusion": "Stable Diffusion",
    "github-copilot": "GitHub Copilot",
    "tableau-ai": "Tableau Pulse/AI",
    deepl: "DeepL",
  };

  return modelNames[model] ?? model;
}

function getModelTechnique(model: string, aiCategory: string) {
  const categoryRules: Record<string, string> = {
    "Conversational & Creative Text AI": `Use a Role-Task-Context-Format structure.
- Include direct instructions, relevant background, and few-shot examples when available.
- For complex reasoning, tell the AI to reason carefully internally and present a concise final answer.`,
    "Search & Research AI": `Prioritize factual inquiry over creativity.
- Ask for clickable citations or source names.
- Add source constraints, recency requirements, and verification steps.
- Tell the AI not to invent facts when sources are unavailable.`,
    "Image Generation AI": `Use visual prompt ingredients instead of abstract instructions.
- Include subject, action, setting, lighting, camera angle, composition, style, mood, colors, and constraints.
- Add negative prompts or avoid-rules when helpful.`,
    "Specialized & Analytical AI": `Use domain-specific instructions.
- Define the exact workflow, input assumptions, success criteria, and output format.
- Ask for validation checks, edge cases, or data limitations where relevant.`,
  };

  const modelRules: Record<string, string> = {
    chatgpt: "ChatGPT-specific: use conversational refinement, clear constraints, and revision-friendly instructions.",
    claude: "Claude-specific: use explicit labeled sections or XML-style delimiters like <Context>, <Task>, <Rules>, and <Output>.",
    gemini: "Gemini-specific: keep instructions direct, include file/multimodal context when relevant, and use concise keywords.",
    perplexity: "Perplexity-specific: request current sources, clickable citations, dates, and a short source-backed conclusion.",
    grok: "Grok-specific: request real-time context, X/Twitter-aware signals when relevant, and separate verified facts from commentary.",
    copilot: "Microsoft Copilot-specific: request Bing-backed citations, recent sources, and practical Microsoft ecosystem context when useful.",
    midjourney: "Midjourney-specific: emphasize cinematic/artistic keywords, lighting, texture, aspect ratio, and stylization.",
    dalle3: "DALL-E 3-specific: write complete natural-language image instructions and specify any readable text exactly.",
    "stable-diffusion": "Stable Diffusion-specific: include positive prompt, negative prompt, style cues, composition, and controllable details.",
    "github-copilot": "GitHub Copilot-specific: provide file context, language/framework, expected behavior, constraints, and test cases.",
    "tableau-ai": "Tableau-specific: define dataset fields, metrics, dimensions, trend questions, and visualization goals.",
    deepl: "DeepL-specific: specify source language, target language, tone, terminology, localization rules, and what not to translate.",
  };

  return `${categoryRules[aiCategory] ?? categoryRules["Conversational & Creative Text AI"]}
- ${modelRules[model] ?? "Use the selected model's known strengths and avoid vague instructions."}`;
}

function createQualityPrompt({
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
}: {
  goal: string;
  aiCategory: string;
  model: string;
  goalType: string;
  outputType: string;
  expectedFormat: string;
  promptStrength: string;
  tone: string;
  targetAudience: string;
  language: string;
  keyPoints: string;
  goodExample: string;
  mustAvoid: string;
  additionalContext: string;
  askClarifyingQuestions: boolean;
}) {
  const modelName = getModelName(model);
  const modelTechnique = getModelTechnique(model, aiCategory);
  const strengthInstruction = {
    Simple: "Keep the prompt concise and easy to follow.",
    Detailed: "Include enough structure and constraints to produce a polished answer.",
    Expert: "Use a rigorous, expert-level structure with role, task, context, constraints, output format, examples, and quality checks.",
  }[promptStrength] ?? "Use a rigorous, expert-level structure with role, task, context, constraints, output format, examples, and quality checks.";
  const clarificationInstruction = askClarifyingQuestions
    ? "If essential information is missing, ask up to 3 clarifying questions before producing the final answer."
    : "If details are missing, make safe assumptions, label them briefly, and continue.";
  const contextSection = additionalContext
    ? `\nAdditional context from the user:\n${additionalContext}\n`
    : "\nAdditional context from the user:\nNo extra context was provided. Make only safe, clearly labeled assumptions.\n";
  const exampleSection = goodExample
    ? `\nStyle or quality example to follow:\n${goodExample}\n`
    : "\nStyle or quality example to follow:\nNo example was provided. Choose a clear, practical style that fits the audience.\n";
  const avoidSection = mustAvoid
    ? `\nMust avoid:\n${mustAvoid}\n`
    : "\nMust avoid:\nGeneric filler, unsupported claims, unclear structure, and content that does not serve the user's goal.\n";

  return `Act as an expert prompt-following assistant using ${modelName}.

Role:
You are a specialist who can ${goalType.toLowerCase()} high-quality ${outputType.toLowerCase()} content for ${targetAudience}.

Task:
${goal}

Audience:
${targetAudience}

Intent:
- AI category: ${aiCategory}
- Target AI model: ${modelName}
- Goal type: ${goalType}
- Output type: ${outputType}
- Expected format: ${expectedFormat}
- Prompt strength: ${promptStrength}

Model-specific prompting technique:
${modelTechnique}

Tone and style:
- Use a ${tone.toLowerCase()} tone.
- Write in ${language}.
- Match the audience's knowledge level and practical needs.
- ${strengthInstruction}

User requirements and key points:
${keyPoints || "- No specific key points were provided. Identify the most useful points for the goal."}
${contextSection}
${exampleSection}
${avoidSection}
Clarifying question rule:
- ${clarificationInstruction}

Output requirements:
- Create a complete ${outputType.toLowerCase()}, not a short outline unless the user asked for an outline.
- Format the response as: ${expectedFormat}.
- Use clear headings, short paragraphs, and concrete examples where useful.
- Keep the answer directly focused on the user's goal.
- Avoid generic filler, vague advice, and unsupported claims.
- If something is uncertain, state the assumption instead of inventing facts.

Before writing:
1. Infer the user's likely intent from the goal, audience, tone, format, and key points.
2. Choose the most helpful structure for this ${goalType.toLowerCase()} task.
3. Apply the example style when provided.
4. Remove anything listed in "Must avoid."
5. Ensure every section helps the user accomplish the goal.

Final response format:
1. A strong title or opening.
2. The main ${outputType.toLowerCase()} content in ${expectedFormat}.
3. A concise ending or next step when relevant.

Quality check before finalizing:
- Does it satisfy the exact user goal?
- Is it useful for ${targetAudience}?
- Is the tone ${tone.toLowerCase()}?
- Is it written in ${language}?
- Are all key points included?
- Does it avoid everything the user said to avoid?
- Does the format match ${expectedFormat}?`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const goal = getText(body.goal);
    const aiCategory = getText(body.aiCategory, "Conversational & Creative Text AI");
    const model = getText(body.model, "chatgpt");
    const goalType = getText(body.goalType, "Create");
    const outputType = getText(body.outputType, "Blog Post");
    const expectedFormat = getText(body.expectedFormat, "Structured sections");
    const promptStrength = getText(body.promptStrength, "Expert");
    const tone = getText(body.tone, "Professional");
    const targetAudience = getText(body.targetAudience, "General audience");
    const language = getText(body.language, "English");
    const keyPoints = getText(body.keyPoints);
    const goodExample = getText(body.goodExample);
    const mustAvoid = getText(body.mustAvoid);
    const additionalContext = getText(body.additionalContext);
    const askClarifyingQuestions = body.askClarifyingQuestions !== false;

    if (!goal) {
      return NextResponse.json({ error: "Please describe your goal before generating a prompt." }, { status: 400 });
    }

    const fallbackTemplate = createQualityPrompt({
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
    });

    // Try to use local Ollama to "supercharge" or structure the prompt further if it is running.
    try {
      const systemPrompt = `You are an expert prompt engineer. Create a copy-paste-ready prompt that will make ${getModelName(model)} produce an answer aligned with the user's exact needs.

Rules:
- Do not answer the user's goal directly.
- Write only the final prompt text.
- Preserve the user's goal, goal type, audience, tone, language, key points, examples, avoid-rules, and context.
- Add helpful role, task, context, constraints, output format, examples, and a quality checklist.
- Use these model-specific techniques:
${getModelTechnique(model, aiCategory)}
- Respect the selected prompt strength.
- Follow the user's clarifying-question preference.
- Avoid generic prompt-engineering buzzwords unless they improve the result.
      
User Goal: ${goal}
AI Category: ${aiCategory}
Target AI Model: ${getModelName(model)}
Goal Type: ${goalType}
Output Type: ${outputType}
Expected Format: ${expectedFormat}
Prompt Strength: ${promptStrength}
Tone: ${tone}
Target Audience: ${targetAudience}
Language: ${language}
Key Points:
${keyPoints}
Good Example:
${goodExample || 'None'}
Must Avoid:
${mustAvoid || 'None'}
AI Model: ${model}
Ask Clarifying Questions: ${askClarifyingQuestions ? 'Yes' : 'No'}
Additional Context: ${additionalContext || 'None'}`;

      const ollamaRes = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "llama3", 
          prompt: systemPrompt,
          stream: false
        })
      });
      
      if (ollamaRes.ok) {
        const ollamaData = await ollamaRes.json();
        return NextResponse.json({ prompt: ollamaData.response });
      }
    } catch {
      // Ollama not running or model not found, fallback to the structured template
      console.log("Ollama not running locally, using fallback template.");
    }

    // Fallback to the hardcoded template (which exactly matches the UI preview)
    return NextResponse.json({ prompt: fallbackTemplate });

  } catch (error) {
    console.error("Error in generate API:", error);
    return NextResponse.json({ error: "Failed to generate prompt" }, { status: 500 });
  }
}
