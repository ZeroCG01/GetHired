import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppStore } from '../../store/useAppStore';
import { createApplication } from '../../db/applications';
import { scheduleFollowUpReminder } from '../../utils/notifications';
import { ApplicationForm } from '../../components/ApplicationForm';
import { JobApplication } from '../../types';

export default function NewApplicationScreen() {
  const { t, i18n } = useTranslation();
  const { colors } = useAppTheme();
  const triggerDataRefresh = useAppStore((state) => state.triggerDataRefresh);

  const handleCreate = (
    data: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt' | 'status'>
  ) => {
    try {
      const created = createApplication(data);
      if (created.followUpDate) {
        scheduleFollowUpReminder({
          applicationId: created.id,
          companyName: created.companyName,
          position: created.position,
          followUpDate: created.followUpDate,
          lang: i18n.language === 'en' ? 'en' : 'id',
        }).catch(() => {});
      }
      triggerDataRefresh();
      router.back();
    } catch (e) {
      console.warn('Failed to create application:', e);
      Alert.alert(t('common.loadErrorTitle'), t('form.saveError'));
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <View style={[styles.header, { borderBottomColor: colors.borderSubtle }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.closeBtn}
          accessibilityRole="button"
          accessibilityLabel={t('common.close')}
        >
          <Ionicons name="close" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
          {t('form.addTitle')}
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      <ApplicationForm onSubmit={handleCreate} onCancel={() => router.back()} />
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
  closeBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
  },
  headerSpacer: {
    width: 44,
  },
});
