import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';

import {
  ApplicationFilterTab,
  ApplicationSortBy,
  JobApplication,
  StatusItem,
} from '../../types';
import {
  getApplications,
  getApplicationStats,
  updateApplicationStatus,
} from '../../db/applications';
import { getAllStatuses } from '../../db/statuses';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppStore } from '../../store/useAppStore';
import { Radii } from '../../constants/theme';
import { ApplicationCard } from '../../components/ApplicationCard';
import { FilterBar } from '../../components/FilterBar';
import { EmptyState } from '../../components/EmptyState';
import { StatusPickerModal } from '../../components/StatusPickerModal';
import { DotMatrixBackdrop } from '../../components/DotMatrixBackdrop';
import { getFollowUpStatus } from '../../utils/jobHelpers';
import { cancelFollowUpReminder } from '../../utils/notifications';

export default function ApplicationsScreen() {
  const { t } = useTranslation();
  const { colors, isDark } = useAppTheme();
  const dataVersion = useAppStore((state) => state.dataVersion);
  const triggerDataRefresh = useAppStore((state) => state.triggerDataRefresh);

  const [search, setSearch] = useState<string>('');
  const [searchFocused, setSearchFocused] = useState<boolean>(false);
  const [currentTab, setCurrentTab] = useState<ApplicationFilterTab>('ALL');
  const [selectedSource, setSelectedSource] = useState<string>('ALL');
  const [selectedStatusId, setSelectedStatusId] = useState<string>('ALL');
  const [selectedSort, setSelectedSort] = useState<ApplicationSortBy>('applied_desc');
  const [followUpOnly, setFollowUpOnly] = useState<boolean>(false);

  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [allStatuses, setAllStatuses] = useState<StatusItem[]>([]);
  const [counts, setCounts] = useState({ total: 0, active: 0, completed: 0, followUp: 0 });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [statusModalApp, setStatusModalApp] = useState<JobApplication | null>(null);

  const loadData = useCallback(() => {
    try {
      setLoadError(false);
      const stats = getApplicationStats();
      const allAppList = getApplications({
        tab: currentTab,
        search,
        source: selectedSource,
        statusId: selectedStatusId,
        sortBy: selectedSort,
      });
      const statuses = getAllStatuses();

      const activeApplications = getApplications({ tab: 'ACTIVE' });
      const followUpCount = activeApplications.filter((app) => getFollowUpStatus(app).needed).length;
      const filteredList = followUpOnly
        ? allAppList.filter((app) => getFollowUpStatus(app).needed)
        : allAppList;

      setApplications(filteredList);
      setAllStatuses(statuses);
      setCounts({
        total: stats.total,
        active: stats.active,
        completed: Math.max(0, stats.total - stats.active),
        followUp: followUpCount,
      });
    } catch (e) {
      console.warn('Error loading applications list:', e);
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  }, [currentTab, search, selectedSource, selectedStatusId, selectedSort, followUpOnly]);

  useFocusEffect(
    useCallback(() => {
      void dataVersion;
      loadData();
    }, [loadData, dataVersion])
  );

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadData();
    setIsRefreshing(false);
  };

  const handleStatusChange = (newStatusId: string, note?: string) => {
    if (!statusModalApp) return;
    updateApplicationStatus(statusModalApp.id, newStatusId, note);
    const nextStatus = allStatuses.find((s) => s.id === newStatusId);
    if (nextStatus?.group === 'COMPLETED') {
      cancelFollowUpReminder(statusModalApp.id).catch(() => {});
    }
    triggerDataRefresh();
    setStatusModalApp(null);
  };

  const isFiltered =
    search.trim().length > 0 ||
    selectedSource !== 'ALL' ||
    selectedStatusId !== 'ALL' ||
    currentTab !== 'ALL' ||
    followUpOnly;

  const handleResetFilter = () => {
    setSearch('');
    setSelectedSource('ALL');
    setSelectedStatusId('ALL');
    setCurrentTab('ALL');
    setFollowUpOnly(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <DotMatrixBackdrop width={260} height={150} variant="top-right" />
      <View style={styles.header}>
        <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>
          {t('common.appName')}
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          {t('home.summary', { total: counts.total, active: counts.active })}
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: colors.surface,
              borderColor: searchFocused ? colors.borderFocus : colors.borderStrong,
            },
          ]}
        >
          <Ionicons name="search-outline" size={18} color={colors.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: colors.textPrimary }]}
            placeholder={t('common.search')}
            placeholderTextColor={colors.textMuted}
            value={search}
            onChangeText={setSearch}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            returnKeyType="search"
            accessibilityLabel={t('common.search')}
          />
          {search.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearch('')}
              style={styles.clearSearchBtn}
              accessibilityRole="button"
              accessibilityLabel={t('common.clearSearch')}
            >
              <Ionicons name="close-circle" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FilterBar
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        selectedSource={selectedSource}
        onSourceChange={setSelectedSource}
        selectedStatusId={selectedStatusId}
        onStatusChange={setSelectedStatusId}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
        followUpOnly={followUpOnly}
        onFollowUpToggle={() => setFollowUpOnly((prev) => !prev)}
        followUpCount={counts.followUp}
        allStatuses={allStatuses}
        counts={counts}
      />

      {isLoading ? (
        <View style={styles.loadingState}>
          <ActivityIndicator size="small" color={colors.accent} />
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
            {t('common.loading')}
          </Text>
        </View>
      ) : loadError ? (
        <EmptyState variant="error" onAction={loadData} />
      ) : (
        <FlatList
          data={applications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ApplicationCard
              application={item}
              onPressStatus={(app) => setStatusModalApp(app)}
            />
          )}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor={colors.accent}
            />
          }
          ListEmptyComponent={
            <EmptyState
              variant={isFiltered && counts.total > 0 ? 'filtered' : 'empty'}
              onAction={
                isFiltered && counts.total > 0
                  ? handleResetFilter
                  : () => router.push('/application/new')
              }
            />
          }
        />
      )}

      {!loadError && (
        <TouchableOpacity
          style={[
            styles.fab,
            {
              backgroundColor: colors.primaryButtonBg,
              shadowColor: isDark ? '#000000' : '#0B0B0B',
            },
          ]}
          onPress={() => router.push('/application/new')}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel={t('common.addApplication')}
        >
          <Ionicons name="add" size={20} color={colors.primaryButtonText} />
          <Text style={[styles.fabText, { color: colors.primaryButtonText }]}>
            {t('common.addApplication')}
          </Text>
        </TouchableOpacity>
      )}

      {statusModalApp && (
        <StatusPickerModal
          visible={statusModalApp !== null}
          currentStatusId={statusModalApp.statusId}
          companyName={statusModalApp.companyName}
          onClose={() => setStatusModalApp(null)}
          onSelectStatus={handleStatusChange}
        />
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
    gap: 2,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    fontWeight: '400',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 6,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 6,
    height: 48,
    borderRadius: Radii.full,
    borderWidth: 1,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  clearSearchBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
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
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 104,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 48,
    paddingHorizontal: 20,
    borderRadius: Radii.full,
    elevation: 4,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
  },
  fabText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
