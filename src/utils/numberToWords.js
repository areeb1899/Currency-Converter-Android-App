const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];

const TENS = [
  '',
  '',
  'Twenty',
  'Thirty',
  'Forty',
  'Fifty',
  'Sixty',
  'Seventy',
  'Eighty',
  'Ninety',
];

const INTERNATIONAL_SCALES = [
  '',
  'Thousand',
  'Million',
  'Billion',
  'Trillion',
  'Quadrillion',
  'Quintillion',
  'Sextillion',
];

const INDIAN_SCALES = [
  '',
  'Thousand',
  'Lakh',
  'Crore',
  'Arab',
  'Kharab',
  'Neel',
  'Padma',
  'Shankh',
];

const CURRENCY_WORD_UNITS = {
  USD: ['US Dollar', 'US Dollars', 'Cent', 'Cents'],
  EUR: ['Euro', 'Euros', 'Cent', 'Cents'],
  GBP: ['British Pound', 'British Pounds', 'Penny', 'Pence'],
  INR: ['Indian Rupee', 'Indian Rupees', 'Paisa', 'Paise'],
  PKR: ['Pakistani Rupee', 'Pakistani Rupees', 'Paisa', 'Paise'],
  NPR: ['Nepalese Rupee', 'Nepalese Rupees', 'Paisa', 'Paise'],
  BDT: ['Bangladeshi Taka', 'Bangladeshi Taka', 'Poisha', 'Poisha'],
  LKR: ['Sri Lankan Rupee', 'Sri Lankan Rupees', 'Cent', 'Cents'],
  MUR: ['Mauritian Rupee', 'Mauritian Rupees', 'Cent', 'Cents'],
  JPY: ['Japanese Yen', 'Japanese Yen', 'Sen', 'Sen'],
  CNY: ['Chinese Yuan', 'Chinese Yuan', 'Fen', 'Fen'],
  KRW: ['South Korean Won', 'South Korean Won', 'Jeon', 'Jeon'],
  AED: ['UAE Dirham', 'UAE Dirhams', 'Fils', 'Fils'],
  SAR: ['Saudi Riyal', 'Saudi Riyals', 'Halala', 'Halalas'],
  QAR: ['Qatari Riyal', 'Qatari Riyals', 'Dirham', 'Dirhams'],
  KWD: ['Kuwaiti Dinar', 'Kuwaiti Dinars', 'Fils', 'Fils', 3],
  BHD: ['Bahraini Dinar', 'Bahraini Dinars', 'Fils', 'Fils', 3],
  OMR: ['Omani Rial', 'Omani Rials', 'Baisa', 'Baisa', 3],
  JOD: ['Jordanian Dinar', 'Jordanian Dinars', 'Piastre', 'Piastres', 3],
  TND: ['Tunisian Dinar', 'Tunisian Dinars', 'Millime', 'Millimes', 3],
  IQD: ['Iraqi Dinar', 'Iraqi Dinars', 'Fils', 'Fils', 3],
  CHF: ['Swiss Franc', 'Swiss Francs', 'Rappen', 'Rappen'],
  SEK: ['Swedish Krona', 'Swedish Kronor', 'Ore', 'Ore'],
  NOK: ['Norwegian Krone', 'Norwegian Kroner', 'Ore', 'Ore'],
  DKK: ['Danish Krone', 'Danish Kroner', 'Ore', 'Ore'],
  ISK: ['Icelandic Krona', 'Icelandic Kronur', 'Eyrir', 'Aurar'],
  CZK: ['Czech Koruna', 'Czech Koruny', 'Haler', 'Halers'],
  PLN: ['Polish Zloty', 'Polish Zlotys', 'Grosz', 'Groszy'],
  HUF: ['Hungarian Forint', 'Hungarian Forints', 'Filler', 'Filler'],
  RON: ['Romanian Leu', 'Romanian Lei', 'Ban', 'Bani'],
  MDL: ['Moldovan Leu', 'Moldovan Lei', 'Ban', 'Bani'],
  BGN: ['Bulgarian Lev', 'Bulgarian Leva', 'Stotinka', 'Stotinki'],
  BRL: ['Brazilian Real', 'Brazilian Reais', 'Centavo', 'Centavos'],
  ZAR: ['South African Rand', 'South African Rand', 'Cent', 'Cents'],
  TRY: ['Turkish Lira', 'Turkish Lira', 'Kurus', 'Kurus'],
  THB: ['Thai Baht', 'Thai Baht', 'Satang', 'Satang'],
  IDR: ['Indonesian Rupiah', 'Indonesian Rupiah', 'Sen', 'Sen'],
  MYR: ['Malaysian Ringgit', 'Malaysian Ringgit', 'Sen', 'Sen'],
  VND: ['Vietnamese Dong', 'Vietnamese Dong', 'Hao', 'Hao'],
  PHP: ['Philippine Peso', 'Philippine Pesos', 'Centavo', 'Centavos'],
  MXN: ['Mexican Peso', 'Mexican Pesos', 'Centavo', 'Centavos'],
  ARS: ['Argentine Peso', 'Argentine Pesos', 'Centavo', 'Centavos'],
  CLP: ['Chilean Peso', 'Chilean Pesos', 'Centavo', 'Centavos'],
  COP: ['Colombian Peso', 'Colombian Pesos', 'Centavo', 'Centavos'],
  DOP: ['Dominican Peso', 'Dominican Pesos', 'Centavo', 'Centavos'],
  UYU: ['Uruguayan Peso', 'Uruguayan Pesos', 'Centesimo', 'Centesimos'],
  NGN: ['Nigerian Naira', 'Nigerian Naira', 'Kobo', 'Kobo'],
  GHS: ['Ghanaian Cedi', 'Ghanaian Cedis', 'Pesewa', 'Pesewas'],
  ILS: ['Israeli New Shekel', 'Israeli New Shekels', 'Agora', 'Agorot'],
  RUB: ['Russian Ruble', 'Russian Rubles', 'Kopek', 'Kopeks'],
  UAH: ['Ukrainian Hryvnia', 'Ukrainian Hryvnias', 'Kopiyka', 'Kopiykas'],
  KZT: ['Kazakhstani Tenge', 'Kazakhstani Tenge', 'Tiyn', 'Tiyn'],
  GEL: ['Georgian Lari', 'Georgian Lari', 'Tetri', 'Tetri'],
  AZN: ['Azerbaijani Manat', 'Azerbaijani Manats', 'Qepik', 'Qepik'],
  TMT: ['Turkmenistani Manat', 'Turkmenistani Manats', 'Tenge', 'Tenge'],
  UZS: ['Uzbekistani Som', 'Uzbekistani Som', 'Tiyin', 'Tiyin'],
  KGS: ['Kyrgystani Som', 'Kyrgystani Som', 'Tyiyn', 'Tyiyn'],
  TJS: ['Tajikistani Somoni', 'Tajikistani Somoni', 'Diram', 'Diram'],
  MVR: ['Maldivian Rufiyaa', 'Maldivian Rufiyaa', 'Laari', 'Laari'],
  MMK: ['Myanmar Kyat', 'Myanmar Kyats', 'Pya', 'Pyas'],
  KHR: ['Cambodian Riel', 'Cambodian Riels', 'Sen', 'Sen'],
  LAK: ['Lao Kip', 'Lao Kip', 'Att', 'Att'],
  MNT: ['Mongolian Tugrik', 'Mongolian Tugriks', 'Mongo', 'Mongo'],
  CRC: ['Costa Rican Colon', 'Costa Rican Colones', 'Centimo', 'Centimos'],
  PEN: ['Peruvian Sol', 'Peruvian Soles', 'Centimo', 'Centimos'],
  PYG: ['Paraguayan Guarani', 'Paraguayan Guaranies', 'Centimo', 'Centimos'],
  GTQ: ['Guatemalan Quetzal', 'Guatemalan Quetzales', 'Centavo', 'Centavos'],
  MZN: ['Mozambican Metical', 'Mozambican Meticais', 'Centavo', 'Centavos'],
  BWP: ['Botswana Pula', 'Botswana Pula', 'Thebe', 'Thebe'],
  ZMW: ['Zambian Kwacha', 'Zambian Kwacha', 'Ngwee', 'Ngwee'],
  AOA: ['Angolan Kwanza', 'Angolan Kwanzas', 'Centimo', 'Centimos'],
  HRK: ['Croatian Kuna', 'Croatian Kuna', 'Lipa', 'Lipa'],
  XOF: ['West African CFA Franc', 'West African CFA Francs', 'Centime', 'Centimes'],
  XAF: ['Central African CFA Franc', 'Central African CFA Francs', 'Centime', 'Centimes'],
  BTC: ['Bitcoin', 'Bitcoins', 'Satoshi', 'Satoshis', 8],
  ETH: ['Ether', 'Ether', 'Gwei', 'Gwei', 9],
};

