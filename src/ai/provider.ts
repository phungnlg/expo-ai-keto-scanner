import type { MealMacros } from '@/src/keto/types';

type Provider = 'mock' | 'openai' | 'anthropic';

const PROVIDER = (process.env.EXPO_PUBLIC_AI_PROVIDER ?? 'mock') as Provider;
const KEY = process.env.EXPO_PUBLIC_AI_KEY ?? '';

const SYSTEM = `You are a nutrition vision model. Identify the meal in the photo and return STRICT JSON only:
{ "name": string, "carbs": number, "fiber": number, "fat": number, "protein": number, "calories": number, "netCarbs": number }
Values per typical serving. netCarbs = carbs - fiber. No prose.`;

export async function analyzeMeal(base64: string): Promise<MealMacros> {
  if (PROVIDER === 'mock' || !KEY) return mockMeal();
  if (PROVIDER === 'openai') return openai(base64);
  return anthropic(base64);
}

function mockMeal(): MealMacros {
  const samples: MealMacros[] = [
    { name: 'Bunless cheeseburger', carbs: 6, fiber: 1, fat: 32, protein: 28, calories: 430, netCarbs: 5 },
    { name: 'Caesar salad w/ chicken', carbs: 8, fiber: 3, fat: 22, protein: 30, calories: 360, netCarbs: 5 },
    { name: 'Pizza slice', carbs: 36, fiber: 2, fat: 12, protein: 14, calories: 310, netCarbs: 34 },
    { name: 'Avocado + eggs', carbs: 9, fiber: 7, fat: 28, protein: 14, calories: 340, netCarbs: 2 },
  ];
  return samples[Math.floor(Math.random() * samples.length)];
}

async function openai(base64: string): Promise<MealMacros> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${KEY}` },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM },
        {
          role: 'user',
          content: [
            { type: 'text', text: 'Analyze this meal.' },
            { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${base64}` } },
          ],
        },
      ],
    }),
  });
  const body = await res.json();
  return JSON.parse(body.choices[0].message.content);
}

async function anthropic(base64: string): Promise<MealMacros> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-opus-4-7',
      max_tokens: 400,
      system: SYSTEM,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: base64 } },
            { type: 'text', text: 'Analyze this meal. JSON only.' },
          ],
        },
      ],
    }),
  });
  const body = await res.json();
  const text = body.content?.[0]?.text ?? '{}';
  const match = text.match(/\{[\s\S]*\}/);
  return JSON.parse(match ? match[0] : '{}');
}
