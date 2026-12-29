import {
  CheckinState,
  DrinkOptionId,
  Lang,
  NightOutScenarioId,
  RegionFilter,
  StockistLocation,
  WholesaleFormData,
  WholesaleFormErrors,
} from '../types';
import { CHECKIN_REWARD_CODE } from '../data/content';

export const TIN_DIMENSIONS_MM = {
  width: 60,
  height: 48,
  depth: 16,
} as const;

export const SCENARIO_ORDER: NightOutScenarioId[] = ['pregame', 'latenight', 'daily'];

export const FORBIDDEN_COMPLIANCE_TERMS = [
  '治療宿醉',
  '保證解酒',
  '千杯不醉',
  '護肝療效',
  '預防肝病',
  'cure hangover',
  'prevent hangover',
  'hangover relief guarantee',
  'HK$58',
  'HK$68',
];

export function filterStockists(
  locations: StockistLocation[],
  region: RegionFilter
): StockistLocation[] {
  if (region === 'all') return locations;
  return locations.filter((loc) => loc.region === region);
}

export function stepScenario(
  current: NightOutScenarioId,
  direction: 1 | -1
): NightOutScenarioId {
  const idx = SCENARIO_ORDER.indexOf(current);
  const nextIdx = (idx + direction + SCENARIO_ORDER.length) % SCENARIO_ORDER.length;
  return SCENARIO_ORDER[nextIdx];
}

export function toggleDrinkSelection(
  current: DrinkOptionId[],
  drink: DrinkOptionId
): DrinkOptionId[] {
  if (current.includes(drink)) {
    return current.filter((d) => d !== drink);
  }
  return [...current, drink];
}

export function canAdvanceCheckinStep(state: CheckinState): boolean {
  if (state.step === 1) return state.drinks.length > 0;
  if (state.step === 2) return state.timing !== null;
  if (state.step === 3) return state.rating !== null && state.rating >= 1 && state.rating <= 5;
  return false;
}

export function getCheckinRewardCode(): string {
  return CHECKIN_REWARD_CODE;
}

export function validateWholesaleForm(
  data: WholesaleFormData,
  lang: Lang
): WholesaleFormErrors {
  const errors: WholesaleFormErrors = {};

  if (!data.businessName.trim()) {
    errors.businessName =
      lang === 'zh' ? '請填寫店家或品牌名稱' : 'Please enter your shop or venue name';
  }

  if (!data.contactName.trim()) {
    errors.contactName =
      lang === 'zh' ? '請填寫聯絡人姓名' : 'Please enter a contact name';
  }

  const contact = data.contactInfo.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const isPhone = /^[+\d][\d\s-]{6,}$/.test(contact);
  if (!contact) {
    errors.contactInfo =
      lang === 'zh'
        ? '請填寫 Email 或 WhatsApp 電話'
        : 'Please provide an email or WhatsApp number';
  } else if (!isEmail && !isPhone) {
    errors.contactInfo =
      lang === 'zh'
        ? '請輸入有效的 Email 或電話號碼（至少 7 位數字）'
        : 'Please enter a valid email address or phone number';
  }

  return errors;
}

export function findComplianceViolations(text: string): string[] {
  const normalized = text.toLowerCase();
  return FORBIDDEN_COMPLIANCE_TERMS.filter((term) =>
    normalized.includes(term.toLowerCase())
  );
}
