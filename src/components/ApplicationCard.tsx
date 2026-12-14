import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

import { JobApplication } from '../types';
import { StatusBadge } from './StatusBadge';
import { useAppTheme } from '../hooks/useAppTheme';
import { Radii } from '../constants/theme';
import { formatDate, formatRelativeDate, formatSalaryRange } from '../utils/format';
import { getFollowUpStatus } from '../utils/jobHelpers';
import { JOB_SOURCES } from '../constants/defaults';

interface ApplicationCardProps {
  application: JobApplication;
  onPressStatus: (application: JobApplication) => void;
}

export function ApplicationCard({ application, onPressStatus }: ApplicationCardProps) {
  const { t, i18n } = useTranslation();
  const { colors, isDark } = useAppTheme();
  const lang = (i18n.language === 'en' ? 'en' : 'id') as 'id' | 'en';

  const sourceDef = JOB_SOURCES.find((s) => s.key === application.source);
  const sourceLabel =
    application.source === 'OTHER' && application.sourceOther
      ? application.sourceOther
      : sourceDef
      ? lang === 'en'
        ? sourceDef.labelEn
        : sourceDef.labelId
      : application.source;

  const salaryDisplay = formatSalaryRange(
    application.salaryMin,
    application.salaryMax,
    application.salaryCurrency,
    true
  );

  const workTypeLabel = application.workType
    ? application.workType === 'ONSITE'
      ? t('form.onsite')
      : application.workType === 'HYBRID'
      ? t('form.hybrid')
      : t('form.remote')
    : null;

  const locationSummary = [application.location, workTypeLabel].filter(Boolean).join(' · ');
  const followUp = getFollowUpStatus(application);

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: isDark ? colors.surface : colors.surfaceSecondary,
          borderColor: colors.borderSubtle,
        },
      ]}
      onPress={() => router.push(`/application/${application.id}`)}
      activeOpacity={0.78}
      accessibilityRole="button"
      accessibilityLabel={`${application.companyName}, ${application.position}`}
    >
      <View style={styles.topRow}>
        <View style={styles.titleBlock}>
          <Text
            style={[styles.companyName, { color: colors.textPrimary }]}
            numberOfLines={1}
          >
            {application.companyName}
          </Text>
          <Text
            style={[styles.position, { color: colors.textSecondary }]}
            numberOfLines={1}
          >
            {application.position}
          </Text>
        </View>

        {application.status && (
          <StatusBadge
            status={application.status}
            showChevron
            size="sm"
            accessibilityLabel={t('home.changeStatusA11y', { company: application.companyName })}
            onPress={() => onPressStatus(application)}
          />
        )}
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <View style={styles.bottomRow}>
        <View style={styles.leftMeta}>
          <Text style={[styles.sourceText, { color: colors.textSecondary }]} numberOfLines={1}>
            {sourceLabel}
          </Text>
          {locationSummary.length > 0 && (
            <Text style={[styles.metaText, { color: colors.textMuted }]} numberOfLines={1}>
              · {locationSummary}
            </Text>
          )}
        </View>

        <Text
          style={[
            styles.rightMeta,
            { color: salaryDisplay ? colors.matrix : colors.textMuted },
          ]}
          numberOfLines={1}
        >
          {salaryDisplay || formatRelativeDate(application.appliedDate, lang)}
        </Text>
      </View>

      {salaryDisplay && (
        <View style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={12} color={colors.textMuted} />
          <Text style={[styles.dateText, { color: colors.textMuted }]}>
            {formatDate(application.appliedDate, lang)} · {formatRelativeDate(application.appliedDate, lang)}
          </Text>
        </View>
      )}

      {followUp.needed && (
        <View
          style={[
            styles.followUpBanner,
            {
              backgroundColor: colors.warningSoft,
            },
          ]}
        >
          <Ionicons name="notifications-outline" size={13} color={colors.warning} />
          <Text style={[styles.followUpText, { color: colors.warning }]}>
            {followUp.reason === 'scheduled'
              ? t('home.followUpDue')
              : t('home.followUpStale', { count: followUp.daysWaiting })}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
    gap: 2,
  },
  companyName: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    letterSpacing: -0.2,
  },
  position: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  divider: {
    height: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  leftMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flex: 1,
  },
  sourceText: {
    fontSize: 13,
    fontWeight: '500',
  },
  metaText: {
    fontSize: 13,
    fontWeight: '400',
    flexShrink: 1,
  },
  rightMeta: {
    fontSize: 13,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '400',
  },
  followUpBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
  },
  followUpText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
