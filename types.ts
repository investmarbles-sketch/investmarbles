
export interface QuizData {
  assetType: 'cash' | 'solid' | 'mixed';
  marbleCount: number;
  growthRate: 'below' | 'market' | 'above';
  passiveIncomeCount: number;
  hasPlan: boolean;
  investmentRatio: number;
}

export interface AppraisalResult {
  score: number;
  grade: string;
  analysis: string;
  recommendation: string;
  radarData: { subject: string; A: number; fullMark: number }[];
}

export interface LeadForm {
  name: string;
  phone: string;
  agreement: boolean;
}