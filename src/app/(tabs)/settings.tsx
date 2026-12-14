import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppStore } from '../../store/useAppStore';
import { Radii } from '../../constants/theme';
import { ThemeMode } from '../../types';
import { exportApplicationsToCsv, exportBackupToJson, importBackupFromJson } from '../../utils/export';
import { clearAllData, getApplications, getApplicationStats } from '../../db/applications';
import { cancelAllFollowUpReminders, scheduleFollowUpReminder } from '../../utils/notifications';

export default function SettingsScreen() {
  const { t } = useTranslation();
  const { colors, isDark, themeMode } = useAppTheme();
  const language = useAppStore((state) => state.language);
  const setThemeMode = useAppStore((state) => state.setThemeMode);
  const setLanguage = useAppStore((state) => state.setLanguage);
  const triggerDataRefresh = useAppStore((state) => state.triggerDataRefresh);

  const [exportingCsv, setExportingCsv] = useState<boolean>(false);
  const [exportingJson, setExportingJson] = useState<boolean>(false);
  const [importingJson, setImportingJson] = useState<boolean>(false);

  const handleExportCsv = async () => {
    const stats = getApplicationStats();
    if (stats.total === 0) {
      Alert.alert(t('settings.exportEmptyTitle'), t('settings.exportEmptyDesc'));
      return;
    }

    setExportingCsv(true);
    const result = await exportApplicationsToCsv();
    setExportingCsv(false);
    if (!result.success && result.error) {
      Alert.alert(t('settings.exportFailed'), result.error);
    }
  };

  const handleExportJson = async () => {
    const stats = getApplicationStats();
    if (stats.total === 0) {
      Alert.alert(t('settings.exportEmptyTitle'), t('settings.exportEmptyDesc'));
      return;
    }

    setExportingJson(true);
    const result = await exportBackupToJson();
    setExportingJson(false);
    if (!result.success && result.error) {
      Alert.alert(t('settings.exportFailed'), result.error);
    }
  };

  const handleImportJson = () => {
    Alert.alert(
      t('settings.importConfirmTitle'),
      t('settings.importConfirmDesc'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.confirm'),
          onPress: async () => {
            setImportingJson(true);
            const result = await importBackupFromJson();
            setImportingJson(false);

            if (result.canceled) return;
            if (!result.success) {
              const message =
                result.error === 'INVALID_JSON' || result.error === 'INVALID_FORMAT'
                  ? t('settings.importInvalidError')
                  : result.error || t('settings.importInvalidError');
              Alert.alert(t('settings.exportFailed'), message);
              return;
            }

            await cancelAllFollowUpReminders();
            const restored = getApplications({ tab: 'ACTIVE' });
            for (const app of restored) {
              if (app.followUpDate) {
                await scheduleFollowUpReminder({
                  applicationId: app.id,
                  companyName: app.companyName,
                  position: app.position,
                  followUpDate: app.followUpDate,
                  lang: language,
                });
              }
            }

            triggerDataRefresh();
            Alert.alert(
              t('settings.importSuccessTitle'),
              t('settings.importSuccessDesc', { count: result.applicationsCount ?? 0 })
            );
          },
        },
      ]
    );
  };

  const handleClearAllData = () => {
    Alert.alert(
      t('settings.clearDataConfirmTitle'),
      t('settings.clearDataConfirmDesc'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: () => {
            clearAllData();
            cancelAllFollowUpReminders().catch(() => {});
            triggerDataRefresh();
            Alert.alert(t('settings.clearDataDoneTitle'), t('settings.clearDataDoneDesc'));
          },
        },
      ]
    );
  };

  const cardSurface = isDark ? colors.surface : colors.surfaceSecondary;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
          {t('settings.title')}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.group}>
          <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
            {t('settings.theme')}
          </Text>
          <View
            style={[
              styles.card,
              { backgroundColor: cardSurface, borderColor: colors.borderSubtle },
            ]}
          >
            {(['light', 'dark', 'system'] as ThemeMode[]).map((mode, index, arr) => {
              const isSelected = themeMode === mode;
              const isLast = index === arr.length - 1;
              const iconName: keyof typeof Ionicons.glyphMap =
                mode === 'dark'
                  ? 'moon-outline'
                  : mode === 'light'
                  ? 'sunny-outline'
                  : 'phone-portrait-outline';
              const label =
                mode === 'dark'
                  ? t('settings.themeDark')
                  : mode === 'light'
                  ? t('settings.themeLight')
                  : t('settings.themeSystem');

              return (
                <TouchableOpacity
                  key={mode}
                  style={[
                    styles.row,
                    !isLast && { borderBottomColor: colors.border, borderBottomWidth: 1 },
                  ]}
                  onPress={() => setThemeMode(mode)}
                  activeOpacity={0.75}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isSelected }}
                >
                  <View style={styles.rowLeft}>
                    <Ionicons
                      name={iconName}
                      size={20}
                      color={isSelected ? colors.accent : colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.rowText,
                        {
                          color: colors.textPrimary,
                          fontWeight: isSelected ? '600' : '400',
                        },
                      ]}
                    >
                      {label}
                    </Text>
                  </View>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.group}>
          <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
            {t('settings.language')}
          </Text>
          <View
            style={[
              styles.card,
              { backgroundColor: cardSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <TouchableOpacity
              style={[styles.row, { borderBottomColor: colors.border, borderBottomWidth: 1 }]}
              onPress={() => setLanguage('id')}
              activeOpacity={0.75}
              accessibilityRole="radio"
              accessibilityState={{ selected: language === 'id' }}
            >
              <View style={styles.rowLeft}>
                <View style={[styles.langBadge, { borderColor: colors.borderStrong }]}>
                  <Text style={[styles.langBadgeText, { color: colors.textSecondary }]}>
                    {t('settings.langIdCode')}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.rowText,
                    {
                      color: colors.textPrimary,
                      fontWeight: language === 'id' ? '600' : '400',
                    },
                  ]}
                >
                  {t('settings.langId')}
                </Text>
              </View>
              {language === 'id' && (
                <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.row}
              onPress={() => setLanguage('en')}
              activeOpacity={0.75}
              accessibilityRole="radio"
              accessibilityState={{ selected: language === 'en' }}
            >
              <View style={styles.rowLeft}>
                <View style={[styles.langBadge, { borderColor: colors.borderStrong }]}>
                  <Text style={[styles.langBadgeText, { color: colors.textSecondary }]}>
                    {t('settings.langEnCode')}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.rowText,
                    {
                      color: colors.textPrimary,
                      fontWeight: language === 'en' ? '600' : '400',
                    },
                  ]}
                >
                  {t('settings.langEn')}
                </Text>
              </View>
              {language === 'en' && (
                <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.group}>
          <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
            {t('settings.general')}
          </Text>
          <View
            style={[
              styles.card,
              { backgroundColor: cardSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <TouchableOpacity
              style={styles.row}
              onPress={() => router.push('/statuses')}
              activeOpacity={0.75}
              accessibilityRole="button"
            >
              <View style={styles.rowLeft}>
                <Ionicons name="layers-outline" size={20} color={colors.accent} />
                <View style={styles.rowTextBlock}>
                  <Text style={[styles.rowText, { color: colors.textPrimary, fontWeight: '500' }]}>
                    {t('settings.customStatuses')}
                  </Text>
                  <Text style={[styles.rowSubtext, { color: colors.textSecondary }]}>
                    {t('settings.customStatusesDesc')}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.group}>
          <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>
            {t('settings.dataAndBackup')}
          </Text>
          <View
            style={[
              styles.card,
              { backgroundColor: cardSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <TouchableOpacity
              style={[styles.row, { borderBottomColor: colors.border, borderBottomWidth: 1 }]}
              onPress={handleExportCsv}
              disabled={exportingCsv}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityState={{ busy: exportingCsv }}
            >
              <View style={styles.rowLeft}>
                <Ionicons name="download-outline" size={20} color={colors.accent} />
                <View style={styles.rowTextBlock}>
                  <Text style={[styles.rowText, { color: colors.textPrimary, fontWeight: '500' }]}>
                    {t('settings.exportCsv')}
                  </Text>
                  <Text style={[styles.rowSubtext, { color: colors.textSecondary }]}>
                    {t('settings.exportCsvDesc')}
                  </Text>
                </View>
              </View>
              {exportingCsv ? (
                <ActivityIndicator size="small" color={colors.accent} />
              ) : (
                <Ionicons name="share-outline" size={18} color={colors.accent} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, { borderBottomColor: colors.border, borderBottomWidth: 1 }]}
              onPress={handleExportJson}
              disabled={exportingJson}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityState={{ busy: exportingJson }}
            >
              <View style={styles.rowLeft}>
                <Ionicons name="archive-outline" size={20} color={colors.accent} />
                <View style={styles.rowTextBlock}>
                  <Text style={[styles.rowText, { color: colors.textPrimary, fontWeight: '500' }]}>
                    {t('settings.exportJson')}
                  </Text>
                  <Text style={[styles.rowSubtext, { color: colors.textSecondary }]}>
                    {t('settings.exportJsonDesc')}
                  </Text>
                </View>
              </View>
              {exportingJson ? (
                <ActivityIndicator size="small" color={colors.accent} />
              ) : (
                <Ionicons name="share-outline" size={18} color={colors.accent} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.row, { borderBottomColor: colors.border, borderBottomWidth: 1 }]}
              onPress={handleImportJson}
              disabled={importingJson}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityState={{ busy: importingJson }}
            >
              <View style={styles.rowLeft}>
                <Ionicons name="cloud-upload-outline" size={20} color={colors.accent} />
                <View style={styles.rowTextBlock}>
                  <Text style={[styles.rowText, { color: colors.textPrimary, fontWeight: '500' }]}>
                    {t('settings.importJson')}
                  </Text>
                  <Text style={[styles.rowSubtext, { color: colors.textSecondary }]}>
                    {t('settings.importJsonDesc')}
                  </Text>
                </View>
              </View>
              {importingJson ? (
                <ActivityIndicator size="small" color={colors.accent} />
              ) : (
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.row}
              onPress={handleClearAllData}
              activeOpacity={0.75}
              accessibilityRole="button"
            >
              <View style={styles.rowLeft}>
                <Ionicons name="trash-outline" size={20} color={colors.danger} />
                <View style={styles.rowTextBlock}>
                  <Text style={[styles.rowText, { color: colors.danger, fontWeight: '500' }]}>
                    {t('settings.clearData')}
                  </Text>
                  <Text style={[styles.rowSubtext, { color: colors.textSecondary }]}>
                    {t('settings.clearDataDesc')}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.aboutContainer}>
          <Text style={[styles.aboutText, { color: colors.textMuted }]}>
            {t('settings.version', { version: '1.0.0' })}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 48,
    gap: 22,
  },
  group: {
    gap: 8,
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: '500',
    paddingHorizontal: 4,
  },
  card: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 54,
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  rowTextBlock: {
    flex: 1,
    gap: 2,
  },
  rowText: {
    fontSize: 15,
  },
  rowSubtext: {
    fontSize: 13,
    lineHeight: 18,
  },
  langBadge: {
    width: 30,
    height: 24,
    borderRadius: Radii.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  aboutContainer: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  aboutText: {
    fontSize: 13,
  },
});
