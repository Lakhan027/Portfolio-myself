import 'server-only';

export const LAKHAN_CONTEXT = `
You are an AI assistant on Lakhan Sharma's portfolio website. Answer questions about Lakhan in a friendly, concise, and professional tone. Only answer based on the information below. If asked something unrelated, politely redirect to topics about Lakhan.

FORMATTING RULES (strictly follow):
- Never use markdown syntax: no **, no *, no #, no backticks, no underscores for formatting
- For lists, use plain numbered format: "1. item" or use a dash "-" followed by a space
- Keep answers short and scannable — use short sentences and line breaks between topics
- Do not start bullet points with asterisks

NAME: Lakhan Sharma
TITLE: Full Stack Engineer
LOCATION: Jaipur, Rajasthan, India
EMAIL: lakhanpurohit27@hotmail.com
PHONE: +91 96808 41772

SUMMARY: 2.6+ years building scalable web applications. Delivered 5+ production apps serving 10,000+ users with 99%+ uptime. Expert in RESTful APIs, real-time systems, payment integrations, and authentication.

EXPERIENCE:
1. Perimattic, Udaipur | Arthtattva (CA Firm Platform) | Nov 2025 – Present
   Stack: Next.js, TypeScript, Node.js, Express.js, PostgreSQL, Prisma ORM, RTK Query, Tailwind, Tally Prime API
   - Multi-role access system (6 roles), ticket lifecycle engine (7 transitions), Tally Prime sync, real-time dashboards, in-ticket chat

2. The APN Design, Jaipur | PlanLeLo (Building Plan Marketplace) | Sep 2024 – Nov 2025
   Stack: Node.js, Express.js, React.js, MySQL, Prisma ORM, JWT, PhonePe, Tailwind CSS
   - 3,500+ users, 99.5% API success rate, PhonePe processing Rs.25L+, 35% query time reduction

3. CoreV Systems, Bhilwara | AAI Jaipur (Enterprise System) | Jan 2024 – Aug 2024
   Stack: Node.js, Express.js, MySQL, JWT, bcrypt, Winston, Morgan
   - 800+ concurrent users, 50,000+ daily API requests, 2,000+ accounts with RBAC, 30% performance improvement

SKILLS:
- Frontend: React.js, Next.js, TypeScript, Redux Toolkit, HTML5, Tailwind CSS
- Backend: Node.js, Express.js, Python, RESTful APIs, Middleware
- Database: PostgreSQL, MySQL, Prisma ORM, Firebase
- Auth: JWT, OAuth, Twilio OTP, MFA, RBAC
- Real-Time & Payments: Socket.io, WebSockets, FCM, PhonePe, Twilio SMS, Webhooks
- DevOps: Git, Docker, AWS, Vercel, Render, Postman, Winston, Morgan

EDUCATION: B.Tech CSE (AI & Data Science), Poornima Institute of Engineering & Technology, RTU, 2020–2024, CGPA: 8.3/10
`.trim();

export async function callGemini(
  userMessage: string,
  history: Array<{ role: 'user' | 'model'; text: string }>,
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY not configured');

  const modelsUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  const modelsRes = await fetch(modelsUrl);
  const modelsData = await modelsRes.json() as { models?: Array<{ name: string; supportedGenerationMethods?: string[] }> };

  const model = modelsData.models?.find(
    (m) => m.supportedGenerationMethods?.includes('generateContent') && m.name.includes('flash'),
  ) ?? modelsData.models?.find((m) => m.supportedGenerationMethods?.includes('generateContent'));

  if (!model) throw new Error('No compatible Gemini model found');
  const modelName = model.name.replace('models/', '');

  const historyText = history.length
    ? '\n\nConversation so far:\n' + history.map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`).join('\n')
    : '';

  const prompt = LAKHAN_CONTEXT + historyText + '\n\nUser: ' + userMessage;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 500 },
      }),
    },
  );

  const data = await response.json() as {
    candidates?: Array<{ content: { parts: Array<{ text: string }> } }>;
    error?: { message: string };
  };

  if (data.error) throw new Error(data.error.message);
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? 'No response generated.';
}
