import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Share,
  Platform,
} from 'react-native';
import { Icon } from './Icons';
import { convertCurrency } from '../utils/calculations';
import { convertAmountToWords, formatGroupedNumber } from '../utils/numberToWords';
import { formatConvertedValue } from '../utils/formatters';

const INTERNATIONAL_PRESETS = [
  { label: '1K', value: '1000' },
  { label: '10K', value: '10000' },
  { label: '100K', value: '100000' },
  { label: '1M', value: '1000000' },
  { label: '10M', value: '10000000' },
  { label: '100M', value: '100000000' },
  { label: '1B', value: '1000000000' },
  { label: '1T', value: '1000000000000' },
];

const INDIAN_PRESETS = [
  { label: '1K', value: '1000' },
  { label: '10K', value: '10000' },
  { label: '1 Lakh', value: '100000' },
  { label: '10 Lakh', value: '1000000' },
  { label: '1 Cr', value: '10000000' },
  { label: '10 Cr', value: '100000000' },
  { label: '100 Cr', value: '1000000000' },
  { label: '10 Arab', value: '10000000000' },
];

export function AmountInWords({
  theme,
  selectedCurrency,
  compareCurrency,
  rates,
  onOpenPicker,
  onSwitchToCurrency,
}) {
  const [rawAmount, setRawAmount] = useState('1000000');
  const [scaleSystem, setScaleSystem] = useState('international'); // 'international' | 'indian'
  const [copiedNotice, setCopiedNotice] = useState(false);

  const handleAmountChange = (text) => {
    // Allow digits and at most one decimal point, cap integer digits at 18
    let cleaned = text.replace(/[^0-9.]/g, '');
    const dotIndex = cleaned.indexOf('.');
    if (dotIndex !== -1) {
      const intPart = cleaned.slice(0, dotIndex).slice(0, 18);
      const decPart = cleaned.slice(dotIndex + 1).replace(/\./g, '').slice(0, 8);
      cleaned = `${intPart}.${decPart}`;
    } else {
      cleaned = cleaned.slice(0, 18);
    }
    setRawAmount(cleaned);
  };

  const wordResult = useMemo(() => {
    return convertAmountToWords(rawAmount || '0', selectedCurrency, scaleSystem);
  }, [rawAmount, selectedCurrency, scaleSystem]);

  const convertedTarget = useMemo(() => {
    if (!compareCurrency || compareCurrency.code === selectedCurrency.code) {
      return null;
    }
    const numeric = parseFloat(rawAmount || '0');
    if (!numeric || isNaN(numeric)) return null;
    const convertedNum = convertCurrency(numeric, selectedCurrency.code, compareCurrency.code, rates);
    // Round to 2 decimals for clean wording
    const roundedStr = convertedNum >= 1 ? convertedNum.toFixed(2) : convertedNum.toFixed(4);
    const wordsInfo = convertAmountToWords(roundedStr, compareCurrency, scaleSystem);
    return {
      formatted: formatConvertedValue(convertedNum),
      words: wordsInfo.words,
      shortScale: wordsInfo.shortScale,
    };
  }, [rawAmount, selectedCurrency, compareCurrency, rates, scaleSystem]);

  const handleShareOrCopy = async () => {
    const text = `${selectedCurrency.symbol || ''}${wordResult.formattedNumber} ${selectedCurrency.code} — ${wordResult.words}`;
    if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedNotice(true);
        setTimeout(() => setCopiedNotice(false), 1800);
        return;
      } catch {
        // Fallback below
      }
    }
    try {
      await Share.share({ message: text });
    } catch {
      // Ignore user dismiss
    }
  };

  const presets = scaleSystem === 'indian' ? INDIAN_PRESETS : INTERNATIONAL_PRESETS;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Numbering System Toggle */}
      <View style={[styles.segmentedWrap, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <TouchableOpacity
          style={[
            styles.segmentBtn,
            scaleSystem === 'international' && { backgroundColor: theme.primary },
          ]}
          onPress={() => setScaleSystem('international')}
          activeOpacity={0.75}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color: scaleSystem === 'international' ? '#FFFFFF' : theme.textSecondary,
                fontWeight: scaleSystem === 'international' ? '700' : '600',
              },
            ]}
          >
            International (M / B)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.segmentBtn,
            scaleSystem === 'indian' && { backgroundColor: theme.primary },
          ]}
          onPress={() => setScaleSystem('indian')}
          activeOpacity={0.75}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color: scaleSystem === 'indian' ? '#FFFFFF' : theme.textSecondary,
                fontWeight: scaleSystem === 'indian' ? '700' : '600',
              },
            ]}
          >
            Indian (Lakh / Cr)
          </Text>
        </TouchableOpacity>
      </View>

      {/* Input Card */}
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={styles.cardTopRow}>
          <TouchableOpacity
            style={[styles.currencyPickerBtn, { backgroundColor: theme.surfaceElevated }]}
            onPress={onOpenPicker}
            activeOpacity={0.7}
            accessibilityLabel="Select currency for amount in words"
          >
            <Text style={styles.flag}>{selectedCurrency.flag}</Text>
            <View style={styles.currencyMeta}>
              <View style={styles.codeRow}>
                <Text style={[styles.currencyCode, { color: theme.textPrimary }]}>
                  {selectedCurrency.code}
                </Text>
                <Icon name="chevron-down" size={14} color={theme.textSecondary} />
              </View>
              <Text style={[styles.currencyName, { color: theme.textSecondary }]} numberOfLines={1}>
                {selectedCurrency.name}
              </Text>
            </View>
          </TouchableOpacity>

          {rawAmount.length > 0 && rawAmount !== '0' && (
            <TouchableOpacity
              style={[styles.clearChip, { backgroundColor: theme.primaryMuted }]}
              onPress={() => setRawAmount('0')}
              activeOpacity={0.7}
            >
              <Text style={[styles.clearChipText, { color: theme.primary }]}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Numeric Text Input */}
        <View style={[styles.inputBox, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
          <Text style={[styles.symbol, { color: theme.textSecondary }]}>
            {selectedCurrency.symbol || selectedCurrency.code}
          </Text>
          <TextInput
            style={[styles.amountInput, { color: theme.textPrimary }]}
            value={rawAmount}
            onChangeText={handleAmountChange}
            keyboardType="decimal-pad"
            placeholder="Enter big amount..."
            placeholderTextColor={theme.textMuted}
            returnKeyType="done"
            selectTextOnFocus={false}
          />
        </View>

        <Text style={[styles.groupedPreview, { color: theme.textSecondary }]}>
          Formatted: {selectedCurrency.symbol || ''}
          {formatGroupedNumber(rawAmount || '0', scaleSystem)}
        </Text>

        {/* Quick Scale Presets */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.presetsScroll}
        >
          {presets.map((preset) => {
            const isActive = rawAmount === preset.value;
            return (
              <TouchableOpacity
                key={preset.label}
                style={[
                  styles.presetChip,
                  {
                    backgroundColor: isActive ? theme.primaryMuted : theme.surfaceElevated,
                    borderColor: isActive ? theme.primary : 'transparent',
                    borderWidth: 1,
                  },
                ]}
                onPress={() => setRawAmount(preset.value)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.presetText,
                    { color: isActive ? theme.primary : theme.textSecondary },
                  ]}
                >
                  {preset.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Hero Words Output Card */}
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.primary, borderWidth: 1.5 }]}>
        <View style={styles.resultHeader}>
          <View style={styles.badgesRow}>
            <View style={[styles.badge, { backgroundColor: theme.primaryMuted }]}>
              <Text style={[styles.badgeText, { color: theme.primary }]}>IN WORDS</Text>
            </View>
            {wordResult.shortScale && (
              <View style={[styles.badge, { backgroundColor: theme.secondaryMuted }]}>
                <Text style={[styles.badgeText, { color: theme.secondary }]}>
                  {wordResult.shortScale}
                </Text>
              </View>
            )}
          </View>

          <TouchableOpacity
            style={[styles.shareBtn, { backgroundColor: theme.surfaceElevated }]}
            onPress={handleShareOrCopy}
            activeOpacity={0.7}
            accessibilityLabel="Share or copy amount in words"
          >
            <Icon name={copiedNotice ? 'check' : 'share'} size={15} color={theme.primary} />
            <Text style={[styles.shareText, { color: theme.textPrimary }]}>
              {copiedNotice ? 'Copied' : Platform.OS === 'web' ? 'Copy' : 'Share'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text selectable style={[styles.wordsOutput, { color: theme.textPrimary }]}>
          {wordResult.words}
        </Text>

        {wordResult.minorWords ? (
          <View style={[styles.breakdownBox, { backgroundColor: theme.surfaceElevated }]}>
            <Text style={[styles.breakdownText, { color: theme.textSecondary }]}>
              Major: <Text style={{ color: theme.textPrimary, fontWeight: '600' }}>{wordResult.majorWords}</Text>
            </Text>
            <Text style={[styles.breakdownText, { color: theme.textSecondary, marginTop: 2 }]}>
              Minor: <Text style={{ color: theme.primary, fontWeight: '600' }}>{wordResult.minorWords}</Text>
            </Text>
          </View>
        ) : null}
      </View>

      {/* Converted Equivalent in Words */}
      {convertedTarget && (
        <TouchableOpacity
          style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}
          onPress={() => onSwitchToCurrency && onSwitchToCurrency(compareCurrency)}
          activeOpacity={0.8}
        >
          <View style={styles.convertedHeader}>
            <Text style={[styles.convertedTitle, { color: theme.textSecondary }]}>
              {compareCurrency.flag} Converted to {compareCurrency.code}
            </Text>
            {convertedTarget.shortScale && (
              <Text style={[styles.convertedScale, { color: theme.primary }]}>
                {convertedTarget.shortScale}
              </Text>
            )}
          </View>
          <Text style={[styles.convertedNumeric, { color: theme.primary }]}>
            {compareCurrency.symbol || ''} {convertedTarget.formatted} {compareCurrency.code}
          </Text>
          <Text selectable style={[styles.convertedWords, { color: theme.textPrimary }]}>
            {convertedTarget.words}
          </Text>
          <Text style={[styles.switchHint, { color: theme.textMuted }]}>
            Tap to switch active currency to {compareCurrency.code}
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 10,
    paddingBottom: 28,
    gap: 12,
  },
  segmentedWrap: {
    flexDirection: 'row',
    marginHorizontal: 16,
    padding: 4,
    borderRadius: 14,
    borderWidth: 1,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentText: {
    fontSize: 12,
  },
  card: {
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  currencyPickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 14,
    maxWidth: '76%',
  },
  flag: {
    fontSize: 26,
    marginRight: 8,
  },
  currencyMeta: {
    flexShrink: 1,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  currencyCode: {
    fontSize: 16,
    fontWeight: '700',
  },
  currencyName: {
    fontSize: 11,
    fontWeight: '500',
  },
  clearChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  clearChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    height: 54,
  },
  symbol: {
    fontSize: 20,
    fontWeight: '700',
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: '800',
    height: '100%',
  },
  groupedPreview: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 8,
  },
  presetsScroll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 10,
  },
  presetChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  presetText: {
    fontSize: 12,
    fontWeight: '700',
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  shareText: {
    fontSize: 12,
    fontWeight: '600',
  },
  wordsOutput: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 29,
  },
  breakdownBox: {
    marginTop: 12,
    padding: 10,
    borderRadius: 12,
  },
  breakdownText: {
    fontSize: 12,
  },
  convertedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  convertedTitle: {
    fontSize: 12,
    fontWeight: '600',
  },
  convertedScale: {
    fontSize: 11,
    fontWeight: '700',
  },
  convertedNumeric: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  convertedWords: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  switchHint: {
    fontSize: 11,
    marginTop: 6,
  },
});
