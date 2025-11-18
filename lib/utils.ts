import { QuizAnswer } from '@/types';

export const getQuizRecommendation = (answers: QuizAnswer[]): string => {
  const bottleneck = answers.find((a) => a.question.includes('bottleneck'))?.answer || '';

  if (bottleneck.includes('response time')) {
    return 'Start with an AI chat assistant that responds to leads instantly on your website and social channels.';
  } else if (bottleneck.includes('data entry')) {
    return 'Start with CRM automation that captures and organizes lead data automatically.';
  } else if (bottleneck.includes('Follow-up')) {
    return 'Start with automated lead follow-up sequences that reach out via email and SMS until they respond.';
  } else if (bottleneck.includes('scattered tools')) {
    return 'Start with integration automation that connects all your tools so data flows automatically.';
  } else if (bottleneck.includes('Scheduling')) {
    return 'Start with calendar automation that lets leads book directly and sends reminders automatically.';
  } else {
    return 'Start with a full lead capture and follow-up system that handles everything from first contact to booked call.';
  }
};

export const calculateROI = (hours: number, missedLeads: number, clientValue: number) => {
  const hoursSavedPerMonth = hours * 4;
  const potentialRevenue = missedLeads * 4 * clientValue * 0.3; // 30% conversion assumption
  const workDaysSaved = Math.round(hoursSavedPerMonth / 8);

  return {
    hoursSavedPerMonth,
    potentialRevenue,
    workDaysSaved,
  };
};

export const smoothScrollTo = (elementId: string) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};
