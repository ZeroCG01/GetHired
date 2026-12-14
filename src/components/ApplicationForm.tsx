import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

import {
  EmploymentType,
  JobApplication,
  SalaryPeriod,
  SalaryType,
  StatusItem,
  WorkType,
} from '../types';
import { JOB_SOURCES } from '../constants/defaults';
import { getAllStatuses } from '../db/statuses';
import { checkDuplicateApplication } from '../db/applications';
import { StatusBadge } from './StatusBadge';
import { useAppTheme } from '../hooks/useAppTheme';
import { Radii } from '../constants/theme';
import { formatNumberWithDots, parseNumberFromDots } from '../utils/format';
import { detectSourceFromUrl } from '../utils/jobHelpers';

interface ApplicationFormProps {
  initialData?: JobApplication;
  onSubmit: (data: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => void;
  onCancel: () => void;
  isEdit?: boolean;
}

export function ApplicationForm({
  initialData,
  onSubmit,
  onCancel,
  isEdit = false,
}: ApplicationFormProps) {
  const { t, i18n } = useTranslation();
  const { colors, isDark } = useAppTheme();
  const lang = (i18n.language === 'en' ? 'en' : 'id') as 'id' | 'en';

  const statuses = useMemo<StatusItem[]>(() => getAllStatuses(), []);
  const [companyName, setCompanyName] = useState<string>(initialData?.companyName || '');
  const [position, setPosition] = useState<string>(initialData?.position || '');
  const [source, setSource] = useState<string>(initialData?.source || 'LINKEDIN');
  const [sourceOther, setSourceOther] = useState<string>(initialData?.sourceOther || '');
  const [statusId, setStatusId] = useState<string>(
    () =>
      initialData?.statusId ||
      statuses.find((s) => s.id === 'APPLIED')?.id ||
      statuses[0]?.id ||
      'APPLIED'
  );
  const [appliedDate, setAppliedDate] = useState<string>(
    initialData?.appliedDate || new Date().toISOString().split('T')[0]
  );

  const [showDetails, setShowDetails] = useState<boolean>(
    isEdit || Boolean(initialData?.salaryMin || initialData?.notes || initialData?.jobUrl)
  );

  const [salaryType, setSalaryType] = useState<SalaryType>(initialData?.salaryType || 'EXPECTED');
  const [salaryPeriod, setSalaryPeriod] = useState<SalaryPeriod>(initialData?.salaryPeriod || 'MONTHLY');
  const [salaryMinStr, setSalaryMinStr] = useState<string>(
    initialData?.salaryMin ? formatNumberWithDots(initialData.salaryMin) : ''
  );
  const [salaryMaxStr, setSalaryMaxStr] = useState<string>(
    initialData?.salaryMax ? formatNumberWithDots(initialData.salaryMax) : ''
  );
  const [workType, setWorkType] = useState<WorkType | null>(initialData?.workType || null);
  const [employmentType, setEmploymentType] = useState<EmploymentType | null>(
    initialData?.employmentType || null
  );
  const [location, setLocation] = useState<string>(initialData?.location || '');
  const [jobUrl, setJobUrl] = useState<string>(initialData?.jobUrl || '');
  const [contactName, setContactName] = useState<string>(initialData?.contactName || '');
  const [contactInfo, setContactInfo] = useState<string>(initialData?.contactInfo || '');
  const [followUpDate, setFollowUpDate] = useState<string | null>(initialData?.followUpDate || null);
  const [notes, setNotes] = useState<string>(initialData?.notes || '');

  const [showAppliedPicker, setShowAppliedPicker] = useState<boolean>(false);
  const [showFollowUpPicker, setShowFollowUpPicker] = useState<boolean>(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [sourceAutoDetected, setSourceAutoDetected] = useState<boolean>(false);
  const [errors, setErrors] = useState<{ companyName?: string; position?: string }>({});

  const handleJobUrlChange = (value: string) => {
    setJobUrl(value);
    const detected = detectSourceFromUrl(value);
    if (detected) {
      setSource(detected);
      setSourceAutoDetected(true);
    }
  };

  const duplicateWarning = useMemo(() => {
    if (companyName.trim().length >= 2 && position.trim().length >= 2) {
      return checkDuplicateApplication(companyName, position, initialData?.id);
    }
    return false;
  }, [companyName, position, initialData?.id]);

  const inputStyle = (fieldName: string, hasError?: boolean) => [
    styles.input,
    {
      backgroundColor: colors.surface,
      borderColor: hasError
        ? colors.danger
        : focusedField === fieldName
        ? colors.borderFocus
        : colors.borderStrong,
      color: colors.textPrimary,
    },
  ];

  const handleSubmit = () => {
    const nextErrors: { companyName?: string; position?: string } = {};
    if (!companyName.trim()) {
      nextErrors.companyName = t('form.validationCompanyRequired');
    }
    if (!position.trim()) {
      nextErrors.position = t('form.validationPositionRequired');
    }

    if (nextErrors.companyName || nextErrors.position) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const salaryMin = parseNumberFromDots(salaryMinStr);
    const salaryMax = parseNumberFromDots(salaryMaxStr);

    onSubmit({
      companyName: companyName.trim(),
      position: position.trim(),
      source,
      sourceOther: source === 'OTHER' ? sourceOther.trim() : null,
      statusId,
      appliedDate,
      salaryMin,
      salaryMax,
      salaryCurrency: initialData?.salaryCurrency || 'IDR',
      salaryPeriod: salaryMin || salaryMax ? salaryPeriod : null,
      salaryType: salaryMin || salaryMax ? salaryType : null,
      workType,
      employmentType,
      location: location.trim() || null,
      jobUrl: jobUrl.trim() || null,
      contactName: contactName.trim() || null,
      contactInfo: contactInfo.trim() || null,
      followUpDate,
      notes: notes.trim() || null,
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
      >
        {duplicateWarning && (
          <View
            style={[
              styles.warningBanner,
              {
                backgroundColor: colors.warningSoft,
                borderColor: colors.warning,
              },
            ]}
            accessibilityRole="alert"
          >
            <Ionicons name="alert-circle-outline" size={18} color={colors.warning} />
            <Text style={[styles.warningText, { color: colors.warning }]}>
              {t('form.duplicateWarning')}
            </Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            {t('form.basicSection')}
          </Text>

          <View style={styles.fieldGroup}>
            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
              {t('form.companyName')} *
            </Text>
            <TextInput
              style={inputStyle('company', Boolean(errors.companyName))}
              placeholder={t('form.companyPlaceholder')}
              placeholderTextColor={colors.textMuted}
              value={companyName}
              onChangeText={(text) => {
                setCompanyName(text);
                if (errors.companyName) setErrors((prev) => ({ ...prev, companyName: undefined }));
              }}
              onFocus={() => setFocusedField('company')}
              onBlur={() => setFocusedField(null)}
              autoCapitalize="words"
              accessibilityLabel={t('form.companyName')}
            />
            {errors.companyName && (
              <View style={styles.errorRow}>
                <Ionicons name="alert-circle-outline" size={14} color={colors.danger} />
                <Text style={[styles.errorText, { color: colors.danger }]}>
                  {errors.companyName}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
              {t('form.position')} *
            </Text>
            <TextInput
              style={inputStyle('position', Boolean(errors.position))}
              placeholder={t('form.positionPlaceholder')}
              placeholderTextColor={colors.textMuted}
              value={position}
              onChangeText={(text) => {
                setPosition(text);
                if (errors.position) setErrors((prev) => ({ ...prev, position: undefined }));
              }}
              onFocus={() => setFocusedField('position')}
              onBlur={() => setFocusedField(null)}
              autoCapitalize="words"
              accessibilityLabel={t('form.position')}
            />
            {errors.position && (
              <View style={styles.errorRow}>
                <Ionicons name="alert-circle-outline" size={14} color={colors.danger} />
                <Text style={[styles.errorText, { color: colors.danger }]}>
                  {errors.position}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
              {t('form.source')} *
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {JOB_SOURCES.map((s) => {
                const isSelected = source === s.key;
                const label = lang === 'en' ? s.labelEn : s.labelId;
                return (
                  <TouchableOpacity
                    key={s.key}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: isSelected ? colors.accentSoft : colors.surface,
                        borderColor: isSelected ? colors.accent : colors.borderStrong,
                      },
                    ]}
                    onPress={() => {
                      setSource(s.key);
                      setSourceAutoDetected(false);
                    }}
                    activeOpacity={0.75}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: isSelected }}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        {
                          color: isSelected ? colors.accent : colors.textPrimary,
                          fontWeight: isSelected ? '600' : '400',
                        },
                      ]}
                    >
                      {label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {source === 'OTHER' && (
              <TextInput
                style={[inputStyle('sourceOther'), { marginTop: 8 }]}
                placeholder={t('form.sourceOtherPlaceholder')}
                placeholderTextColor={colors.textMuted}
                value={sourceOther}
                onChangeText={setSourceOther}
                onFocus={() => setFocusedField('sourceOther')}
                onBlur={() => setFocusedField(null)}
                accessibilityLabel={t('form.sourceOther')}
              />
            )}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
              {t('form.status')} *
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {statuses.map((st) => {
                const isSelected = statusId === st.id;
                return (
                  <TouchableOpacity
                    key={st.id}
                    onPress={() => setStatusId(st.id)}
                    activeOpacity={0.75}
                    style={[
                      styles.statusSelectPill,
                      {
                        borderColor: isSelected ? colors.accent : 'transparent',
                        backgroundColor: isSelected ? colors.accentSoft : 'transparent',
                      },
                    ]}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: isSelected }}
                  >
                    <StatusBadge status={st} size="sm" />
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
              {t('form.appliedDate')} *
            </Text>
            <TouchableOpacity
              style={[
                styles.datePickerBtn,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.borderStrong,
                },
              ]}
              onPress={() => setShowAppliedPicker(true)}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel={`${t('form.appliedDate')}: ${appliedDate}`}
            >
              <Ionicons name="calendar-outline" size={16} color={colors.accent} />
              <Text style={[styles.dateText, { color: colors.textPrimary }]}>{appliedDate}</Text>
            </TouchableOpacity>

            {showAppliedPicker && (
              <DateTimePicker
                value={new Date(appliedDate)}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={(_, date) => {
                  setShowAppliedPicker(false);
                  if (date) {
                    setAppliedDate(date.toISOString().split('T')[0]);
                  }
                }}
              />
            )}
          </View>
        </View>

        <View style={[styles.sectionDivider, { backgroundColor: colors.border }]} />

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.accordionHeader}
            onPress={() => setShowDetails(!showDetails)}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityState={{ expanded: showDetails }}
          >
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
              {t('form.detailsSection')}
            </Text>
            <Ionicons
              name={showDetails ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.textSecondary}
            />
          </TouchableOpacity>

          {showDetails && (
            <View style={styles.accordionBody}>
              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  {t('form.salaryType')}
                </Text>
                <View style={styles.segmentedRow}>
                  {(['POSTED', 'EXPECTED', 'OFFERED'] as SalaryType[]).map((st) => {
                    const isSelected = salaryType === st;
                    const label =
                      st === 'POSTED'
                        ? t('form.salaryTypePosted')
                        : st === 'EXPECTED'
                        ? t('form.salaryTypeExpected')
                        : t('form.salaryTypeOffered');
                    return (
                      <TouchableOpacity
                        key={st}
                        style={[
                          styles.segmentedBtn,
                          {
                            backgroundColor: isSelected
                              ? colors.accentSoft
                              : isDark
                              ? colors.surface
                              : colors.surfaceSecondary,
                            borderColor: isSelected ? colors.accent : colors.border,
                          },
                        ]}
                        onPress={() => setSalaryType(st)}
                        accessibilityRole="radio"
                        accessibilityState={{ selected: isSelected }}
                      >
                        <Text
                          style={[
                            styles.segmentedText,
                            {
                              color: isSelected ? colors.accent : colors.textPrimary,
                              fontWeight: isSelected ? '600' : '400',
                            },
                          ]}
                        >
                          {label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  {t('form.salaryInfo')} (IDR)
                </Text>
                <View style={styles.twoColumnRow}>
                  <View style={styles.flex}>
                    <TextInput
                      style={inputStyle('salaryMin')}
                      placeholder={t('form.salaryMin')}
                      placeholderTextColor={colors.textMuted}
                      keyboardType="numeric"
                      value={salaryMinStr}
                      onChangeText={(val) => setSalaryMinStr(formatNumberWithDots(val))}
                      onFocus={() => setFocusedField('salaryMin')}
                      onBlur={() => setFocusedField(null)}
                      accessibilityLabel={t('form.salaryMin')}
                    />
                  </View>
                  <Text style={[styles.separator, { color: colors.textMuted }]}>-</Text>
                  <View style={styles.flex}>
                    <TextInput
                      style={inputStyle('salaryMax')}
                      placeholder={t('form.salaryMax')}
                      placeholderTextColor={colors.textMuted}
                      keyboardType="numeric"
                      value={salaryMaxStr}
                      onChangeText={(val) => setSalaryMaxStr(formatNumberWithDots(val))}
                      onFocus={() => setFocusedField('salaryMax')}
                      onBlur={() => setFocusedField(null)}
                      accessibilityLabel={t('form.salaryMax')}
                    />
                  </View>
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  {t('form.salaryPeriod')}
                </Text>
                <View style={styles.segmentedRow}>
                  {(['MONTHLY', 'YEARLY'] as SalaryPeriod[]).map((period) => {
                    const isSelected = salaryPeriod === period;
                    return (
                      <TouchableOpacity
                        key={period}
                        style={[
                          styles.segmentedBtn,
                          {
                            backgroundColor: isSelected
                              ? colors.accentSoft
                              : isDark
                              ? colors.surface
                              : colors.surfaceSecondary,
                            borderColor: isSelected ? colors.accent : colors.border,
                          },
                        ]}
                        onPress={() => setSalaryPeriod(period)}
                        accessibilityRole="radio"
                        accessibilityState={{ selected: isSelected }}
                      >
                        <Text
                          style={[
                            styles.segmentedText,
                            {
                              color: isSelected ? colors.accent : colors.textPrimary,
                              fontWeight: isSelected ? '600' : '400',
                            },
                          ]}
                        >
                          {period === 'MONTHLY' ? t('form.monthly') : t('form.yearly')}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  {t('form.workType')}
                </Text>
                <View style={styles.wrapRow}>
                  {(['ONSITE', 'HYBRID', 'REMOTE'] as WorkType[]).map((wt) => {
                    const isSelected = workType === wt;
                    const label =
                      wt === 'ONSITE'
                        ? t('form.onsite')
                        : wt === 'HYBRID'
                        ? t('form.hybrid')
                        : t('form.remote');
                    return (
                      <TouchableOpacity
                        key={wt}
                        style={[
                          styles.chip,
                          {
                            backgroundColor: isSelected ? colors.accentSoft : colors.surface,
                            borderColor: isSelected ? colors.accent : colors.borderStrong,
                          },
                        ]}
                        onPress={() => setWorkType(isSelected ? null : wt)}
                        accessibilityRole="radio"
                        accessibilityState={{ selected: isSelected }}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            {
                              color: isSelected ? colors.accent : colors.textPrimary,
                              fontWeight: isSelected ? '600' : '400',
                            },
                          ]}
                        >
                          {label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  {t('form.employmentType')}
                </Text>
                <View style={styles.wrapRow}>
                  {(['FULL_TIME', 'CONTRACT', 'INTERNSHIP', 'FREELANCE'] as EmploymentType[]).map(
                    (et) => {
                      const isSelected = employmentType === et;
                      const label =
                        et === 'FULL_TIME'
                          ? t('form.fullTime')
                          : et === 'CONTRACT'
                          ? t('form.contract')
                          : et === 'INTERNSHIP'
                          ? t('form.internship')
                          : t('form.freelance');
                      return (
                        <TouchableOpacity
                          key={et}
                          style={[
                            styles.chip,
                            {
                              backgroundColor: isSelected ? colors.accentSoft : colors.surface,
                              borderColor: isSelected ? colors.accent : colors.borderStrong,
                            },
                          ]}
                          onPress={() => setEmploymentType(isSelected ? null : et)}
                          accessibilityRole="radio"
                          accessibilityState={{ selected: isSelected }}
                        >
                          <Text
                            style={[
                              styles.chipText,
                              {
                                color: isSelected ? colors.accent : colors.textPrimary,
                                fontWeight: isSelected ? '600' : '400',
                              },
                            ]}
                          >
                            {label}
                          </Text>
                        </TouchableOpacity>
                      );
                    }
                  )}
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  {t('form.location')}
                </Text>
                <TextInput
                  style={inputStyle('location')}
                  placeholder={t('form.locationPlaceholder')}
                  placeholderTextColor={colors.textMuted}
                  value={location}
                  onChangeText={setLocation}
                  onFocus={() => setFocusedField('location')}
                  onBlur={() => setFocusedField(null)}
                  accessibilityLabel={t('form.location')}
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  {t('form.jobUrl')}
                </Text>
                <TextInput
                  style={inputStyle('jobUrl')}
                  placeholder={t('form.jobUrlPlaceholder')}
                  placeholderTextColor={colors.textMuted}
                  value={jobUrl}
                  onChangeText={handleJobUrlChange}
                  onFocus={() => setFocusedField('jobUrl')}
                  onBlur={() => setFocusedField(null)}
                  autoCapitalize="none"
                  keyboardType="url"
                  accessibilityLabel={t('form.jobUrl')}
                />
                {sourceAutoDetected && (
                  <Text style={[styles.helperHint, { color: colors.accent }]}>
                    {t('form.sourceAutoDetected')}
                  </Text>
                )}
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  {t('form.contactName')}
                </Text>
                <TextInput
                  style={inputStyle('contactName')}
                  placeholder={t('form.contactNamePlaceholder')}
                  placeholderTextColor={colors.textMuted}
                  value={contactName}
                  onChangeText={setContactName}
                  onFocus={() => setFocusedField('contactName')}
                  onBlur={() => setFocusedField(null)}
                  accessibilityLabel={t('form.contactName')}
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  {t('form.contactInfo')}
                </Text>
                <TextInput
                  style={inputStyle('contactInfo')}
                  placeholder={t('form.contactInfoPlaceholder')}
                  placeholderTextColor={colors.textMuted}
                  value={contactInfo}
                  onChangeText={setContactInfo}
                  onFocus={() => setFocusedField('contactInfo')}
                  onBlur={() => setFocusedField(null)}
                  accessibilityLabel={t('form.contactInfo')}
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  {t('form.followUpDate')}
                </Text>
                <View style={styles.dateActionRow}>
                  <TouchableOpacity
                    style={[
                      styles.datePickerBtn,
                      styles.flex,
                      {
                        backgroundColor: colors.surface,
                        borderColor: colors.borderStrong,
                      },
                    ]}
                    onPress={() => setShowFollowUpPicker(true)}
                    activeOpacity={0.75}
                    accessibilityRole="button"
                    accessibilityLabel={t('form.followUpDate')}
                  >
                    <Ionicons name="notifications-outline" size={16} color={colors.accent} />
                    <Text
                      style={[
                        styles.dateText,
                        { color: followUpDate ? colors.textPrimary : colors.textMuted },
                      ]}
                    >
                      {followUpDate || t('form.followUpPlaceholder')}
                    </Text>
                  </TouchableOpacity>
                  {followUpDate && (
                    <TouchableOpacity
                      style={[
                        styles.clearDateBtn,
                        {
                          backgroundColor: colors.secondaryButtonBg,
                          borderColor: colors.borderStrong,
                        },
                      ]}
                      onPress={() => setFollowUpDate(null)}
                      accessibilityRole="button"
                      accessibilityLabel={t('form.clearDate')}
                    >
                      <Ionicons name="close" size={18} color={colors.textSecondary} />
                    </TouchableOpacity>
                  )}
                </View>
                {followUpDate && (
                  <Text style={[styles.helperHint, { color: colors.textMuted }]}>
                    {t('form.followUpHint')}
                  </Text>
                )}

                {showFollowUpPicker && (
                  <DateTimePicker
                    value={followUpDate ? new Date(followUpDate) : new Date()}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={(_, date) => {
                      setShowFollowUpPicker(false);
                      if (date) {
                        setFollowUpDate(date.toISOString().split('T')[0]);
                      }
                    }}
                  />
                )}
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  {t('form.notes')}
                </Text>
                <TextInput
                  style={[
                    styles.textArea,
                    {
                      backgroundColor: colors.surface,
                      borderColor:
                        focusedField === 'notes' ? colors.borderFocus : colors.borderStrong,
                      color: colors.textPrimary,
                    },
                  ]}
                  placeholder={t('form.notesPlaceholder')}
                  placeholderTextColor={colors.textMuted}
                  value={notes}
                  onChangeText={setNotes}
                  onFocus={() => setFocusedField('notes')}
                  onBlur={() => setFocusedField(null)}
                  multiline
                  numberOfLines={4}
                  accessibilityLabel={t('form.notes')}
                />
              </View>
            </View>
          )}
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[
              styles.cancelBtn,
              {
                backgroundColor: colors.secondaryButtonBg,
                borderColor: colors.border,
              },
            ]}
            onPress={onCancel}
            activeOpacity={0.75}
            accessibilityRole="button"
          >
            <Text style={[styles.cancelBtnText, { color: colors.secondaryButtonText }]}>
              {t('common.cancel')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.submitBtn, { backgroundColor: colors.primaryButtonBg }]}
            onPress={handleSubmit}
            activeOpacity={0.8}
            accessibilityRole="button"
          >
            <Text style={[styles.submitBtnText, { color: colors.primaryButtonText }]}>
              {t('common.save')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 64,
    gap: 20,
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
  warningText: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 19,
    flex: 1,
  },
  section: {
    gap: 16,
  },
  sectionDivider: {
    height: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 44,
  },
  accordionBody: {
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
  textArea: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    minHeight: 96,
    textAlignVertical: 'top',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  errorText: {
    fontSize: 13,
    fontWeight: '500',
  },
  helperHint: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 2,
  },
  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: Radii.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontSize: 13,
  },
  statusSelectPill: {
    borderRadius: Radii.full,
    borderWidth: 1.5,
    padding: 4,
  },
  dateActionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  datePickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 48,
    paddingHorizontal: 16,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  clearDateBtn: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  dateText: {
    fontSize: 15,
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  segmentedRow: {
    flexDirection: 'row',
    gap: 8,
  },
  segmentedBtn: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
    borderWidth: 1,
    paddingHorizontal: 8,
  },
  segmentedText: {
    fontSize: 13,
  },
  twoColumnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  separator: {
    fontSize: 16,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelBtn: {
    flex: 1,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  cancelBtnText: {
    fontSize: 15,
    fontWeight: '500',
  },
  submitBtn: {
    flex: 2,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.full,
  },
  submitBtnText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
