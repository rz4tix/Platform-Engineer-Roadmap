import { Month } from './data/types';
import { month1 } from './data/month1';
import { month2 } from './data/month2';
import { month3 } from './data/month3';
import { month4 } from './data/month4';
import { month5 } from './data/month5';

export * from './data/types';

export const frontendRecommendation = {
  title: "Frontend Tercihi: React + Next.js + TypeScript",
  reasoning: [
    "AI Ekosistemi: Vercel AI SDK, LangChain.js ve CopilotKit gibi modern AI kütüphaneleri React için optimize edilmiştir.",
    "Hız ve UI/UX: Tailwind CSS ve shadcn/ui kullanarak çok hızlı bir şekilde premium Internal Developer Platform (IDP) arayüzleri geliştirebilirsin.",
    "Full-stack Yeteneği: Next.js ile gerektiğinde BFF (Backend for Frontend) katmanını Go/Python backend'lerine bağlamak çok kolaydır."
  ]
};

export const roadmapData: Month[] = [
  month1,
  month2,
  month3,
  month4,
  month5
];
