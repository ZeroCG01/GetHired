import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as DocumentPicker from 'expo-document-picker';

import { getApplications } from '../db/applications';
import { getAllStatuses } from '../db/statuses';
import {
  createBackupPayload,
  restoreBackupPayload,
  validateBackupPayload,
} from '../db/backup';

function escapeCsv(value: unknown): string {
  if (value === null || value === undefined) return '""';
  const str = String(value).replace(/"/g, '""');
  return `"${str}"`;
}

export async function exportApplicationsToCsv(): Promise<{ success: boolean; error?: string }> {
  try {
    const applications = getApplications();
    const statuses = getAllStatuses();
    const statusMap = new Map(statuses.map((s) => [s.id, s]));

    const headers = [
      'Company Name',
      'Position',
      'Status (ID)',
      'Status (EN)',
      'Job Source',
      'Applied Date',
      'Salary Min',
      'Salary Max',
      'Currency',
      'Salary Period',
      'Salary Type',
      'Work Type',
      'Employment Type',
      'Location',
      'Job URL',
      'Contact Name',
      'Contact Info',
      'Follow-up Date',
      'Notes',
      'Created At',
    ];

    const rows = applications.map((app) => {
      const status = statusMap.get(app.statusId);
      return [
        escapeCsv(app.companyName),
        escapeCsv(app.position),
        escapeCsv(status?.labelId || app.statusId),
        escapeCsv(status?.labelEn || app.statusId),
        escapeCsv(app.source === 'OTHER' && app.sourceOther ? app.sourceOther : app.source),
        escapeCsv(app.appliedDate),
        escapeCsv(app.salaryMin ?? ''),
        escapeCsv(app.salaryMax ?? ''),
        escapeCsv(app.salaryCurrency),
        escapeCsv(app.salaryPeriod ?? ''),
        escapeCsv(app.salaryType ?? ''),
        escapeCsv(app.workType ?? ''),
        escapeCsv(app.employmentType ?? ''),
        escapeCsv(app.location ?? ''),
        escapeCsv(app.jobUrl ?? ''),
        escapeCsv(app.contactName ?? ''),
        escapeCsv(app.contactInfo ?? ''),
        escapeCsv(app.followUpDate ?? ''),
        escapeCsv(app.notes ?? ''),
        escapeCsv(app.createdAt),
      ].join(',');
    });

    // Prepend UTF-8 BOM so Excel detects UTF-8 encoding automatically.
    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');

    const fileName = `GetHired_Applications_${new Date().toISOString().split('T')[0]}.csv`;
    const filePath = `${FileSystem.documentDirectory}${fileName}`;

    await FileSystem.writeAsStringAsync(filePath, csvContent, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    const isAvailable = await Sharing.isAvailableAsync();
    if (isAvailable) {
      await Sharing.shareAsync(filePath, {
        mimeType: 'text/csv',
        dialogTitle: 'Export Job Applications CSV',
        UTI: 'public.comma-separated-values-text',
      });
      return { success: true };
    }
    return { success: false, error: 'Sharing is not available on this device' };
  } catch (err: unknown) {
    console.warn('Failed to export CSV:', err);
    return { success: false, error: err instanceof Error ? err.message : 'Export error' };
  }
}

export async function exportBackupToJson(): Promise<{ success: boolean; error?: string }> {
  try {
    const payload = createBackupPayload();
    const jsonContent = JSON.stringify(payload, null, 2);
    const fileName = `GetHired_Backup_${new Date().toISOString().split('T')[0]}.json`;
    const filePath = `${FileSystem.documentDirectory}${fileName}`;

    await FileSystem.writeAsStringAsync(filePath, jsonContent, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    const isAvailable = await Sharing.isAvailableAsync();
    if (isAvailable) {
      await Sharing.shareAsync(filePath, {
        mimeType: 'application/json',
        dialogTitle: 'Backup GetHired JSON',
        UTI: 'public.json',
      });
      return { success: true };
    }
    return { success: false, error: 'Sharing is not available on this device' };
  } catch (err: unknown) {
    console.warn('Failed to export JSON backup:', err);
    return { success: false, error: err instanceof Error ? err.message : 'Backup error' };
  }
}

export async function importBackupFromJson(): Promise<{
  success: boolean;
  canceled?: boolean;
  applicationsCount?: number;
  error?: string;
}> {
  try {
    const picked = await DocumentPicker.getDocumentAsync({
      type: ['application/json', 'text/plain', '*/*'],
      copyToCacheDirectory: true,
      multiple: false,
    });

    if (picked.canceled || !picked.assets || picked.assets.length === 0) {
      return { success: false, canceled: true };
    }

    const asset = picked.assets[0];
    const content = await FileSystem.readAsStringAsync(asset.uri, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      return { success: false, error: 'INVALID_JSON' };
    }

    if (!validateBackupPayload(parsed)) {
      return { success: false, error: 'INVALID_FORMAT' };
    }

    const stats = restoreBackupPayload(parsed);
    return {
      success: true,
      applicationsCount: stats.applicationsCount,
    };
  } catch (err: unknown) {
    console.warn('Failed to import JSON backup:', err);
    return { success: false, error: err instanceof Error ? err.message : 'Restore error' };
  }
}
