import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { StatusItem } from '../types';
import { getAllStatuses } from '../db/statuses';
import { StatusBadge } from './StatusBadge';
import { useAppTheme } from '../hooks/useAppTheme';
import { Radii } from '../constants/theme';

interface StatusPickerModalProps {
  visible: boolean;
  currentStatusId: string;
  onClose: () => void;
  onSelectStatus: (statusId: string, note?: string) => void;
  companyName?: string;
}

export function StatusPickerModal({
  visible,
  currentStatusId,
  onClose,
  onSelectStatus,
  companyName,
}: StatusPickerModalProps) {
  const { t } = useTranslation();
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();

  const statuses = useMemo<StatusItem[]>(() => (visible ? getAllStatuses() : []), [visible]);
  const [selectedId, setSelectedId] = useState<string>(currentStatusId);
  const [note, setNote] = useState<string>('');

  const handleShow = () => {
    setSelectedId(currentStatusId);
    setNote('');
  };

  const handleConfirm = () => {
    onSelectStatus(selectedId, note.trim() || undefined);
    onClose();
  };

  const handleManageStatuses = () => {
    onClose();
    router.push('/statuses');
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onShow={handleShow}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={[
                styles.sheet,
                {
                  backgroundColor: colors.surfaceElevated,
                  borderColor: colors.border,
                  paddingBottom: Math.max(insets.bottom, 16) + 12,
                },
              ]}
            >
              <View style={[styles.handle, { backgroundColor: colors.borderStrong }]} />

              <View style={styles.header}>
                <View style={styles.headerText}>
                  <Text style={[styles.title, { color: colors.textPrimary }]}>
                    {t('home.quickStatusChange')}
                  </Text>
                  {companyName && (
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]} numberOfLines={1}>
                      {companyName}
                    </Text>
                  )}
                </View>
                <TouchableOpacity
                  onPress={onClose}
                  style={styles.closeBtn}
                  accessibilityRole="button"
                  accessibilityLabel={t('common.close')}
                >
                  <Ionicons name="close" size={22} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>

              <ScrollView
                style={styles.scrollList}
                contentContainerStyle={styles.statusList}
                keyboardShouldPersistTaps="handled"
              >
                {statuses.map((status) => {
                  const isSelected = selectedId === status.id;
                  return (
                    <TouchableOpacity
                      key={status.id}
                      style={[
                        styles.statusRow,
                        {
                          borderColor: isSelected ? colors.accent : colors.borderSubtle,
                          backgroundColor: isSelected ? colors.surfaceHighlight : colors.surface,
                        },
                      ]}
                      onPress={() => setSelectedId(status.id)}
                      activeOpacity={0.75}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: isSelected }}
                    >
                      <StatusBadge status={status} size="md" />
                      {isSelected ? (
                        <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
                      ) : (
                        <View style={[styles.radioCircle, { borderColor: colors.borderStrong }]} />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <View style={styles.noteContainer}>
                <Text style={[styles.noteLabel, { color: colors.textSecondary }]}>
                  {t('detail.statusChangeNote')} ({t('common.optional')})
                </Text>
                <TextInput
                  style={[
                    styles.noteInput,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.borderStrong,
                      color: colors.textPrimary,
                    },
                  ]}
                  placeholder={t('detail.statusChangePlaceholder')}
                  placeholderTextColor={colors.textMuted}
                  value={note}
                  onChangeText={setNote}
                  accessibilityLabel={t('detail.statusChangeNote')}
                />
              </View>

              <View style={styles.footer}>
                <TouchableOpacity
                  style={[
                    styles.manageBtn,
                    {
                      backgroundColor: colors.secondaryButtonBg,
                      borderColor: colors.border,
                    },
                  ]}
                  onPress={handleManageStatuses}
                  accessibilityRole="button"
                >
                  <Text style={[styles.manageBtnText, { color: colors.secondaryButtonText }]}>
                    {t('settings.customStatuses')}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.confirmBtn, { backgroundColor: colors.primaryButtonBg }]}
                  onPress={handleConfirm}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                >
                  <Text style={[styles.confirmBtnText, { color: colors.primaryButtonText }]}>
                    {t('common.save')}
                  </Text>
                </TouchableOpacity>
              </View>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    borderWidth: 1,
    borderBottomWidth: 0,
    maxHeight: '85%',
    paddingBottom: Platform.OS === 'ios' ? 32 : 20,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 14,
  },
  closeBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -10,
  },
  scrollList: {
    maxHeight: 280,
    paddingHorizontal: 20,
  },
  statusList: {
    gap: 8,
    paddingVertical: 6,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 50,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
  },
  noteContainer: {
    paddingHorizontal: 20,
    marginTop: 12,
    gap: 6,
  },
  noteLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  noteInput: {
    height: 48,
    borderRadius: Radii.full,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 16,
    gap: 10,
  },
  manageBtn: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: Radii.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  manageBtnText: {
    fontSize: 14,
    fontWeight: '500',
  },
  confirmBtn: {
    flex: 1,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
  },
  confirmBtnText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
