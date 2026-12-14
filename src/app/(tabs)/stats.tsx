import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { router, useFocusEffect } from 'expo-router';

import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppStore } from '../../store/useAppStore';
import { getApplicationStats } from '../../db/applications';
import { Radii, StatusColorPresets } from '../../constants/theme';
import { JOB_SOURCES } from '../../constants/defaults';
import { StatusItem } from '../../types';
import { EmptyState } from '../../components/EmptyState';
import { DotMatrixBackdrop } from '../../components/DotMatrixBackdrop';

interface StatsData {
  total: number;
  active: number;
  responded: number;
  interviewOrTest: number;
  responseRate: number;
  statusCounts: { status: StatusItem; count: number }[];
  sourceCounts: { source: string; total: number; active: number }[];
}

export default function StatsScreen() {
  const { t, i18n } = useTranslation();
  const { colors, isDark } = useAppTheme();
  const dataVersion = useAppStore((state) => state.dataVersion);
  const lang = (i18n.language === 'en' ? 'en' : 'id') as 'id' | 'en';

  const [stats, setStats] = useState<StatsData>({
    total: 0,
    active: 0,
    responded: 0,
    interviewOrTest: 0,
    responseRate: 0,
    statusCounts: [],
    sourceCounts: [],
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const loadStats = useCallback(() => {
    try {
      setLoadError(false);
      setStats(getApplicationStats());
    } catch (e) {
      console.warn('Error loading stats:', e);
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void dataVersion;
      loadStats();
    }, [loadStats, dataVersion])
  );

  const handleRefresh = () => {
    setRefreshing(true);
    loadStats();
    setRefreshing(false);
  };

  const getSourceLabel = (key: string) => {
    const found = JOB_SOURCES.find((s) => s.key === key);
    return found ? (lang === 'en' ? found.labelEn : found.labelId) : key;
  };

  const cardSurface = isDark ? colors.surface : colors.surfaceSecondary;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <DotMatrixBackdrop width={260} height={150} variant="top-right" />
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
          {t('stats.title')}
        </Text>
      </View>

      {isLoading ? (
        <View style={styles.loadingState}>
          <ActivityIndicator size="small" color={colors.accent} />
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
            {t('common.loadingStats')}
          </Text>
        </View>
      ) : loadError ? (
        <EmptyState variant="error" onAction={loadStats} />
      ) : stats.total === 0 ? (
        <EmptyState variant="empty" onAction={() => router.push('/application/new')} />
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={colors.accent}
            />
          }
        >
          <View
            style={[
              styles.heroCard,
              {
                backgroundColor: cardSurface,
                borderColor: colors.borderSubtle,
              },
            ]}
          >
            <Text style={[styles.questionTitle, { color: colors.textSecondary }]}>
              {t('stats.responseQuestion')}
            </Text>

            <View style={styles.heroRateRow}>
              <Text style={[styles.heroRateNumber, { color: colors.matrix }]}>
                {stats.responseRate}%
              </Text>
              <Text style={[styles.heroRateLabel, { color: colors.textSecondary }]}>
                {t('stats.responseSummary', {
                  responded: stats.responded,
                  total: stats.total,
                })}
              </Text>
            </View>

            <View style={[styles.heroDivider, { backgroundColor: colors.border }]} />

            <View style={styles.inlineMetrics}>
              <View style={styles.inlineMetricItem}>
                <Text style={[styles.inlineMetricVal, { color: colors.textPrimary }]}>
                  {stats.total}
                </Text>
                <Text style={[styles.inlineMetricLabel, { color: colors.textSecondary }]}>
                  {t('stats.totalApplications')}
                </Text>
              </View>

              <View style={[styles.verticalDivider, { backgroundColor: colors.border }]} />

              <View style={styles.inlineMetricItem}>
                <Text style={[styles.inlineMetricVal, { color: colors.matrix }]}>
                  {stats.active}
                </Text>
                <Text style={[styles.inlineMetricLabel, { color: colors.textSecondary }]}>
                  {t('stats.activeProcess')}
                </Text>
              </View>

              <View style={[styles.verticalDivider, { backgroundColor: colors.border }]} />

              <View style={styles.inlineMetricItem}>
                <Text style={[styles.inlineMetricVal, { color: colors.textPrimary }]}>
                  {stats.interviewOrTest}
                </Text>
                <Text style={[styles.inlineMetricLabel, { color: colors.textSecondary }]}>
                  {t('stats.interviewOrTest')}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
              {t('stats.sourceQuestion')}
            </Text>

            <View style={styles.barGroup}>
              {stats.sourceCounts.map((s) => {
                const percentage = Math.round((s.total / stats.total) * 100);
                return (
                  <View key={s.source} style={styles.barItem}>
                    <View style={styles.barHeader}>
                      <Text style={[styles.barName, { color: colors.textPrimary }]}>
                        {getSourceLabel(s.source)}
                      </Text>
                      <Text style={[styles.barValue, { color: colors.textSecondary }]}>
                        {t('stats.sourceMeta', { total: s.total, active: s.active })}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.progressTrack,
                        { backgroundColor: colors.surfaceHighlight },
                      ]}
                    >
                      <View
                        style={[
                          styles.progressFill,
                          {
                            width: `${Math.max(percentage, 4)}%`,
                            backgroundColor: colors.matrix,
                          },
                        ]}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          </View>

          <View style={[styles.sectionDivider, { backgroundColor: colors.border }]} />

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
              {t('stats.statusQuestion')}
            </Text>

            <View style={styles.barGroup}>
              {stats.statusCounts
                .filter((item) => item.count > 0)
                .map((item) => {
                  const percentage = Math.round((item.count / stats.total) * 100);
                  const preset =
                    StatusColorPresets[item.status.colorKey] || StatusColorPresets.slate;
                  const token = isDark ? preset.dark : preset.light;
                  const label = lang === 'en' ? item.status.labelEn : item.status.labelId;

                  return (
                    <View key={item.status.id} style={styles.barItem}>
                      <View style={styles.barHeader}>
                        <Text style={[styles.barName, { color: colors.textPrimary }]}>
                          {label}
                        </Text>
                        <Text style={[styles.barValue, { color: colors.textSecondary }]}>
                          {item.count} ({percentage}%)
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.progressTrack,
                          { backgroundColor: colors.surfaceHighlight },
                        ]}
                      >
                        <View
                          style={[
                            styles.progressFill,
                            {
                              width: `${Math.max(percentage, 4)}%`,
                              backgroundColor: token.text,
                            },
                          ]}
                        />
                      </View>
                    </View>
                  );
                })}
            </View>
          </View>
        </ScrollView>
      )}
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
  loadingState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 24,
  },
  loadingText: {
    fontSize: 14,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 48,
    gap: 24,
  },
  heroCard: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: 20,
    gap: 14,
  },
  questionTitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  heroRateRow: {
    gap: 4,
  },
  heroRateNumber: {
    fontSize: 40,
    fontWeight: '600',
    lineHeight: 46,
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  heroRateLabel: {
    fontSize: 14,
    lineHeight: 20,
  },
  heroDivider: {
    height: 1,
  },
  inlineMetrics: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inlineMetricItem: {
    flex: 1,
    gap: 2,
  },
  inlineMetricVal: {
    fontSize: 21,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  inlineMetricLabel: {
    fontSize: 12,
  },
  verticalDivider: {
    width: 1,
    height: 32,
    marginHorizontal: 12,
  },
  section: {
    gap: 14,
  },
  sectionDivider: {
    height: 1,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  barGroup: {
    gap: 14,
  },
  barItem: {
    gap: 6,
  },
  barHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: 12,
  },
  barName: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
  barValue: {
    fontSize: 13,
    fontVariant: ['tabular-nums'],
  },
  progressTrack: {
    height: 8,
    borderRadius: Radii.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: Radii.full,
  },
});
