# Design refresh

- [x] Apply uploaded visual direction through shared theme and controls without changing business logic.
- [x] Improve homepage and navigation while retaining test access and real test listings.
- [x] Check public and authenticated pages, theme switching and narrow-screen layouts.

# AI markaz (/ai)

- [x] Database tables for tutor chat, study plans, mistake explanations, daily usage limits
- [x] Shared helpers (auth, limits, AI call, question generation)
- [x] Redeploy and verify math generation: 2 single-choice, 1 written; logs confirm 6 MCQ / 3 open bank examples
- [x] Edge functions ai-tutor, ai-study-plan, ai-explain-mistake, ai-practice (deployed; authenticated and unauthenticated requests verified)
- [x] AIHub page, /tests → /ai redirect, header/About/home/Dashboard links
- [x] "AI tushuntirsin" button on results page (built; not exercised with a real wrong answer)
- [ ] Preview testing — logged-out /ai and /tests redirect done at 1280 and 390px; signed-in tool runs and Results button still unchecked
