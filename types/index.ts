export interface QuizAnswer {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
}

export interface CaseStudy {
  id: number;
  businessType: string;
  industry: string;
  problem: string;
  result: string;
  fullStory: {
    before: string;
    after: string;
    emotional: string;
  };
}

export interface Service {
  icon: string;
  title: string;
  description: string;
  bestFor: string;
  outcome: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TrustItem {
  title: string;
  desc: string;
}

export interface FormData {
  name: string;
  email: string;
  businessType: string;
}

export interface ROICalculatorState {
  hours: number;
  missedLeads: number;
  clientValue: number;
}
