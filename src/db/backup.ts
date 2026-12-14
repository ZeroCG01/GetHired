import { getDatabase } from './client';
import { DEFAULT_STATUSES } from '../constants/defaults';

export interface BackupPayload {
  version: 1;
  app: 'GetHired';
  exportedAt: string;
  statuses: {
    id: string;
    label_id: string;
    label_en: string;
    color_key: string;
    group_name: string;
    sort_order: number;
    is_default: number;
    created_at: string;
  }[];
  applications: {
    id: string;
    company_name: string;
    position: string;
    source: string;
    source_other: string | null;
    status_id: string;
    applied_date: string;
    salary_min: number | null;
    salary_max: number | null;
    salary_currency: string | null;
    salary_period: string | null;
    salary_type: string | null;
    work_type: string | null;
    employment_type: string | null;
    location: string | null;
    job_url: string | null;
    contact_name: string | null;
    contact_info: string | null;
    follow_up_date: string | null;
    notes: string | null;
    created_at: string;
    updated_at: string;
  }[];
  statusHistory: {
    id: string;
    application_id: string;
    from_status_id: string | null;
    to_status_id: string;
    changed_at: string;
    note: string | null;
  }[];
}

export function createBackupPayload(): BackupPayload {
  const db = getDatabase();
  const statuses = db.getAllSync<BackupPayload['statuses'][number]>(
    'SELECT * FROM statuses ORDER BY sort_order ASC'
  );
  const applications = db.getAllSync<BackupPayload['applications'][number]>(
    'SELECT * FROM applications ORDER BY created_at DESC'
  );
  const statusHistory = db.getAllSync<BackupPayload['statusHistory'][number]>(
    'SELECT * FROM status_history ORDER BY changed_at DESC'
  );

  return {
    version: 1,
    app: 'GetHired',
    exportedAt: new Date().toISOString(),
    statuses,
    applications,
    statusHistory,
  };
}

export function validateBackupPayload(raw: unknown): raw is BackupPayload {
  if (!raw || typeof raw !== 'object') return false;
  const data = raw as Record<string, unknown>;
  if (data.version !== 1) return false;
  if (!Array.isArray(data.statuses) || !Array.isArray(data.applications)) return false;
  if (!Array.isArray(data.statusHistory)) return false;
  return true;
}

export function restoreBackupPayload(payload: BackupPayload): {
  applicationsCount: number;
  statusesCount: number;
} {
  const db = getDatabase();
  const now = new Date().toISOString();

  db.withTransactionSync(() => {
    db.runSync('DELETE FROM status_history');
    db.runSync('DELETE FROM applications');
    db.runSync('DELETE FROM statuses');

    const statusIds = new Set<string>();

    for (const s of payload.statuses) {
      if (!s.id || !s.label_id) continue;
      statusIds.add(s.id);
      db.runSync(
        `INSERT INTO statuses (id, label_id, label_en, color_key, group_name, sort_order, is_default, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          s.id,
          s.label_id,
          s.label_en || s.label_id,
          s.color_key || 'slate',
          s.group_name === 'COMPLETED' ? 'COMPLETED' : 'ACTIVE',
          typeof s.sort_order === 'number' ? s.sort_order : 1,
          s.is_default ? 1 : 0,
          s.created_at || now,
        ]
      );
    }

    // Ensure every default status exists so foreign keys never fail on partial backups.
    for (const def of DEFAULT_STATUSES) {
      if (!statusIds.has(def.id)) {
        statusIds.add(def.id);
        db.runSync(
          `INSERT INTO statuses (id, label_id, label_en, color_key, group_name, sort_order, is_default, created_at)
           VALUES (?, ?, ?, ?, ?, ?, 1, ?)`,
          [def.id, def.labelId, def.labelEn, def.colorKey, def.group, def.sortOrder, now]
        );
      }
    }

    const appIds = new Set<string>();
    for (const a of payload.applications) {
      if (!a.id || !a.company_name || !a.position) continue;
      const safeStatusId = statusIds.has(a.status_id) ? a.status_id : 'APPLIED';
      appIds.add(a.id);
      db.runSync(
        `INSERT INTO applications (
          id, company_name, position, source, source_other, status_id, applied_date,
          salary_min, salary_max, salary_currency, salary_period, salary_type,
          work_type, employment_type, location, job_url, contact_name, contact_info,
          follow_up_date, notes, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          a.id,
          a.company_name,
          a.position,
          a.source || 'OTHER',
          a.source_other ?? null,
          safeStatusId,
          a.applied_date || now.split('T')[0],
          a.salary_min ?? null,
          a.salary_max ?? null,
          a.salary_currency || 'IDR',
          a.salary_period ?? null,
          a.salary_type ?? null,
          a.work_type ?? null,
          a.employment_type ?? null,
          a.location ?? null,
          a.job_url ?? null,
          a.contact_name ?? null,
          a.contact_info ?? null,
          a.follow_up_date ?? null,
          a.notes ?? null,
          a.created_at || now,
          a.updated_at || now,
        ]
      );
    }

    for (const h of payload.statusHistory) {
      if (!h.id || !appIds.has(h.application_id) || !statusIds.has(h.to_status_id)) continue;
      const safeFrom = h.from_status_id && statusIds.has(h.from_status_id) ? h.from_status_id : null;
      db.runSync(
        `INSERT INTO status_history (id, application_id, from_status_id, to_status_id, changed_at, note)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [h.id, h.application_id, safeFrom, h.to_status_id, h.changed_at || now, h.note ?? null]
      );
    }
  });

  return {
    applicationsCount: payload.applications.length,
    statusesCount: payload.statuses.length,
  };
}