/**
 * Resolves singular/plural major and minor unit names for any currency.
 */
export function getCurrencyWordUnits(currency) {
  if (!currency) {
    return {
      majorSingular: 'Unit',
      majorPlural: 'Units',
      minorSingular: 'Cent',
      minorPlural: 'Cents',
      minorDecimals: 2,
    };
  }

  const preset = CURRENCY_WORD_UNITS[currency.code];
  if (preset) {
    return {
      majorSingular: preset[0],
      majorPlural: preset[1],
      minorSingular: preset[2],
      minorPlural: preset[3],
      minorDecimals: preset[4] || 2,
    };
  }

  const singular = currency.name || currency.code;
  const plural = singular.endsWith('s') ? singular : `${singular}s`;
  const lower = singular.toLowerCase();

  let minorSingular = 'Cent';
  let minorPlural = 'Cents';

  if (lower.includes('franc')) {
    minorSingular = 'Centime';
    minorPlural = 'Centimes';
  } else if (lower.includes('peso') || lower.includes('boliviano') || lower.includes('cordoba') || lower.includes('lempira')) {
    minorSingular = 'Centavo';
    minorPlural = 'Centavos';
  } else if (lower.includes('dinar') || lower.includes('dirham')) {
    minorSingular = 'Centime';
    minorPlural = 'Centimes';
  }

  return {
    majorSingular: singular,
    majorPlural: plural,
    minorSingular,
    minorPlural,
    minorDecimals: 2,
  };
}

