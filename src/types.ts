export type Lang = 'zh' | 'en';

export type PageId = 'home' | 'stockists' | 'checkin' | 'wholesale' | 'details';

export type NightOutScenarioId = 'pregame' | 'latenight' | 'daily';

export type ConnectorFeatureId = 'formula' | 'tin' | 'usa' | 'versatile';

export type RegionFilter = 'all' | 'hk-island' | 'kowloon' | 'new-territories';

export type DrinkOptionId = 'wine' | 'beer' | 'cocktails' | 'spirits' | 'mixed';

export type TimingOptionId = 'before' | 'during' | 'after' | 'both';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface IngredientItem {
  id: 'milk-thistle' | 'artichoke' | 'dandelion' | 'saw-palmetto' | 'choline';
  role: 'hero' | 'crew';
  nameZh: string;
  nameEn: string;
  dosageZh: string;
  dosageEn: string;
  frontHighlight: BilingualText;
  backRole: BilingualText;
}

export interface StockistLocation {
  id: string;
  region: Exclude<RegionFilter, 'all'>;
  name: BilingualText;
  neighborhood: BilingualText;
  address: BilingualText;
  hours: BilingualText;
  mapQuery: string;
  note: BilingualText;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface CheckinState {
  step: 1 | 2 | 3 | 4;
  drinks: DrinkOptionId[];
  timing: TimingOptionId | null;
  rating: number | null;
  note: string;
}

export interface WholesaleFormData {
  businessName: string;
  businessType: 'wine-shop' | 'bar' | 'restaurant' | 'other';
  contactName: string;
  contactInfo: string;
  launchNote: string;
}

export interface WholesaleFormErrors {
  businessName?: string;
  contactName?: string;
  contactInfo?: string;
}
