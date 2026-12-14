import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ApplicationFilterTab, ApplicationSortBy, StatusItem } from '../types';
import { useAppTheme } from '../hooks/useAppTheme';
import { Radii } from '../constants/theme';
import { JOB_SOURCES } from '../constants/defaults';

interface FilterBarProps {
  currentTab: ApplicationFilterTab;
  onTabChange: (tab: ApplicationFilterTab) => void;
  selectedSource: string;
  onSourceChange: (source: string) => void;
  selectedStatusId: string;
  onStatusChange: (statusId: string) => void;
  selectedSort: ApplicationSortBy;
  onSortChange: (sort: ApplicationSortBy) => void;
  followUpOnly: boolean;
  onFollowUpToggle: () => void;
  followUpCount: number;
  allStatuses: StatusItem[];
  counts: {
    total: number;
    active: number;
    completed: number;
  };
}

export function FilterBar({
  currentTab,
  onTabChange,
  selectedSource,
  onSourceChange,
  selectedStatusId,
  onStatusChange,
  selectedSort,
  onSortChange,
  followUpOnly,
  onFollowUpToggle,
  followUpCount,
  allStatuses,
  counts,
}: FilterBarProps) {
  const { t, i18n } = useTranslation();
  const { colors, isDark } = useAppTheme();
  const insets = useSafeAreaInsets();
  const lang = (i18n.language === 'en' ? 'en' : 'id') as 'id' | 'en';

  const [activeModal, setActiveModal] = useState<'source' | 'status' | 'sort' | null>(null);

  const tabs: { key: ApplicationFilterTab; label: string; count: number }[] = [
    { key: 'ALL', label: t('common.all'), count: counts.total },
    { key: 'ACTIVE', label: t('common.active'), count: counts.active },
    { key: 'COMPLETED', label: t('common.completed'), count: counts.completed },
  ];

  const selectedSourceObj = JOB_SOURCES.find((s) => s.key === selectedSource);
  const sourceLabel =
    selectedSource === 'ALL'
      ? t('home.filterSource')
      : selectedSourceObj
      ? lang === 'en'
        ? selectedSourceObj.labelEn
        : selectedSourceObj.labelId
      : selectedSource;

  const selectedStatusObj = allStatuses.find((s) => s.id === selectedStatusId);
  const statusLabel =
    selectedStatusId === 'ALL'
      ? t('home.filterStatus')
      : selectedStatusObj
      ? lang === 'en'
        ? selectedStatusObj.labelEn
        : selectedStatusObj.labelId
      : selectedStatusId;

  const sortOptions: { key: ApplicationSortBy; label: string }[] = [
    { key: 'applied_desc', label: t('home.sortNewest') },
    { key: 'applied_asc', label: t('home.sortOldest') },
    { key: 'company_asc', label: t('home.sortCompanyAZ') },
    { key: 'company_desc', label: t('home.sortCompanyZA') },
    { key: 'updated_desc', label: t('home.sortRecentUpdated') },
  ];
  const sortLabel = sortOptions.find((s) => s.key === selectedSort)?.label || t('home.sortBy');

  const isSourceActive = selectedSource !== 'ALL';
  const isStatusActive = selectedStatusId !== 'ALL';

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.tabTrack,
          {
            backgroundColor: isDark ? colors.surface : colors.surfaceSecondary,
            borderColor: colors.borderSubtle,
          },
        ]}
        accessibilityRole="tablist"
      >
        {tabs.map((tab) => {
          const isActive = currentTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[
                styles.tabItem,
                isActive && {
                  backgroundColor: isDark ? colors.surfaceSecondary : colors.surface,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => onTabChange(tab.key)}
              activeOpacity={0.8}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={`${tab.label} ${tab.count}`}
            >
              <Text
                style={[
                  styles.tabLabel,
                  {
                    color: isActive ? colors.textPrimary : colors.textSecondary,
                    fontWeight: isActive ? '600' : '400',
                  },
                ]}
              >
                {tab.label}
              </Text>
              <Text
                style={[
                  styles.countText,
                  {
                    color: isActive ? colors.accent : colors.textMuted,
                  },
                ]}
              >
                {tab.count}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {(followUpCount > 0 || followUpOnly) && (
          <TouchableOpacity
            style={[
              styles.chip,
              {
                backgroundColor: followUpOnly ? colors.warningSoft : colors.surface,
                borderColor: followUpOnly ? colors.warning : colors.borderStrong,
              },
            ]}
            onPress={onFollowUpToggle}
            activeOpacity={0.75}
            hitSlop={{ top: 4, bottom: 4, left: 2, right: 2 }}
            accessibilityRole="switch"
            accessibilityState={{ checked: followUpOnly }}
            accessibilityLabel={`${t('home.filterFollowUp')} (${followUpCount})`}
          >
            <Ionicons
              name="notifications-outline"
              size={14}
              color={followUpOnly ? colors.warning : colors.textSecondary}
            />
            <Text
              style={[
                styles.chipText,
                { color: followUpOnly ? colors.warning : colors.textPrimary },
              ]}
            >
              {t('home.filterFollowUp')} ({followUpCount})
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[
            styles.chip,
            {
              backgroundColor: isSourceActive ? colors.accentSoft : colors.surface,
              borderColor: isSourceActive ? colors.accent : colors.borderStrong,
            },
          ]}
          onPress={() => setActiveModal('source')}
          activeOpacity={0.75}
          hitSlop={{ top: 4, bottom: 4, left: 2, right: 2 }}
          accessibilityRole="button"
          accessibilityLabel={sourceLabel}
        >
          <Text
            style={[
              styles.chipText,
              { color: isSourceActive ? colors.accent : colors.textPrimary },
            ]}
          >
            {sourceLabel}
          </Text>
          <Ionicons
            name="chevron-down"
            size={14}
            color={isSourceActive ? colors.accent : colors.textSecondary}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.chip,
            {
              backgroundColor: isStatusActive ? colors.accentSoft : colors.surface,
              borderColor: isStatusActive ? colors.accent : colors.borderStrong,
            },
          ]}
          onPress={() => setActiveModal('status')}
          activeOpacity={0.75}
          hitSlop={{ top: 4, bottom: 4, left: 2, right: 2 }}
          accessibilityRole="button"
          accessibilityLabel={statusLabel}
        >
          <Text
            style={[
              styles.chipText,
              { color: isStatusActive ? colors.accent : colors.textPrimary },
            ]}
          >
            {statusLabel}
          </Text>
          <Ionicons
            name="chevron-down"
            size={14}
            color={isStatusActive ? colors.accent : colors.textSecondary}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.chip,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderStrong,
            },
          ]}
          onPress={() => setActiveModal('sort')}
          activeOpacity={0.75}
          hitSlop={{ top: 4, bottom: 4, left: 2, right: 2 }}
          accessibilityRole="button"
          accessibilityLabel={`${t('home.sortBy')}: ${sortLabel}`}
        >
          <Ionicons name="swap-vertical-outline" size={14} color={colors.textSecondary} />
          <Text style={[styles.chipText, { color: colors.textPrimary }]}>{sortLabel}</Text>
          <Ionicons name="chevron-down" size={14} color={colors.textSecondary} />
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={activeModal !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveModal(null)}
      >
        <TouchableWithoutFeedback onPress={() => setActiveModal(null)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View
                style={[
                  styles.modalContent,
                  {
                    backgroundColor: colors.surfaceElevated,
                    borderColor: colors.border,
                    paddingBottom: Math.max(insets.bottom, 16) + 12,
                  },
                ]}
              >
                <View style={[styles.modalHeader, { borderBottomColor: colors.borderSubtle }]}>
                  <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                    {activeModal === 'source'
                      ? t('home.filterSource')
                      : activeModal === 'status'
                      ? t('home.filterStatus')
                      : t('home.sortBy')}
                  </Text>
                  <TouchableOpacity
                    onPress={() => setActiveModal(null)}
                    style={styles.modalCloseBtn}
                    accessibilityRole="button"
                    accessibilityLabel={t('common.close')}
                  >
                    <Ionicons name="close" size={20} color={colors.textSecondary} />
                  </TouchableOpacity>
                </View>

                <ScrollView style={{ maxHeight: 360 }}>
                  {activeModal === 'source' && (
                    <>
                      <TouchableOpacity
                        style={[
                          styles.optionRow,
                          selectedSource === 'ALL' && { backgroundColor: colors.surfaceHighlight },
                        ]}
                        onPress={() => {
                          onSourceChange('ALL');
                          setActiveModal(null);
                        }}
                        accessibilityRole="button"
                        accessibilityState={{ selected: selectedSource === 'ALL' }}
                      >
                        <Text
                          style={[
                            styles.optionText,
                            {
                              color: colors.textPrimary,
                              fontWeight: selectedSource === 'ALL' ? '600' : '400',
                            },
                          ]}
                        >
                          {t('home.filterSource')}
                        </Text>
                        {selectedSource === 'ALL' && (
                          <Ionicons name="checkmark" size={18} color={colors.accent} />
                        )}
                      </TouchableOpacity>
                      {JOB_SOURCES.map((s) => {
                        const isSelected = selectedSource === s.key;
                        const label = lang === 'en' ? s.labelEn : s.labelId;
                        return (
                          <TouchableOpacity
                            key={s.key}
                            style={[
                              styles.optionRow,
                              isSelected && { backgroundColor: colors.surfaceHighlight },
                            ]}
                            onPress={() => {
                              onSourceChange(s.key);
                              setActiveModal(null);
                            }}
                            accessibilityRole="button"
                            accessibilityState={{ selected: isSelected }}
                          >
                            <Text
                              style={[
                                styles.optionText,
                                {
                                  color: colors.textPrimary,
                                  fontWeight: isSelected ? '600' : '400',
                                },
                              ]}
                            >
                              {label}
                            </Text>
                            {isSelected && (
                              <Ionicons name="checkmark" size={18} color={colors.accent} />
                            )}
                          </TouchableOpacity>
                        );
                      })}
                    </>
                  )}

                  {activeModal === 'status' && (
                    <>
                      <TouchableOpacity
                        style={[
                          styles.optionRow,
                          selectedStatusId === 'ALL' && { backgroundColor: colors.surfaceHighlight },
                        ]}
                        onPress={() => {
                          onStatusChange('ALL');
                          setActiveModal(null);
                        }}
                        accessibilityRole="button"
                        accessibilityState={{ selected: selectedStatusId === 'ALL' }}
                      >
                        <Text
                          style={[
                            styles.optionText,
                            {
                              color: colors.textPrimary,
                              fontWeight: selectedStatusId === 'ALL' ? '600' : '400',
                            },
                          ]}
                        >
                          {t('home.filterStatus')}
                        </Text>
                        {selectedStatusId === 'ALL' && (
                          <Ionicons name="checkmark" size={18} color={colors.accent} />
                        )}
                      </TouchableOpacity>
                      {allStatuses.map((st) => {
                        const isSelected = selectedStatusId === st.id;
                        const label = lang === 'en' ? st.labelEn : st.labelId;
                        return (
                          <TouchableOpacity
                            key={st.id}
                            style={[
                              styles.optionRow,
                              isSelected && { backgroundColor: colors.surfaceHighlight },
                            ]}
                            onPress={() => {
                              onStatusChange(st.id);
                              setActiveModal(null);
                            }}
                            accessibilityRole="button"
                            accessibilityState={{ selected: isSelected }}
                          >
                            <Text
                              style={[
                                styles.optionText,
                                {
                                  color: colors.textPrimary,
                                  fontWeight: isSelected ? '600' : '400',
                                },
                              ]}
                            >
                              {label}
                            </Text>
                            {isSelected && (
                              <Ionicons name="checkmark" size={18} color={colors.accent} />
                            )}
                          </TouchableOpacity>
                        );
                      })}
                    </>
                  )}

                  {activeModal === 'sort' &&
                    sortOptions.map((opt) => {
                      const isSelected = selectedSort === opt.key;
                      return (
                        <TouchableOpacity
                          key={opt.key}
                          style={[
                            styles.optionRow,
                            isSelected && { backgroundColor: colors.surfaceHighlight },
                          ]}
                          onPress={() => {
                            onSortChange(opt.key);
                            setActiveModal(null);
                          }}
                          accessibilityRole="button"
                          accessibilityState={{ selected: isSelected }}
                        >
                          <Text
                            style={[
                              styles.optionText,
                              {
                                color: colors.textPrimary,
                                fontWeight: isSelected ? '600' : '400',
                              },
                            ]}
                          >
                            {opt.label}
                          </Text>
                          {isSelected && (
                            <Ionicons name="checkmark" size={18} color={colors.accent} />
                          )}
                        </TouchableOpacity>
                      );
                    })}
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
  },
  tabTrack: {
    flexDirection: 'row',
    borderRadius: Radii.full,
    borderWidth: 1,
    padding: 3,
  },
  tabItem: {
    flex: 1,
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
    gap: 6,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tabLabel: {
    fontSize: 14,
  },
  countText: {
    fontSize: 12,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  chipRow: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 38,
    paddingHorizontal: 14,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    width: '100%',
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    borderWidth: 1,
    borderBottomWidth: 0,
    paddingBottom: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  modalCloseBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -10,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 48,
    paddingHorizontal: 20,
  },
  optionText: {
    fontSize: 15,
  },
});
