/**
 * Enhanced rule‑based AI Assistant – works for all sidebar features
 * No API, fully local, handles translation & code requests in any mode
 */

// ---------- Helper Functions ----------
const getCurrentTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const evaluateMath = (expr) => {
  try {
    const sanitized = expr.replace(/[^0-9+\-*/%().]/g, '');
    const result = Function(`"use strict"; return (${sanitized})`)();
    return isNaN(result) ? null : result;
  } catch {
    return null;
  }
};

// ---------- Universal Intent Detection (works across all features) ----------
const detectIntent = (msg) => {
  const lower = msg.toLowerCase();
  if (lower.match(/^(translate|how do you say|what is .+ in (spanish|french|german|chinese|japanese|hindi))/)) return 'translation';
  if (lower.includes('code') || lower.includes('function') || lower.includes('python') || lower.includes('javascript') || lower.includes('react')) return 'code';
  if (lower.includes('weather')) return 'weather';
  if (lower.includes('joke')) return 'joke';
  if (lower.includes('news')) return 'news';
  if (lower.includes('time')) return 'time';
  if (lower.match(/[0-9+\-*/%()]/) && !lower.match(/[a-z]/i)) return 'calculator';
  return null;
};

// ---------- Feature Handlers ----------

// 1. General Chat (with fallback to intents)
const chatResponse = (msg) => {
  const lower = msg.toLowerCase();
  const intent = detectIntent(msg);
  
  if (intent === 'translation') return translationHandler(msg);
  if (intent === 'code') return codeHandler(msg);
  if (intent === 'weather') {
    const conditions = ['sunny', 'cloudy', 'rainy', 'partly cloudy', 'windy'];
    const temps = ['72°F', '68°F', '75°F', '80°F', '65°F'];
    return `The weather today is ${conditions[Math.floor(Math.random() * conditions.length)]} with ${temps[Math.floor(Math.random() * temps.length)]}.`;
  }
  if (intent === 'joke') {
    const jokes = [
      "Why don't scientists trust atoms? Because they make up everything!",
      "Why did the scarecrow win an award? Because he was outstanding in his field!",
      "What do you call a fake noodle? An impasta!",
      "Why couldn't the bicycle stand up by itself? It was two tired!",
      "What do you call a bear with no teeth? A gummy bear!"
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }
  if (intent === 'news') {
    const headlines = [
      "Tech companies announce new AI advancements.",
      "Scientists make breakthrough in renewable energy.",
      "Global leaders meet to discuss climate change policies.",
      "New space mission to Mars planned for 2024.",
      "Healthcare innovations improve patient outcomes."
    ];
    return `📰 ${headlines[Math.floor(Math.random() * headlines.length)]}`;
  }
  if (intent === 'time') return `The current time is ${getCurrentTime()}.`;
  if (intent === 'calculator') {
    const result = evaluateMath(msg);
    if (result !== null) return `🧮 Result: ${result}`;
  }
  
  // Greetings
  if (lower.match(/^(hi|hello|hey|howdy|greetings)/)) return "Hello! How can I assist you today?";
  if (lower.includes('reminder')) return "I can help set reminders. (Simulation)";
  if (lower.includes('help')) return "I can chat, translate, write code, calculate, tell jokes, give weather/news/time, summarize, and analyze documents.";
  
  const fallbacks = [
    "Interesting. Could you tell me more?",
    "I'm listening. How can I help further?",
    "That's cool! Is there anything specific you'd like to know?",
    "Thanks for sharing. What would you like to do next?"
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
};

// 2. Translation Handler (used by both chat and translation feature)
const translationHandler = (msg) => {
  const lower = msg.toLowerCase();
  const languages = ['spanish', 'french', 'german', 'chinese', 'japanese', 'hindi'];
  let targetLang = 'Spanish';
  for (let lang of languages) {
    if (lower.includes(lang)) {
      targetLang = lang.charAt(0).toUpperCase() + lang.slice(1);
      break;
    }
  }
  // Extract phrase
  let phrase = '';
  const match = msg.match(/(?:translate|how do you say|what is)\s+["']?([^"']+)["']?\s+(?:to|in)\s+\w+/i);
  if (match && match[1]) phrase = match[1];
  else phrase = msg.replace(/translate|to\s+\w+|in\s+\w+/gi, '').trim();
  if (!phrase) phrase = 'hello';
  return `🔄 Translation (demo): "${phrase}" in ${targetLang} would be "[${targetLang} equivalent]". (Real translation requires an API.)`;
};

// 3. Code Handler (used by both chat and code feature)
const codeHandler = (msg) => {
  const lower = msg.toLowerCase();
  if (lower.includes('python') && lower.includes('hello world')) {
    return "```python\nprint('Hello, World!')\n```";
  }
  if (lower.includes('python')) {
    return "```python\n# Example: reverse a string\ndef reverse_string(s):\n    return s[::-1]\n\nprint(reverse_string('hello'))  # 'olleh'\n```";
  }
  if (lower.includes('javascript')) {
    return "```javascript\n// Reverse a string\nfunction reverseString(str) {\n  return str.split('').reverse().join('');\n}\nconsole.log(reverseString('hello')); // 'olleh'\n```";
  }
  if (lower.includes('react')) {
    return "```jsx\nconst Welcome = ({ name }) => <h1>Hello, {name}!</h1>;\nexport default Welcome;\n```";
  }
  return "I can provide code examples. Ask for something like: 'Python function to reverse a string' or 'JavaScript hello world'.";
};

// 4. Document Analysis
const documentAnalysis = (msg) => {
  if (msg.includes('invoice')) return "📄 Invoice analysis: Total $1,234.56, due in 30 days.";
  if (msg.includes('contract')) return "📑 Contract analysis: Key clauses – payment terms net 30, confidentiality.";
  if (msg.length > 100) return `📄 Summary of your text: "${msg.slice(0, 150)}..." – main topics extracted.`;
  return "Please provide document text or describe what you'd like analyzed (invoice, contract, resume).";
};

// 5. Summarizer
const summarizer = (msg) => {
  if (msg.length < 50) return "Please paste a longer text (at least 50 characters) for summarization.";
  const sentences = msg.match(/[^.!?]+[.!?]+/g) || [msg];
  if (sentences.length <= 3) return `📝 Summary: ${msg.slice(0, 150)}... (too short)`;
  return `📝 ${sentences.slice(0, 2).join(' ')} ... ${sentences[sentences.length - 1]}`;
};

// 6. Calculator
const calculator = (msg) => {
  const result = evaluateMath(msg);
  if (result !== null) return `🧮 Result: ${result}`;
  if (msg.includes('percent')) {
    const match = msg.match(/(\d+(?:\.\d+)?)\s*percent\s+of\s+(\d+(?:\.\d+)?)/i);
    if (match) return `${match[1]}% of ${match[2]} is ${(parseFloat(match[1]) / 100) * parseFloat(match[2])}.`;
  }
  return "I can calculate expressions like '2+2*3', '15% of 200'. What would you like to compute?";
};

// ---------- Main Router (now handles all features and fallbacks) ----------
export const generateResponse = async (userMessage, feature = 'chat', history = []) => {
  const msg = userMessage.trim();
  if (!msg) return "Please type something.";

  // Log for debugging (visible in backend console)
  console.log(`[AI] Feature: ${feature}, Message: ${msg}`);

  switch (feature) {
    case 'chat':
      return chatResponse(msg);
    case 'document':
      return documentAnalysis(msg);
    case 'code':
      return codeHandler(msg);
    case 'translate':
      return translationHandler(msg);
    case 'summarize':
      return summarizer(msg);
    case 'calculator':
      return calculator(msg);
    default:
      return chatResponse(msg);
  }
};

export default generateResponse;