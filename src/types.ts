/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  text: string;
  avatarUrl?: string;
  avatarInitials: string;
  companyColor: string;
  accentBg: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  iconType: 'up' | 'down';
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  deliveryText: string;
  features: string[];
  buttonText: string;
  buttonBg: string;
  buttonTextColor: string;
  highlighted: boolean;
}

export interface ComparisonRow {
  id: number;
  feature: string;
  meText: string;
  meDesc: string;
  othersText: string;
  diyText: string;
}