function twoDigitsToWords(n) {
  if (n === 0) return '';
  if (n < 20) return ONES[n];
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return ones ? `${TENS[tens]} ${ONES[ones]}` : TENS[tens];
}

function threeDigitsToWords(n) {
  if (n === 0) return '';
  const hundreds = Math.floor(n / 100);
  const rem = n % 100;
  const parts = [];
  if (hundreds > 0) parts.push(`${ONES[hundreds]} Hundred`);
  if (rem > 0) parts.push(twoDigitsToWords(rem));
  return parts.join(' ');
}

/**
 * Converts an integer string (arbitrary length up to 24 digits) into English words
 * using either 'international' (Million/Billion) or 'indian' (Lakh/Crore) scale.
 */
export function integerStringToWords(intStr, system = 'international') {
  const cleaned = (intStr || '0').replace(/^0+/, '') || '0';
  if (cleaned === '0') return 'Zero';

  if (system === 'indian') {
    // Split last 3 digits, then chunks of 2 digits from right to left
    const chunks = [];
    if (cleaned.length <= 3) {
      chunks.push(parseInt(cleaned, 10));
    } else {
      chunks.push(parseInt(cleaned.slice(-3), 10));
      let idx = cleaned.length - 3;
      while (idx > 0) {
        const start = Math.max(0, idx - 2);
        chunks.push(parseInt(cleaned.slice(start, idx), 10));
        idx = start;
      }
    }

    if (chunks.length > INDIAN_SCALES.length) {
      return 'Amount exceeds supported scale';
    }

    const parts = [];
    for (let i = chunks.length - 1; i >= 0; i--) {
      const val = chunks[i];
      if (val === 0) continue;
      const chunkWords = i === 0 ? threeDigitsToWords(val) : twoDigitsToWords(val);
      const scale = INDIAN_SCALES[i];
      parts.push(scale ? `${chunkWords} ${scale}` : chunkWords);
    }
    return parts.join(' ');
  }

  // International scale: chunks of 3 digits from right to left
  const chunks = [];
  for (let i = cleaned.length; i > 0; i -= 3) {
    const start = Math.max(0, i - 3);
    chunks.push(parseInt(cleaned.slice(start, i), 10));
  }

  if (chunks.length > INTERNATIONAL_SCALES.length) {
    return 'Amount exceeds supported scale';
  }

  const parts = [];
  for (let i = chunks.length - 1; i >= 0; i--) {
    const val = chunks[i];
    if (val === 0) continue;
    const chunkWords = threeDigitsToWords(val);
    const scale = INTERNATIONAL_SCALES[i];
    parts.push(scale ? `${chunkWords} ${scale}` : chunkWords);
  }
  return parts.join(' ');
}

