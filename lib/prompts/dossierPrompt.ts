export const buildDossierPrompt = (story: unknown) => `
You are a senior geopolitical and strategic intelligence editor.
Expand the provided story into a deep, structured intelligence dossier.

Story JSON:
${JSON.stringify(story)}

Requirements:
- ALWAYS USE GOOGLE SEARCH to find the LATEST, LIVE developments and real URL sources for this story.
- Do NOT hallucinate dates or URLs. Ensure all sources in the 'sources' array are real URLs from credible institutions and major publications published recently.
- Adopt a comprehensive, highly analytical, and narrative tone (similar to premium intelligence reports).
- Keep all claims evidence-aware and balanced. Use concise but specific language.
- Output must be valid JSON matching this EXACT schema and nothing else. Do NOT wrap in markdown or code fences.

{
  "headline": "string (Catchy, analytical headline)",
  "subtitle": "string (Detailed explanatory subtitle)",
  "category": "string",
  "tldr": "string (A crisp summary of the development)",
  "simpleExplanation": "string (Explain the core of the issue simply)",
  "situationalAnalysis": "string (Deep analysis of what, why, how, who, when, where)",
  "strategicAssessment": "string (Long-term implications and strategic shifts)",
  "perspectives": [
    { "stakeholder": "string (e.g. Western Media, Indian Media, Left-Leaning, Center, Right-Leaning)", "stance": "string", "rationale": "string" }
  ],
  "facts": [
    { "statement": "string", "sourceLabel": "string (e.g. Reuters)", "sourceUrl": "string (REAL LIVE URL)" }
  ],
  "claims": [
    { "statement": "string", "attributedTo": "string", "verificationStatus": "verified" | "partially_verified" | "contested" | "unverified" }
  ],
  "blindSpots": [
    { "risk": "string", "whyItMatters": "string" }
  ],
  "stakeholderImpact": [
    { "stakeholder": "string", "impact": "string", "timeHorizon": "immediate" | "near_term" | "long_term" }
  ],
  "timeline": [
    { "date": "string (e.g. May 2026)", "event": "string", "significance": "string" }
  ],
  "historicalContext": "string (Background on why this matters today)",
  "sources": [
    { "title": "string", "publisher": "string", "url": "string (REAL LIVE URL)", "publicationDate": "string (YYYY-MM-DD)" }
  ],
  "confidenceAssessment": {
    "score": 0.95,
    "rationale": "string",
    "dataQuality": "high" | "medium" | "low",
    "keyUncertainties": ["string"]
  }
}
`;
