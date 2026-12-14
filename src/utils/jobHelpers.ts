import { JobApplication, JobSourceKey } from '../types';

export const STALE_APPLIED_DAYS = 14;

export interface FollowUpStatus {
  needed: boolean;
  reason: 'scheduled' | 'stale' | null;
  daysWaiting: number;
}

function daysSinceDate(dateStr: string): number {
  if (!dateStr) return 0;
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return 0;
  const target = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.floor((today.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));
}

export function getFollowUpStatus(app: JobApplication): FollowUpStatus {
  if (app.status?.group === 'COMPLETED') {
    return { needed: false, reason: null, daysWaiting: 0 };
  }

  if (app.followUpDate) {
    const overdueDays = daysSinceDate(app.followUpDate);
    if (overdueDays >= 0) {
      return { needed: true, reason: 'scheduled', daysWaiting: overdueDays };
    }
  }

  if (app.statusId === 'APPLIED') {
    const daysApplied = daysSinceDate(app.appliedDate);
    if (daysApplied >= STALE_APPLIED_DAYS) {
      return { needed: true, reason: 'stale', daysWaiting: daysApplied };
    }
  }

  return { needed: false, reason: null, daysWaiting: 0 };
}

export function detectSourceFromUrl(rawUrl: string): JobSourceKey | null {
  const trimmed = rawUrl.trim().toLowerCase();
  if (!trimmed || (!trimmed.includes('.') && !trimmed.startsWith('http'))) {
    return null;
  }

  if (trimmed.includes('linkedin.com') || trimmed.includes('lnkd.in')) return 'LINKEDIN';
  if (trimmed.includes('jobstreet.')) return 'JOBSTREET';
  if (trimmed.includes('glints.com')) return 'GLINTS';
  if (trimmed.includes('kalibrr.')) return 'KALIBRR';
  if (trimmed.includes('indeed.')) return 'INDEED';
  if (trimmed.includes('karirhub') || trimmed.includes('kemnaker.go.id')) return 'KARIRHUB';
  if (
    trimmed.includes('instagram.com') ||
    trimmed.includes('twitter.com') ||
    trimmed.includes('x.com/')
  ) {
    return 'SOCIAL_MEDIA';
  }

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return 'COMPANY_WEBSITE';
  }

  return null;
}

export interface ContactLinks {
  emailUrl: string | null;
  whatsappUrl: string | null;
  phoneUrl: string | null;
  webUrl: string | null;
}

export function parseContactLinks(contactInfo?: string | null): ContactLinks {
  const result: ContactLinks = {
    emailUrl: null,
    whatsappUrl: null,
    phoneUrl: null,
    webUrl: null,
  };

  if (!contactInfo) return result;
  const trimmed = contactInfo.trim();
  if (!trimmed) return result;

  const emailMatch = trimmed.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  if (emailMatch) {
    result.emailUrl = `mailto:${emailMatch[0]}`;
  }

  const urlMatch = trimmed.match(/https?:\/\/\S+/i);
  if (urlMatch) {
    result.webUrl = urlMatch[0];
  } else if (/linkedin\.com\/\S+/i.test(trimmed)) {
    result.webUrl = `https://${trimmed.match(/linkedin\.com\/\S+/i)?.[0]}`;
  }

  // Extract phone digits when string contains an Indonesian or international phone number.
  const phoneMatch = trimmed.match(/(\+?\d[\d\s\-()]{7,18}\d)/);
  if (phoneMatch) {
    const rawDigits = phoneMatch[0].replace(/\D/g, '');
    if (rawDigits.length >= 9 && rawDigits.length <= 15) {
      const waDigits = rawDigits.startsWith('0') ? `62${rawDigits.slice(1)}` : rawDigits;
      result.whatsappUrl = `https://wa.me/${waDigits}`;
      result.phoneUrl = `tel:${phoneMatch[0].replace(/[\s\-()]/g, '')}`;
    }
  }

  return result;
}
