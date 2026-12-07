import { z } from 'npm:zod@3.25.76';
export const subjectSchema = z.string().trim().min(1).max(80);
export const practiceSchema = z.object({ subject: subjectSchema, topic: z.string().trim().min(1).max(500), difficulty: z.enum(['easy','medium','hard']), count: z.number().int().min(1).max(5) });
export const questionSchema = z.object({ question_text: z.string().min(1), options: z.array(z.string().min(1)).length(4), correct_option: z.number().int().min(0).max(3), explanation: z.string().min(1) });
export const planSchema = z.object({ days: z.array(z.object({ day: z.number().int().min(1).max(7), topic: z.string().min(1), tasks: z.array(z.string().min(1)).min(2).max(3), minutes: z.number().int().min(5).max(240) })).length(7).refine(days => new Set(days.map(d => d.day)).size === 7, 'Har bir kun alohida bo‘lishi kerak') });
export const explanationSchema = z.object({ explanation: z.string().min(1), reason: z.string().min(1), mini_task: z.string().min(1) });