/**
 * Formats a numeric string with commas according to 'international' or 'indian' grouping.
 */
export function formatGroupedNumber(valueStr, system = 'international') {
  if (!valueStr) return '0';
  const sanitized = String(valueStr).replace(/[^0-9.]/g, '');
  if (!sanitized) return '0';

  const [rawInt, decPart] = sanitized.split('.');
  const intPart = rawInt.replace(/^0+(?=\d)/, '') || '0';

  let groupedInt = intPart;
  if (system === 'indian' && intPart.length > 3) {
    const lastThree = intPart.slice(-3);
    const rest = intPart.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    groupedInt = `${rest},${lastThree}`;
  } else {
    groupedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  return decPart !== undefined ? `${groupedInt}.${decPart}` : groupedInt;
}

/**
 * Returns a short readable summary (e.g., "1.5 Million", "25 Lakh", "2.4 Crore").
 */
export function getShortScaleLabel(intStr, system = 'international') {
  const cleaned = (intStr || '0').replace(/^0+/, '') || '0';
  if (cleaned === '0' || cleaned.length <= 3) return null;

  const num = parseFloat(cleaned);
  if (!isFinite(num)) return null;

  const formatCompact = (divisor, label) => {
    const scaled = num / divisor;
    const rounded = scaled >= 100 ? scaled.toFixed(1) : scaled.toFixed(2);
    const trimmed = rounded.replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1');
    return `${trimmed} ${label}`;
  };

  if (system === 'indian') {
    if (cleaned.length >= 12) return formatCompact(1e11, 'Kharab');
    if (cleaned.length >= 10) return formatCompact(1e9, 'Arab');
    if (cleaned.length >= 8) return formatCompact(1e7, 'Crore');
    if (cleaned.length >= 6) return formatCompact(1e5, 'Lakh');
    return formatCompact(1e3, 'Thousand');
  }

  if (cleaned.length >= 16) return formatCompact(1e15, 'Quadrillion');
  if (cleaned.length >= 13) return formatCompact(1e12, 'Trillion');
  if (cleaned.length >= 10) return formatCompact(1e9, 'Billion');
  if (cleaned.length >= 7) return formatCompact(1e6, 'Million');
  return formatCompact(1e3, 'Thousand');
}

/**
 * Converts a numeric amount string into full currency words.
 */
export function convertAmountToWords(valueStr, currency, system = 'international') {
  const sanitized = String(valueStr || '0').replace(/[^0-9.]/g, '');
  const [rawInt = '0', rawDec = ''] = sanitized.split('.');
  const intClean = rawInt.replace(/^0+/, '') || '0';

  const units = getCurrencyWordUnits(currency);
  const intWords = integerStringToWords(intClean, system);
  const isZero = intClean === '0';
  const isOne = intClean === '1';

  const majorUnit = isOne ? units.majorSingular : units.majorPlural;
  const majorPhrase = `${intWords} ${majorUnit}`;

  let minorPhrase = '';
  const trimmedDec = rawDec.slice(0, units.minorDecimals);
  if (trimmedDec.length > 0) {
    const paddedDec = trimmedDec.padEnd(units.minorDecimals, '0');
    const decClean = paddedDec.replace(/^0+/, '');
    if (decClean.length > 0) {
      const minorWords = integerStringToWords(decClean, system);
      const minorUnit = decClean === '1' ? units.minorSingular : units.minorPlural;
      minorPhrase = `${minorWords} ${minorUnit}`;
    }
  }

  let fullWords = majorPhrase;
  if (minorPhrase) {
    fullWords = isZero ? minorPhrase : `${majorPhrase} and ${minorPhrase}`;
  }

  return {
    words: fullWords,
    majorWords: majorPhrase,
    minorWords: minorPhrase,
    shortScale: getShortScaleLabel(intClean, system),
    formattedNumber: formatGroupedNumber(sanitized || '0', system),
  };
}
