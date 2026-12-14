import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams, useFocusEffect } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

import { JobApplication, StatusHistoryItem } from '../../../types';
import {
  getApplicationById,
  deleteApplication,
  updateApplicationStatus,
} from '../../../db/applications';
import { getStatusHistoryByApplicationId } from '../../../db/statuses';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { useAppStore } from '../../../store/useAppStore';
import { Radii } from '../../../constants/theme';
import { StatusBadge } from '../../../components/StatusBadge';
import { StatusPickerModal } from '../../../components/StatusPickerModal';
import { EmptyState } from '../../../components/EmptyState';
import { formatDate, formatRelativeDate, formatSalaryRange } from '../../../utils/format';
import { cancelFollowUpReminder } from '../../../utils/notifications';
import { parseContactLinks } from '../../../utils/jobHelpers';
import { JOB_SOURCES } from '../../../constants/defaults';

export default function ApplicationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const { colors, isDark } = useAppTheme();
  const lang = (i18n.language === 'en' ? 'en' : 'id') as 'id' | 'en';

  const dataVersion = useAppStore((state) => state.dataVersion);
  const triggerDataRefresh = useAppStore((state) => state.triggerDataRefresh);

  const [application, setApplication] = useState<JobApplication | null>(null);
  const [history, setHistory] = useState<StatusHistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [showStatusModal, setShowStatusModal] = useState<boolean>(false);

  const loadDetail = useCallback(() => {
    if (!id) {
      setLoadError(true);
      setLoading(false);
      return;
    }
    try {
      setLoadError(false);
      const data = getApplicationById(id);
      if (!data) {
        router.back();
        return;
      }
      setApplication(data);
      setHistory(getStatusHistoryByApplicationId(id));
    } catch (e) {
      console.warn('Error loading detail:', e);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      void dataVersion;
      loadDetail();
    }, [loadDetail, dataVersion])
  );

  const handleDelete = () => {
    if (!application) return;
    Alert.alert(
      t('detail.deleteConfirmationTitle'),
      t('detail.deleteConfirmationMessage', { company: application.companyName }),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: () => {
            deleteApplication(application.id);
            cancelFollowUpReminder(application.id).catch(() => {});
            triggerDataRefresh();
            router.back();
          },
        },
      ]
    );
  };

  const handleStatusChange = (newStatusId: string, note?: string) => {
    if (!application) return;
    updateApplicationStatus(application.id, newStatusId, note);
    triggerDataRefresh();
    setShowStatusModal(false);
  };

  const handleOpenJobUrl = async (url?: string | null) => {
    if (!url) return;
    try {
      const formattedUrl = url.startsWith('http') ? url : `https://${url}`;
      const canOpen = await Linking.canOpenURL(formattedUrl);
      if (canOpen) {
        await Linking.openURL(formattedUrl);
      } else {
        Alert.alert(t('detail.openLink'), t('detail.openLinkError'));
      }
    } catch {
      Alert.alert(t('detail.openLink'), t('detail.openLinkError'));
    }
  };

  const handleOpenContactLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(t('detail.recruiter'), t('detail.openContactError'));
    }
  };

  const cardSurface = isDark ? colors.surface : colors.surfaceSecondary;

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.centered}>
          <ActivityIndicator size="small" color={colors.accent} />
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
            {t('common.loadingDetail')}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (loadError || !application) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <EmptyState variant="error" onAction={loadDetail} />
      </SafeAreaView>
    );
  }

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
    false
  );

  const contactLinks = parseContactLinks(application.contactInfo);
  const hasContactActions = Boolean(
    contactLinks.whatsappUrl || contactLinks.emailUrl || contactLinks.phoneUrl || contactLinks.webUrl
  );

  const workSetup = [
    application.workType === 'ONSITE'
      ? t('form.onsite')
      : application.workType === 'HYBRID'
      ? t('form.hybrid')
      : application.workType === 'REMOTE'
      ? t('form.remote')
      : null,
    application.employmentType === 'FULL_TIME'
      ? t('form.fullTime')
      : application.employmentType === 'CONTRACT'
      ? t('form.contract')
      : application.employmentType === 'INTERNSHIP'
      ? t('form.internship')
      : application.employmentType === 'FREELANCE'
      ? t('form.freelance')
      : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <View style={[styles.header, { borderBottomColor: colors.borderSubtle }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerBtn}
          accessibilityRole="button"
          accessibilityLabel={t('common.back')}
        >
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
          {t('detail.title')}
        </Text>

        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={() => router.push(`/application/${application.id}/edit`)}
            style={styles.headerBtn}
            accessibilityRole="button"
            accessibilityLabel={t('common.edit')}
          >
            <Ionicons name="pencil-outline" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleDelete}
            style={styles.headerBtn}
            accessibilityRole="button"
            accessibilityLabel={t('common.delete')}
          >
            <Ionicons name="trash-outline" size={20} color={colors.danger} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroBlock}>
          <View style={styles.heroTopRow}>
            <View style={styles.heroTitles}>
              <Text style={[styles.companyTitle, { color: colors.textPrimary }]}>
                {application.companyName}
              </Text>
              <Text style={[styles.positionTitle, { color: colors.textSecondary }]}>
                {application.position}
              </Text>
            </View>

            {application.status && (
              <StatusBadge
                status={application.status}
                showChevron
                size="md"
                accessibilityLabel={t('home.changeStatusA11y', {
                  company: application.companyName,
                })}
                onPress={() => setShowStatusModal(true)}
              />
            )}
          </View>

          <Text style={[styles.appliedMeta, { color: colors.textMuted }]}>
            {t('detail.appliedOn', { date: formatDate(application.appliedDate, lang) })} ·{' '}
            {formatRelativeDate(application.appliedDate, lang)}
          </Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: cardSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
              {t('form.source')}
            </Text>
            <Text style={[styles.infoValue, { color: colors.textPrimary }]}>{sourceLabel}</Text>
          </View>

          {salaryDisplay && (
            <View style={[styles.infoRow, { borderTopColor: colors.border, borderTopWidth: 1 }]}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                {t('detail.salaryRange')}
              </Text>
              <View style={styles.valueStack}>
                <Text style={[styles.infoValue, { color: colors.matrix, fontWeight: '600' }]}>
                  {salaryDisplay}
                </Text>
                {application.salaryType && (
                  <Text style={[styles.infoSubValue, { color: colors.textMuted }]}>
                    {application.salaryType === 'POSTED'
                      ? t('form.salaryTypePosted')
                      : application.salaryType === 'EXPECTED'
                      ? t('form.salaryTypeExpected')
                      : t('form.salaryTypeOffered')}{' '}
                    ·{' '}
                    {application.salaryPeriod === 'YEARLY'
                      ? t('form.yearly')
                      : t('form.monthly')}
                  </Text>
                )}
              </View>
            </View>
          )}

          {workSetup.length > 0 && (
            <View style={[styles.infoRow, { borderTopColor: colors.border, borderTopWidth: 1 }]}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                {t('form.workType')}
              </Text>
              <Text style={[styles.infoValue, { color: colors.textPrimary }]}>{workSetup}</Text>
            </View>
          )}

          {application.location && (
            <View style={[styles.infoRow, { borderTopColor: colors.border, borderTopWidth: 1 }]}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                {t('form.location')}
              </Text>
              <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
                {application.location}
              </Text>
            </View>
          )}

          {(application.contactName || application.contactInfo) && (
            <View style={[styles.infoRow, { borderTopColor: colors.border, borderTopWidth: 1 }]}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                {t('detail.recruiter')}
              </Text>
              <View style={styles.valueStack}>
                {application.contactName && (
                  <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
                    {application.contactName}
                  </Text>
                )}
                {application.contactInfo && (
                  <Text style={[styles.infoSubValue, { color: colors.textSecondary }]}>
                    {application.contactInfo}
                  </Text>
                )}
                {hasContactActions && (
                  <View style={styles.contactActionsRow}>
                    {contactLinks.whatsappUrl && (
                      <TouchableOpacity
                        style={[
                          styles.contactActionChip,
                          { backgroundColor: colors.accentSoft, borderColor: colors.accent },
                        ]}
                        onPress={() => handleOpenContactLink(contactLinks.whatsappUrl!)}
                        activeOpacity={0.75}
                        accessibilityRole="link"
                        accessibilityLabel={t('detail.actionWhatsApp')}
                      >
                        <Ionicons name="logo-whatsapp" size={14} color={colors.accent} />
                        <Text style={[styles.contactActionText, { color: colors.accent }]}>
                          {t('detail.actionWhatsApp')}
                        </Text>
                      </TouchableOpacity>
                    )}
                    {contactLinks.emailUrl && (
                      <TouchableOpacity
                        style={[
                          styles.contactActionChip,
                          { backgroundColor: colors.accentSoft, borderColor: colors.accent },
                        ]}
                        onPress={() => handleOpenContactLink(contactLinks.emailUrl!)}
                        activeOpacity={0.75}
                        accessibilityRole="link"
                        accessibilityLabel={t('detail.actionEmail')}
                      >
                        <Ionicons name="mail-outline" size={14} color={colors.accent} />
                        <Text style={[styles.contactActionText, { color: colors.accent }]}>
                          {t('detail.actionEmail')}
                        </Text>
                      </TouchableOpacity>
                    )}
                    {contactLinks.phoneUrl && (
                      <TouchableOpacity
                        style={[
                          styles.contactActionChip,
                          { backgroundColor: colors.secondaryButtonBg, borderColor: colors.borderStrong },
                        ]}
                        onPress={() => handleOpenContactLink(contactLinks.phoneUrl!)}
                        activeOpacity={0.75}
                        accessibilityRole="link"
                        accessibilityLabel={t('detail.actionCall')}
                      >
                        <Ionicons name="call-outline" size={14} color={colors.textPrimary} />
                        <Text style={[styles.contactActionText, { color: colors.textPrimary }]}>
                          {t('detail.actionCall')}
                        </Text>
                      </TouchableOpacity>
                    )}
                    {contactLinks.webUrl && (
                      <TouchableOpacity
                        style={[
                          styles.contactActionChip,
                          { backgroundColor: colors.accentSoft, borderColor: colors.accent },
                        ]}
                        onPress={() => handleOpenContactLink(contactLinks.webUrl!)}
                        activeOpacity={0.75}
                        accessibilityRole="link"
                        accessibilityLabel={t('detail.actionOpenContact')}
                      >
                        <Ionicons name="open-outline" size={14} color={colors.accent} />
                        <Text style={[styles.contactActionText, { color: colors.accent }]}>
                          {t('detail.actionOpenContact')}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </View>
            </View>
          )}

          {application.followUpDate && (
            <View style={[styles.infoRow, { borderTopColor: colors.border, borderTopWidth: 1 }]}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                {t('form.followUpDate')}
              </Text>
              <Text style={[styles.infoValue, { color: colors.warning, fontWeight: '600' }]}>
                {formatDate(application.followUpDate, lang)}
              </Text>
            </View>
          )}
        </View>

        {application.jobUrl && (
          <TouchableOpacity
            style={[
              styles.linkBtn,
              {
                backgroundColor: colors.secondaryButtonBg,
                borderColor: colors.borderStrong,
              },
            ]}
            onPress={() => handleOpenJobUrl(application.jobUrl)}
            activeOpacity={0.75}
            accessibilityRole="link"
          >
            <Ionicons name="open-outline" size={16} color={colors.accent} />
            <Text style={[styles.linkBtnText, { color: colors.accent }]}>
              {t('detail.openLink')}
            </Text>
          </TouchableOpacity>
        )}

        {application.notes && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
              {t('form.notes')}
            </Text>
            <Text style={[styles.notesText, { color: colors.textSecondary }]}>
              {application.notes}
            </Text>
          </View>
        )}

        <View style={[styles.sectionDivider, { backgroundColor: colors.border }]} />

        <View style={styles.section}>
          <View style={styles.timelineHeader}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
              {t('detail.timeline')}
            </Text>
            <TouchableOpacity
              style={[styles.updateBtn, { backgroundColor: colors.primaryButtonBg }]}
              onPress={() => setShowStatusModal(true)}
              activeOpacity={0.8}
              accessibilityRole="button"
            >
              <Text style={[styles.updateBtnText, { color: colors.primaryButtonText }]}>
                {t('detail.addStatusUpdate')}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.timelineList}>
            {history.map((item, index) => {
              const isFirst = index === 0;
              const isLast = index === history.length - 1;
              return (
                <View key={item.id} style={styles.timelineRow}>
                  <View style={styles.timelineIndicator}>
                    <View
                      style={[
                        styles.timelineDot,
                        {
                          backgroundColor: isFirst ? colors.accent : colors.borderStrong,
                        },
                      ]}
                    />
                    {!isLast && (
                      <View style={[styles.timelineLine, { backgroundColor: colors.border }]} />
                    )}
                  </View>

                  <View style={styles.timelineBody}>
                    <View style={styles.timelineTop}>
                      {item.toStatus && <StatusBadge status={item.toStatus} size="sm" />}
                      <Text style={[styles.timelineDate, { color: colors.textMuted }]}>
                        {formatDate(item.changedAt.split('T')[0], lang)}
                      </Text>
                    </View>

                    {item.note && (
                      <Text style={[styles.timelineNote, { color: colors.textSecondary }]}>
                        {item.note}
                      </Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <StatusPickerModal
        visible={showStatusModal}
        currentStatusId={application.statusId}
        companyName={application.companyName}
        onClose={() => setShowStatusModal(false)}
        onSelectStatus={handleStatusChange}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  loadingText: {
    fontSize: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  headerBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 48,
    gap: 20,
  },
  heroBlock: {
    gap: 8,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  heroTitles: {
    flex: 1,
    gap: 4,
  },
  companyTitle: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 28,
    letterSpacing: -0.4,
  },
  positionTitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  appliedMeta: {
    fontSize: 13,
  },
  card: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    paddingHorizontal: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
    paddingVertical: 14,
  },
  infoLabel: {
    fontSize: 14,
    width: 104,
  },
  valueStack: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'right',
    flex: 1,
    fontVariant: ['tabular-nums'],
  },
  infoSubValue: {
    fontSize: 12,
    textAlign: 'right',
  },
  contactActionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 8,
  },
  contactActionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  contactActionText: {
    fontSize: 12,
    fontWeight: '600',
  },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  linkBtnText: {
    fontSize: 15,
    fontWeight: '500',
  },
  section: {
    gap: 12,
  },
  sectionDivider: {
    height: 1,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  notesText: {
    fontSize: 15,
    lineHeight: 24,
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  updateBtn: {
    minHeight: 40,
    paddingHorizontal: 16,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  updateBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
  timelineList: {
    paddingTop: 4,
  },
  timelineRow: {
    flexDirection: 'row',
    minHeight: 54,
  },
  timelineIndicator: {
    width: 20,
    alignItems: 'center',
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 7,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: 4,
  },
  timelineBody: {
    flex: 1,
    paddingLeft: 10,
    paddingBottom: 18,
    gap: 6,
  },
  timelineTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  timelineDate: {
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  timelineNote: {
    fontSize: 14,
    lineHeight: 20,
  },
});
