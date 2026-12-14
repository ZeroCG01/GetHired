import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '../../../hooks/useAppTheme';
import { useAppStore } from '../../../store/useAppStore';
import { getApplicationById, updateApplication } from '../../../db/applications';
import { scheduleFollowUpReminder } from '../../../utils/notifications';
import { ApplicationForm } from '../../../components/ApplicationForm';
import { EmptyState } from '../../../components/EmptyState';
import { JobApplication } from '../../../types';

function readApplication(id?: string): { data: JobApplication | null; error: boolean } {
  if (!id) return { data: null, error: true };
  try {
    const data = getApplicationById(id);
    return { data, error: !data };
  } catch {
    return { data: null, error: true };
  }
}

export default function EditApplicationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const { colors } = useAppTheme();
  const triggerDataRefresh = useAppStore((state) => state.triggerDataRefresh);

  const [state, setState] = useState<{ data: JobApplication | null; error: boolean }>(() =>
    readApplication(id)
  );

  const reloadItem = () => {
    setState(readApplication(id));
  };

  const handleUpdate = (
    data: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt' | 'status'>
  ) => {
    if (!id) return;
    try {
      updateApplication(id, data);
      scheduleFollowUpReminder({
        applicationId: id,
        companyName: data.companyName,
        position: data.position,
        followUpDate: data.followUpDate,
        lang: i18n.language === 'en' ? 'en' : 'id',
      }).catch(() => {});
      triggerDataRefresh();
      router.back();
    } catch (e) {
      console.warn('Failed to update application:', e);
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
          {t('form.editTitle')}
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      {state.error || !state.data ? (
        <EmptyState variant="error" onAction={reloadItem} />
      ) : (
        <ApplicationForm
          initialData={state.data}
          onSubmit={handleUpdate}
          onCancel={() => router.back()}
          isEdit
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
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  loadingText: {
    fontSize: 14,
  },
});
