// Shared question-generation helpers used by generate-questions and ai-practice.

export const MATH_STYLE_GUIDE = `
MATH TEMPLATE (based on official "131-MOCK" Milliy Sertifikat sample):
Style rules:
1. Every math expression MUST be in LaTeX: inline $...$ (e.g. $\\overline{abcd}$, $\\frac{a}{b}$) and display $$...$$ for standalone formulas.
2. Use official Uzbek exam phrasing: "Hisoblang.", "Ifodani soddalashtiring.", "Tenglamaning haqiqiy ildizlari ko'paytmasini toping.", "Tengsizlikni yeching.", "...ning qiymatini toping."
3. Cover these topic types across the block: sonlar nazariyasi (raqamlar, $\\overline{abcd}$), hisoblash (ildizlar $4\\sqrt{3}$, kasr qismi $\\{x\\}$, butun qism $[x]$), foiz/masala (kran, savdo foyda-zarar), daraja ko'rsatkichli ifodalar ($2^x$, $6^{2-x}$), arifmetik/geometrik progressiya ($S_n$, maxraj), algebraik soddalashtirish ($\\frac{(m-n)^2+2n^2}{m^3+n^3}$), trigonometriya ($\\sin x$, $\\cos x$, $tg$), logarifmik/ko'rsatkichli tenglamalar ($\\log_{x^2}16$), modulli tenglamalar/sistemalar ($|x+y|+|x-y|=12$), tengsizliklar, funksiya grafigi Ox o'qiga urinishi, aniq integral $\\int_1^6 \\{x\\}dx$, hosila $f^{(2026)}(x)$, planimetriya (aylana, vatar, uchburchak yuzi, trapetsiya o'rta chizig'i), stereometriya (kub, prizma), kombinatorika, to'garak/Venn masalalari.
4. Difficulty: multi-step, olympiad-lite like the samples — never one-step arithmetic. Distractor options must be plausible results of common mistakes.
5. Options must be in LaTeX when they contain formulas, e.g. "$\\frac{1}{49}$", "$2\\sqrt{2}$", "$(-\\infty; 1) \\cup (1; \\infty)$", "$\\{2\\}$".
`;

export const MATH_STATIC_EXAMPLES = `
Example items in this exact style (DO NOT copy, just match the style):
- "$a,b,c,d$ - raqamlar bo'lib, $\\overline{abcd}$ to'rt xonali son uchun $\\overline{abcd} = \\overline{ab} \\cdot \\overline{cd} + \\overline{ab} + \\overline{cd}$ shartni qanoatlantiruvchi eng kichik to'rt xonali sonning raqamlari yig'indisini toping." options: 19 / 24 / 27 / 30
- "Hisoblang. $$\\frac{2^x \\cdot 6^{2-x}}{15^{-x-1} \\cdot 5^{x+1}} \\cdot \\frac{2^x}{12}$$" options in LaTeX
- "Idishning 30% qismi A krani orqali 6 soatda to'ldiriladi, 10% qismi B krani orqali 3 soatda bo'shatiladi..."
`;


// Robust JSON extraction from LLM output
export function extractJsonFromResponse(response: string): unknown {
  let cleaned = response
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();

  const jsonStart = cleaned.search(/[{[]/);
  const jsonEnd = cleaned.lastIndexOf(jsonStart !== -1 && cleaned[jsonStart] === '[' ? ']' : '}');

  if (jsonStart === -1 || jsonEnd === -1) {
    throw new Error("No JSON object found in AI response");
  }

  cleaned = cleaned.substring(jsonStart, jsonEnd + 1);

  try {
    return JSON.parse(cleaned);
  } catch (_e) {
    // Fix common LLM JSON issues
    // Pairwise scanner: escape lone backslashes (LaTeX \frac, \sqrt ...)
    // without breaking already-valid escape sequences like \\ or \"
    const escapeLatex = (s: string) => {
      let out = "";
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (c !== "\\") { out += c; continue; }
        const next = s[i + 1];
        if (next === undefined) { out += "\\\\"; continue; }
        if ('"\\/bfnrtu'.includes(next)) { out += c + next; i++; continue; }
        out += "\\\\";
      }
      return out;
    };
    const fixed = escapeLatex(
      cleaned
        .replace(/,\s*}/g, "}") // trailing commas
        .replace(/,\s*]/g, "]")
        // eslint-disable-next-line no-control-regex -- intentionally strips control characters
        .replace(/[\x00-\x1F\x7F]/g, "") // control characters
    );
    try {
      return JSON.parse(fixed);
    } catch (_e2) {
      // Truncated JSON: try to salvage a complete questions array
      const arrStart = fixed.indexOf('"questions"');
      if (arrStart !== -1) {
        const bracket = fixed.indexOf('[', arrStart);
        if (bracket !== -1) {
          // Find last complete object in array by scanning balanced braces
          let depth = 0, inStr = false, esc = false, lastEnd = -1;
          for (let i = bracket + 1; i < fixed.length; i++) {
            const c = fixed[i];
            if (esc) { esc = false; continue; }
            if (c === '\\') { esc = true; continue; }
            if (c === '"') { inStr = !inStr; continue; }
            if (inStr) continue;
            if (c === '{') depth++;
            else if (c === '}') { depth--; if (depth === 0) lastEnd = i; }
          }
          if (lastEnd !== -1) {
            const salvaged = fixed.substring(0, lastEnd + 1) + ']}';
            return JSON.parse(salvaged);
          }
        }
      }
      throw _e2;
    }
  }
}


/** Gold examples shared by the admin generator and student practice. No answer keys. */
export async function goldExamplePrompt(client: import('npm:@supabase/supabase-js@2').SupabaseClient, topic?: string, count = 6): Promise<string> {
  try {
    const { data, error } = await client.from('question_bank').select('id,topic,text,options').eq('subject_key','matematika').eq('quality','gold').eq('q_type','mcq');
    if (error) throw error;
    const shuffle = <T,>(rows: T[]): T[] => {
      const a = [...rows]; for (let i=a.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a;
    };
    const rows = data ?? [];
    const preferred = rows.filter(r => topic && r.topic?.toLowerCase().includes(topic.toLowerCase()));
    const ids = new Set(preferred.map(r => r.id));
    const chosen = [...shuffle(preferred), ...shuffle(rows.filter(r => !ids.has(r.id)))].slice(0,count);
    console.log(`Question bank: ${chosen.length} mcq examples used (practice)`);
    if (!chosen.length) return MATH_STATIC_EXAMPLES;
    return `REAL EXAM EXAMPLES. Use only for style; never copy. The answers are intentionally omitted.\n` + chosen.map(r => JSON.stringify({topic:r.topic,text:r.text,options:r.options})).join('\n');
  } catch (e) { console.warn('Question bank unavailable', e); return MATH_STATIC_EXAMPLES; }
}
