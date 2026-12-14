import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

import { StatusItem } from '../types';
import { Radii, StatusColorPresets } from '../constants/theme';
import { useAppTheme } from '../hooks/useAppTheme';

interface StatusBadgeProps {
  status: StatusItem;
  onPress?: () => void;
  accessibilityLabel?: string;
  showChevron?: boolean;
  size?: 'sm' | 'md';
}

export function StatusBadge({
  status,
  onPress,
  accessibilityLabel,
  showChevron = false,
  size = 'md',
}: StatusBadgeProps) {
  const { i18n } = useTranslation();
  const { isDark } = useAppTheme();

  const colorPreset = StatusColorPresets[status.colorKey] || StatusColorPresets.slate;
  const styleTokens = isDark ? colorPreset.dark : colorPreset.light;
  const label = i18n.language === 'en' ? status.labelEn : status.labelId;
  const isSmall = size === 'sm';

  const badgeContent = (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: styleTokens.bg,
          borderColor: styleTokens.border,
          paddingHorizontal: isSmall ? 10 : 12,
          paddingVertical: isSmall ? 4 : 6,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: styleTokens.text,
            fontSize: isSmall ? 12 : 13,
          },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
      {showChevron && (
        <Ionicons
          name="chevron-down"
          size={isSmall ? 12 : 14}
          color={styleTokens.text}
        />
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.75}
        hitSlop={{ top: 10, bottom: 10, left: 8, right: 8 }}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel || label}
      >
        {badgeContent}
      </TouchableOpacity>
    );
  }

  return badgeContent;
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
    borderWidth: 1,
    gap: 4,
  },
  text: {
    fontWeight: '500',
    lineHeight: 16,
  },
});
