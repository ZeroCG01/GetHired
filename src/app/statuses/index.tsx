import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

import { StatusColorKey, StatusGroup, StatusItem } from '../../types';
import {
  getAllStatuses,
  createCustomStatus,
  updateCustomStatus,
  deleteCustomStatus,
} from '../../db/statuses';
import { StatusBadge } from '../../components/StatusBadge';
import { Radii, StatusColorPresets } from '../../constants/theme';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppStore } from '../../store/useAppStore';

const PRESET_COLORS: StatusColorKey[] = [
  'cyan',
  'blue',
  'purple',
  'indigo',
  'emerald',
  'amber',
  'orange',
  'rose',
  'slate',
];

export default function StatusesScreen() {
  const { t, i18n } = useTranslation();
  const { colors, isDark } = useAppTheme();
  const insets = useSafeAreaInsets();
  const triggerDataRefresh = useAppStore((state) => state.triggerDataRefresh);

  const [statuses, setStatuses] = useState<StatusItem[]>(() => getAllStatuses());
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editingStatusId, setEditingStatusId] = useState<string | null>(null);
  const [nameId, setNameId] = useState<string>('');
  const [nameEn, setNameEn] = useState<string>('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<StatusColorKey>('cyan');
  const [selectedGroup, setSelectedGroup] = useState<StatusGroup>('ACTIVE');

  const loadStatuses = useCallback(() => {
    setStatuses(getAllStatuses());
  }, []);

  const openCreateModal = () => {
    setEditingStatusId(null);
    setNameId('');
    setNameEn('');
    setNameError(null);
    setSelectedColor('cyan');
    setSelectedGroup('ACTIVE');
    setModalVisible(true);
  };

  const openEditModal = (status: StatusItem) => {
    setEditingStatusId(status.id);
    setNameId(status.labelId);
    setNameEn(status.labelEn);
    setNameError(null);
    setSelectedColor(status.colorKey);
    setSelectedGroup(status.group);
    setModalVisible(true);
  };

  const handleSaveStatus = () => {
    if (!nameId.trim()) {
      setNameError(t('statuses.nameRequired'));
      return;
    }

    try {
      if (editingStatusId) {
        updateCustomStatus(editingStatusId, {
          labelId: nameId.trim(),
          labelEn: nameEn.trim() || nameId.trim(),
          colorKey: selectedColor,
          group: selectedGroup,
        });
      } else {
        createCustomStatus({
          labelId: nameId.trim(),
          labelEn: nameEn.trim() || nameId.trim(),
          colorKey: selectedColor,
          group: selectedGroup,
        });
      }

      triggerDataRefresh();
      loadStatuses();
      setModalVisible(false);
      setEditingStatusId(null);
      setNameId('');
      setNameEn('');
      setNameError(null);
      setSelectedColor('cyan');
      setSelectedGroup('ACTIVE');
    } catch (e) {
      console.warn('Failed to save status:', e);
    }
  };

  const handleDelete = (status: StatusItem) => {
    if (status.isDefault) return;
    const displayName = i18n.language === 'en' ? status.labelEn : status.labelId;

    Alert.alert(
      t('statuses.deleteConfirmTitle'),
      t('statuses.deleteConfirmDesc', { name: displayName }),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: () => {
            const result = deleteCustomStatus(status.id);
            if (!result.success) {
              if (result.errorReason === 'IN_USE') {
                Alert.alert(
                  t('statuses.cannotDeleteTitle'),
                  t('statuses.cannotDeleteUsed', { count: result.usedCount || 0 })
                );
              }
              return;
            }
            triggerDataRefresh();
            loadStatuses();
          },
        },
      ]
    );
  };

  const activeStatuses = statuses.filter((s) => s.group === 'ACTIVE');
  const completedStatuses = statuses.filter((s) => s.group === 'COMPLETED');
  const cardSurface = isDark ? colors.surface : colors.surfaceSecondary;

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
          {t('statuses.title')}
        </Text>

        <TouchableOpacity
          onPress={openCreateModal}
          style={[styles.addBtn, { backgroundColor: colors.primaryButtonBg }]}
          activeOpacity={0.8}
          accessibilityRole="button"
        >
          <Ionicons name="add" size={18} color={colors.primaryButtonText} />
          <Text style={[styles.addBtnText, { color: colors.primaryButtonText }]}>
            {t('statuses.addCustom')}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            {t('statuses.activeGroup')} ({activeStatuses.length})
          </Text>
          <View
            style={[
              styles.listCard,
              { backgroundColor: cardSurface, borderColor: colors.borderSubtle },
            ]}
          >
            {activeStatuses.map((st, index) => {
              const isLast = index === activeStatuses.length - 1;
              return (
                <View
                  key={st.id}
                  style={[
                    styles.statusItemRow,
                    !isLast && { borderBottomColor: colors.border, borderBottomWidth: 1 },
                  ]}
                >
                  <View style={styles.statusLeft}>
                    <StatusBadge status={st} size="md" />
                  </View>

                  {st.isDefault ? (
                    <Text style={[styles.defaultLabel, { color: colors.textMuted }]}>
                      {t('statuses.defaultBadge')}
                    </Text>
                  ) : (
                    <View style={styles.rowActions}>
                      <TouchableOpacity
                        onPress={() => openEditModal(st)}
                        style={styles.actionIconBtn}
                        accessibilityRole="button"
                        accessibilityLabel={`${t('common.edit')} ${st.labelId}`}
                      >
                        <Ionicons name="pencil-outline" size={19} color={colors.textPrimary} />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => handleDelete(st)}
                        style={styles.actionIconBtn}
                        accessibilityRole="button"
                        accessibilityLabel={`${t('common.delete')} ${st.labelId}`}
                      >
                        <Ionicons name="trash-outline" size={19} color={colors.danger} />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            {t('statuses.completedGroup')} ({completedStatuses.length})
          </Text>
          <View
            style={[
              styles.listCard,
              { backgroundColor: cardSurface, borderColor: colors.borderSubtle },
            ]}
          >
            {completedStatuses.map((st, index) => {
              const isLast = index === completedStatuses.length - 1;
              return (
                <View
                  key={st.id}
                  style={[
                    styles.statusItemRow,
                    !isLast && { borderBottomColor: colors.border, borderBottomWidth: 1 },
                  ]}
                >
                  <View style={styles.statusLeft}>
                    <StatusBadge status={st} size="md" />
                  </View>

                  {st.isDefault ? (
                    <Text style={[styles.defaultLabel, { color: colors.textMuted }]}>
                      {t('statuses.defaultBadge')}
                    </Text>
                  ) : (
                    <View style={styles.rowActions}>
                      <TouchableOpacity
                        onPress={() => openEditModal(st)}
                        style={styles.actionIconBtn}
                        accessibilityRole="button"
                        accessibilityLabel={`${t('common.edit')} ${st.labelId}`}
                      >
                        <Ionicons name="pencil-outline" size={19} color={colors.textPrimary} />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => handleDelete(st)}
                        style={styles.actionIconBtn}
                        accessibilityRole="button"
                        accessibilityLabel={`${t('common.delete')} ${st.labelId}`}
                      >
                        <Ionicons name="trash-outline" size={19} color={colors.danger} />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.modalKeyboard}
          >
            <View
              style={[
                styles.modalCard,
                {
                  backgroundColor: colors.surfaceElevated,
                  borderColor: colors.border,
                  paddingBottom: Math.max(insets.bottom, 16) + 12,
                },
              ]}
            >
              <View style={[styles.modalHeader, { borderBottomColor: colors.borderSubtle }]}>
                <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                  {editingStatusId ? t('statuses.editCustom') : t('statuses.addCustom')}
                </Text>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.modalCloseBtn}
                  accessibilityRole="button"
                  accessibilityLabel={t('common.close')}
                >
                  <Ionicons name="close" size={22} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>

              <ScrollView contentContainerStyle={styles.modalBody} keyboardShouldPersistTaps="handled">
                <View style={styles.fieldGroup}>
                  <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                    {t('statuses.nameId')} *
                  </Text>
                  <TextInput
                    style={[
                      styles.input,
                      {
                        backgroundColor: colors.surface,
                        borderColor: nameError ? colors.danger : colors.borderStrong,
                        color: colors.textPrimary,
                      },
                    ]}
                    placeholder={t('statuses.nameIdPlaceholder')}
                    placeholderTextColor={colors.textMuted}
                    value={nameId}
                    onChangeText={(val) => {
                      setNameId(val);
                      if (nameError) setNameError(null);
                    }}
                    accessibilityLabel={t('statuses.nameId')}
                  />
                  {nameError && (
                    <Text style={[styles.errorText, { color: colors.danger }]}>{nameError}</Text>
                  )}
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                    {t('statuses.nameEn')} ({t('common.optional')})
                  </Text>
                  <TextInput
                    style={[
                      styles.input,
                      {
                        backgroundColor: colors.surface,
                        borderColor: colors.borderStrong,
                        color: colors.textPrimary,
                      },
                    ]}
                    placeholder={t('statuses.nameEnPlaceholder')}
                    placeholderTextColor={colors.textMuted}
                    value={nameEn}
                    onChangeText={setNameEn}
                    accessibilityLabel={t('statuses.nameEn')}
                  />
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                    {t('statuses.group')}
                  </Text>
                  <View style={styles.segmentedRow}>
                    <TouchableOpacity
                      style={[
                        styles.segmentedBtn,
                        {
                          backgroundColor:
                            selectedGroup === 'ACTIVE' ? colors.accentSoft : colors.surface,
                          borderColor:
                            selectedGroup === 'ACTIVE' ? colors.accent : colors.borderStrong,
                        },
                      ]}
                      onPress={() => setSelectedGroup('ACTIVE')}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: selectedGroup === 'ACTIVE' }}
                    >
                      <Text
                        style={[
                          styles.segmentedText,
                          {
                            color: selectedGroup === 'ACTIVE' ? colors.accent : colors.textPrimary,
                            fontWeight: selectedGroup === 'ACTIVE' ? '600' : '400',
                          },
                        ]}
                      >
                        {t('statuses.groupActive')}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.segmentedBtn,
                        {
                          backgroundColor:
                            selectedGroup === 'COMPLETED' ? colors.accentSoft : colors.surface,
                          borderColor:
                            selectedGroup === 'COMPLETED' ? colors.accent : colors.borderStrong,
                        },
                      ]}
                      onPress={() => setSelectedGroup('COMPLETED')}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: selectedGroup === 'COMPLETED' }}
                    >
                      <Text
                        style={[
                          styles.segmentedText,
                          {
                            color:
                              selectedGroup === 'COMPLETED' ? colors.accent : colors.textPrimary,
                            fontWeight: selectedGroup === 'COMPLETED' ? '600' : '400',
                          },
                        ]}
                      >
                        {t('statuses.groupCompleted')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                    {t('statuses.color')}
                  </Text>
                  <View style={styles.colorPaletteGrid}>
                    {PRESET_COLORS.map((colorKey) => {
                      const preset = StatusColorPresets[colorKey];
                      const token = isDark ? preset.dark : preset.light;
                      const isSelected = selectedColor === colorKey;

                      return (
                        <TouchableOpacity
                          key={colorKey}
                          style={[
                            styles.colorCircle,
                            {
                              backgroundColor: token.bg,
                              borderColor: isSelected ? token.text : token.border,
                              borderWidth: isSelected ? 2 : 1,
                            },
                          ]}
                          onPress={() => setSelectedColor(colorKey)}
                          activeOpacity={0.8}
                          accessibilityRole="radio"
                          accessibilityState={{ selected: isSelected }}
                          accessibilityLabel={preset.name}
                        >
                          {isSelected ? (
                            <Ionicons name="checkmark" size={18} color={token.text} />
                          ) : (
                            <View style={[styles.colorDot, { backgroundColor: token.text }]} />
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              </ScrollView>

              <View style={[styles.modalFooter, { borderTopColor: colors.borderSubtle }]}>
                <TouchableOpacity
                  style={[
                    styles.modalCancelBtn,
                    {
                      backgroundColor: colors.secondaryButtonBg,
                      borderColor: colors.border,
                    },
                  ]}
                  onPress={() => setModalVisible(false)}
                  accessibilityRole="button"
                >
                  <Text style={[styles.modalCancelText, { color: colors.secondaryButtonText }]}>
                    {t('common.cancel')}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.modalSubmitBtn, { backgroundColor: colors.primaryButtonBg }]}
                  onPress={handleSaveStatus}
                  accessibilityRole="button"
                >
                  <Text style={[styles.modalSubmitText, { color: colors.primaryButtonText }]}>
                    {t('common.save')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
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
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: Radii.full,
  },
  addBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 48,
    gap: 22,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '500',
    paddingHorizontal: 4,
  },
  listCard: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  statusItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 54,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  statusLeft: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  defaultLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  rowActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: -10,
  },
  actionIconBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  modalKeyboard: {
    width: '100%',
  },
  modalCard: {
    width: '100%',
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    borderWidth: 1,
    borderBottomWidth: 0,
    maxHeight: '88%',
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '600',
  },
  modalCloseBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -10,
  },
  modalBody: {
    padding: 20,
    gap: 16,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  input: {
    height: 48,
    borderRadius: Radii.full,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  errorText: {
    fontSize: 13,
    fontWeight: '500',
  },
  segmentedRow: {
    flexDirection: 'row',
    gap: 8,
  },
  segmentedBtn: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  segmentedText: {
    fontSize: 13,
    textAlign: 'center',
  },
  colorPaletteGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  colorCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  modalFooter: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: 1,
  },
  modalCancelBtn: {
    flex: 1,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  modalCancelText: {
    fontSize: 15,
    fontWeight: '500',
  },
  modalSubmitBtn: {
    flex: 1.5,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
  },
  modalSubmitText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
