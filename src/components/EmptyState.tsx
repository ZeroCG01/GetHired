import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';

import { useAppTheme } from '../hooks/useAppTheme';
import { Radii } from '../constants/theme';

interface EmptyStateProps {
  variant?: 'empty' | 'filtered' | 'error';
  onAction?: () => void;
}

export function EmptyState({ variant = 'empty', onAction }: EmptyStateProps) {
  const { t } = useTranslation();
  const { colors } = useAppTheme();

  const isError = variant === 'error';
  const isFiltered = variant === 'filtered';

  const iconName: keyof typeof Ionicons.glyphMap = isError
    ? 'alert-circle-outline'
    : isFiltered
    ? 'search-outline'
    : 'briefcase-outline';

  const title = isError
    ? t('common.loadErrorTitle')
    : isFiltered
    ? t('common.emptyFilteredTitle')
    : t('common.emptyTitle');

  const subtitle = isError
    ? t('common.loadErrorDesc')
    : isFiltered
    ? t('common.emptyFilteredSubtitle')
    : t('common.emptySubtitle');

  const actionLabel = isError
    ? t('common.retry')
    : isFiltered
    ? t('common.resetFilter')
    : t('common.addApplication');

  const handlePress = () => {
    if (onAction) {
      onAction();
      return;
    }
    router.push('/application/new');
  };

  return (
    <View style={styles.container} accessibilityRole="summary">
      <Ionicons
        name={iconName}
        size={32}
        color={isError ? colors.danger : colors.textSecondary}
        style={styles.icon}
      />

      <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>

      <TouchableOpacity
        style={[
          styles.button,
          isFiltered || isError
            ? {
                backgroundColor: colors.secondaryButtonBg,
                borderColor: colors.borderStrong,
                borderWidth: 1,
              }
            : {
                backgroundColor: colors.primaryButtonBg,
              },
        ]}
        onPress={handlePress}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={actionLabel}
      >
        <Text
          style={[
            styles.buttonText,
            {
              color:
                isFiltered || isError
                  ? colors.secondaryButtonText
                  : colors.primaryButtonText,
            },
          ]}
        >
          {actionLabel}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 56,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginBottom: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: -0.2,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
    marginBottom: 24,
  },
  button: {
    minHeight: 48,
    paddingHorizontal: 22,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '500',
  },
});
