import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { COLORS } from '../theme/colors';

const TOTAL_STEPS = 5;
const GOLD = '#D4AF37';

const WINE_STYLES = [
  { id: 'bold_reds', label: 'Bold, Full-Bodied Reds', sub: 'Bordeaux, Malbec, Shiraz' },
  { id: 'light_reds', label: 'Light & Smooth Reds', sub: 'Pinot Noir, Merlot, Rioja' },
  { id: 'crisp_whites', label: 'Crisp & Refreshing Whites', sub: 'Sauvignon Blanc, Pinot Grigio' },
  { id: 'oaked_whites', label: 'Rich & Oaked Whites', sub: 'Chardonnay, Viognier' },
  { id: 'bubbles', label: 'Prosecco, Champagne & Bubbles', sub: 'Sparkling Vintages' },
  { id: 'rose', label: 'Dry & Fruity Rose', sub: 'Provence & Crisp Roses' },
  { id: 'fortified', label: 'Dessert & Fortified', sub: 'Port, Sherry, Sauternes' },
];

const BUYING_INTENTS = [
  { id: 'everyday', label: 'Everyday & Upcoming Occasions', sub: 'Looking for great bottles ready to open soon.' },
  { id: 'mix', label: 'A Bit of Everything', sub: 'A mix of casual drinking and holding onto special bottles.' },
  { id: 'cellar', label: 'Cellar & Collect', sub: 'Primarily building a long-term cellar portfolio.' },
];

const BOTTLE_SPENDS = [
  { id: '8_15', label: 'GBP 8 - GBP 15', sub: 'Everyday Mid-Week Drinking' },
  { id: '15_30', label: 'GBP 15 - GBP 30', sub: 'Weekend & Dinner Parties' },
  { id: '30_60', label: 'GBP 30 - GBP 60', sub: 'Special Dinners & Gifting' },
  { id: '60_120', label: 'GBP 60 - GBP 120', sub: 'Fine Wine & Celebration' },
  { id: '120_plus', label: 'GBP 120+', sub: 'Rare & Collectible Vintages' },
];

const e = React.createElement;

export default function OnboardingScreen({ onCompleteOnboarding, onGoBack }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Step 1 - Personal Details
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('');

  // Step 2 - Contact & Address
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postcode, setPostcode] = useState('');

  // Step 3 & 4 - Palate & Buying Preferences
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [buyingIntent, setBuyingIntent] = useState('mix');
  const [selectedSpends, setSelectedSpends] = useState([]);

  // Step 5 - Notifications
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(true);

  const toggleStyle = (id) => {
    setSelectedStyles((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSpend = (id) => {
    setSelectedSpends((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNextStep1 = () => {
    if (!firstName.trim() || !lastName.trim() || !dob.trim()) {
      Alert.alert('Required Fields', 'Please fill in First Name, Last Name, and Date of Birth.');
      return;
    }
    setStep(2);
  };

  const handleNextStep2 = () => {
    const trimmedAddress = address.trim();
    const trimmedCity = city.trim();
    const trimmedPostcode = postcode.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedEmail || !trimmedPhone || !trimmedAddress || !trimmedCity || !trimmedPostcode) {
      let missing = [];
      if (!trimmedAddress) missing.push('Street Address');
      if (!trimmedCity) missing.push('City/Town');
      if (!trimmedPostcode) missing.push('Postcode');
      if (!trimmedEmail) missing.push('Email');
      if (!trimmedPhone) missing.push('Phone');
      
      Alert.alert(
        'Please Complete Your Details',
        'Missing: ' + missing.join(', ') + '.\\n\\nAll fields are needed for UK delivery.',
        [{ text: 'OK' }]
      );
      return;
    }
    setStep(3);
  };

  const handleNextStep3 = () => {
    if (selectedStyles.length === 0) {
      Alert.alert('Selection Required', 'Please select at least one wine style preference.');
      return;
    }
    setStep(4);
  };

  const handleNextStep4 = () => {
    if (selectedSpends.length === 0) {
      Alert.alert('Selection Required', 'Please select at least one bottle spend range.');
      return;
    }
    setStep(5);
  };

  const handleFinish = async () => {
    setLoading(true);
    const payload = {
      firstName,
      lastName,
      dob,
      email,
      phone,
      address,
      city,
      postcode,
      selectedStyles,
      intent: buyingIntent,
      selectedSpends,
      pushEnabled,
      emailEnabled,
      smsEnabled,
    };

    try {
      if (onCompleteOnboarding) {
        await onCompleteOnboarding(payload);
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to save profile preferences.');
    } finally {
      setLoading(false);
    }
  };

  const renderProgressBar = () => {
    const segments = [];
    for (let i = 0; i < TOTAL_STEPS; i++) {
      const active = i + 1 <= step;
      segments.push(
        e(View, {
          key: 'progress-' + i,
          style: [styles.progressSegment, active ? styles.progressActive : styles.progressInactive],
        })
      );
    }
    return e(View, { style: styles.progressContainer }, segments);
  };

  return e(
    SafeAreaView,
    { style: styles.container },
    e(StatusBar, { barStyle: 'light-content' }),
    renderProgressBar(),
    e(
      ScrollView,
      { contentContainerStyle: styles.scrollContent, keyboardShouldPersistTaps: 'handled' },

      // STEP 1: PERSONAL DETAILS — WITH AUTOFILL ✅
      step === 1
        ? e(
            View,
            null,
            e(Text, { style: styles.sectionHeader }, 'MEMBER PROFILE'),
            e(Text, { style: styles.title }, 'PERSONAL DETAILS'),
            e(Text, { style: styles.subtitle }, 'Let us get to know you better. All fields are required.'),
            
            e(Text, { style: styles.label }, 'FIRST NAME *'),
            e(TextInput, {
              style: styles.input,
              value: firstName,
              onChangeText: setFirstName,
              placeholder: 'First name',
              placeholderTextColor: COLORS.textSecondary,
              autoCapitalize: 'words',
              autoComplete: 'given-name',
            }),
            
            e(Text, { style: styles.label }, 'LAST NAME *'),
            e(TextInput, {
              style: styles.input,
              value: lastName,
              onChangeText: setLastName,
              placeholder: 'Last name',
              placeholderTextColor: COLORS.textSecondary,
              autoCapitalize: 'words',
              autoComplete: 'family-name',
            }),
            
            e(Text, { style: styles.label }, 'DATE OF BIRTH (DD/MM/YYYY) *'),
            e(TextInput, {
              style: styles.input,
              value: dob,
              onChangeText: setDob,
              placeholder: 'DD/MM/YYYY',
              placeholderTextColor: COLORS.textSecondary,
              keyboardType: 'numbers-and-punctuation',
              autoComplete: 'bday',
            }),
            
            e(
              TouchableOpacity,
              { style: styles.primaryButton, onPress: handleNextStep1, activeOpacity: 0.8 },
              e(Text, { style: styles.primaryButtonText }, 'CONTINUE TO CONTACT & ADDRESS')
            ),
            e(
              TouchableOpacity,
              { style: styles.backButton, onPress: onGoBack, activeOpacity: 0.8 },
              e(Text, { style: styles.backButtonText }, 'BACK TO WELCOME OVERVIEW')
            )
          )
        : null,

      // STEP 2: CONTACT AND UK ADDRESS — WITH AUTOFILL ✅
      step === 2
        ? e(
            View,
            null,
            e(Text, { style: styles.sectionHeader }, 'CELLAR DISPATCH'),
            e(Text, { style: styles.title }, 'CONTACT AND UK ADDRESS'),
            e(Text, { style: styles.subtitle }, 'Where should we send your wines? All fields are required.'),
            
            e(Text, { style: styles.label }, 'EMAIL ADDRESS *'),
            e(TextInput, {
              style: styles.input,
              value: email,
              onChangeText: setEmail,
              placeholder: 'you@email.com',
              placeholderTextColor: COLORS.textSecondary,
              keyboardType: 'email-address',
              autoCapitalize: 'none',
              autoComplete: 'email',
            }),
            
            e(Text, { style: styles.label }, 'UK MOBILE NUMBER *'),
            e(TextInput, {
              style: styles.input,
              value: phone,
              onChangeText: setPhone,
              placeholder: '07...',
              placeholderTextColor: COLORS.textSecondary,
              keyboardType: 'phone-pad',
              autoComplete: 'tel',
            }),
            
            e(Text, { style: styles.label }, 'BUILDING / STREET ADDRESS *'),
            e(TextInput, {
              style: styles.input,
              value: address,
              onChangeText: setAddress,
              placeholder: 'e.g. 12 Vine Street',
              placeholderTextColor: COLORS.textSecondary,
              autoComplete: 'street-address',
            }),
            
            e(
              View,
              { style: styles.row },
              e(
                View,
                { style: [styles.flex1, styles.marginRight8] },
                e(Text, { style: styles.label }, 'CITY / TOWN *'),
                e(TextInput, {
                  style: styles.input,
                  value: city,
                  onChangeText: setCity,
                  placeholder: 'City',
                  placeholderTextColor: COLORS.textSecondary,
                  autoComplete: 'address-level2',
                })
              ),
              e(
                View,
                { style: styles.flex1 },
                e(Text, { style: styles.label }, 'UK POSTCODE *'),
                e(TextInput, {
                  style: styles.input,
                  value: postcode,
                  onChangeText: setPostcode,
                  placeholder: 'Postcode',
                  placeholderTextColor: COLORS.textSecondary,
                  autoCapitalize: 'characters',
                  autoComplete: 'postal-code',
                })
              )
            ),
            
            e(
              TouchableOpacity,
              { style: styles.primaryButton, onPress: handleNextStep2, activeOpacity: 0.8 },
              e(Text, { style: styles.primaryButtonText }, 'START TASTE PROFILE')
            ),
            e(
              TouchableOpacity,
              { style: styles.backButton, onPress: () => setStep(1), activeOpacity: 0.8 },
              e(Text, { style: styles.backButtonText }, 'BACK TO PERSONAL DETAILS')
            )
          )
        : null,

      // STEP 3: WINE STYLES
      step === 3
        ? e(
            View,
            null,
            e(Text, { style: styles.sectionHeader }, 'PALATE PREFERENCES (1/2)'),
            e(Text, { style: styles.title }, 'WHAT STYLES DO YOU ENJOY?'),
            e(Text, { style: styles.subtitle }, 'Select at least one style so we feature bottles you will love.'),
            WINE_STYLES.map((item) => {
              const active = selectedStyles.includes(item.id);
              return e(
                TouchableOpacity,
                {
                  key: item.id,
                  style: [styles.card, active && styles.cardActive],
                  onPress: () => toggleStyle(item.id),
                  activeOpacity: 0.8,
                },
                e(
                  View,
                  { style: styles.cardTextContainer },
                  e(Text, { style: styles.cardTitle }, item.label),
                  e(Text, { style: styles.cardSubtitle }, item.sub)
                ),
                e(
                  View,
                  { style: [styles.checkbox, active && styles.checkboxActive] },
                  active ? e(Text, { style: styles.checkmark }, 'X') : null
                )
              );
            }),
            e(
              TouchableOpacity,
              { style: styles.primaryButton, onPress: handleNextStep3, activeOpacity: 0.8 },
              e(Text, { style: styles.primaryButtonText }, 'NEXT: PRICE POINTS')
            ),
            e(
              TouchableOpacity,
              { style: styles.backButton, onPress: () => setStep(2), activeOpacity: 0.8 },
              e(Text, { style: styles.backButtonText }, 'BACK TO ADDRESS DETAILS')
            )
          )
        : null,

      // STEP 4: BOTTLE SPEND
      step === 4
        ? e(
            View,
            null,
            e(Text, { style: styles.sectionHeader }, 'PALATE PREFERENCES (2/2)'),
            e(Text, { style: styles.title }, 'TYPICAL BOTTLE SPEND'),
            e(Text, { style: styles.subtitle }, 'Select at least one price range you feel comfortable with.'),
            BOTTLE_SPENDS.map((item) => {
              const active = selectedSpends.includes(item.id);
              return e(
                TouchableOpacity,
                {
                  key: item.id,
                  style: [styles.card, active && styles.cardActive],
                  onPress: () => toggleSpend(item.id),
                  activeOpacity: 0.8,
                },
                e(
                  View,
                  { style: styles.cardTextContainer },
                  e(Text, { style: styles.cardTitle }, item.label),
                  e(Text, { style: styles.cardSubtitle }, item.sub)
                ),
                e(
                  View,
                  { style: [styles.checkbox, active && styles.checkboxActive] },
                  active ? e(Text, { style: styles.checkmark }, 'X') : null
                )
              );
            }),
            e(
              TouchableOpacity,
              { style: styles.primaryButton, onPress: handleNextStep4, activeOpacity: 0.8 },
              e(Text, { style: styles.primaryButtonText }, 'CONTINUE TO PREFERENCES')
            ),
            e(
              TouchableOpacity,
              { style: styles.backButton, onPress: () => setStep(3), activeOpacity: 0.8 },
              e(Text, { style: styles.backButtonText }, 'BACK TO WINE STYLES')
            )
          )
        : null,

      // STEP 5: NOTIFICATIONS & FINISH
      step === 5
        ? e(
            View,
            null,
            e(Text, { style: styles.sectionHeader }, 'VAULT ALERTS'),
            e(Text, { style: styles.title }, 'NOTIFICATIONS & PREFERENCES'),
            e(Text, { style: styles.subtitle }, 'Never miss a limited drop tailored to your preferences.'),
            e(
              View,
              { style: styles.toggleCard },
              e(
                View,
                { style: styles.toggleTextContainer },
                e(Text, { style: styles.cardTitle }, 'Push Notifications'),
                e(Text, { style: styles.cardSubtitle }, 'Get instant alerts when releases matching your palate drop.')
              ),
              e(Switch, {
                value: pushEnabled,
                onValueChange: setPushEnabled,
                trackColor: { false: COLORS.border, true: GOLD },
                thumbColor: '#FFFFFF',
              })
            ),
            e(
              View,
              { style: styles.toggleCard },
              e(
                View,
                { style: styles.toggleTextContainer },
                e(Text, { style: styles.cardTitle }, 'Email Releases and Journal'),
                e(Text, { style: styles.cardSubtitle }, 'Receive monthly vintage updates and cellar reports.')
              ),
              e(Switch, {
                value: emailEnabled,
                onValueChange: setEmailEnabled,
                trackColor: { false: COLORS.border, true: GOLD },
                thumbColor: '#FFFFFF',
              })
            ),
            e(
              View,
              { style: styles.toggleCard },
              e(
                View,
                { style: styles.toggleTextContainer },
                e(Text, { style: styles.cardTitle }, 'SMS Priority Alerts'),
                e(Text, { style: styles.cardSubtitle }, 'Text alerts for direct vault physical dispatch confirmations.')
              ),
              e(Switch, {
                value: smsEnabled,
                onValueChange: setSmsEnabled,
                trackColor: { false: COLORS.border, true: GOLD },
                thumbColor: '#FFFFFF',
              })
            ),
            e(
              TouchableOpacity,
              {
                style: styles.primaryButton,
                onPress: handleFinish,
                activeOpacity: 0.8,
                disabled: loading,
              },
              loading
                ? e(ActivityIndicator, { color: '#000000' })
                : e(Text, { style: styles.primaryButtonText }, 'OPEN THE VAULT')
            ),
            e(
              TouchableOpacity,
              { style: styles.backButton, onPress: () => setStep(4), activeOpacity: 0.8 },
              e(Text, { style: styles.backButtonText }, 'BACK TO PRICE POINTS')
            )
          )
        : null
    )
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  progressContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    justifyContent: 'space-between',
  },
  progressSegment: {
    height: 4,
    flex: 1,
    marginHorizontal: 3,
    borderRadius: 2,
  },
  progressActive: {
    backgroundColor: GOLD,
  },
  progressInactive: {
    backgroundColor: COLORS.border,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionHeader: {
    color: GOLD,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 6,
    textAlign: 'center',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 18,
  },
  label: {
    color: GOLD,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    backgroundColor: COLORS.cardBackground,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: COLORS.textPrimary,
    fontSize: 14,
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
  },
  flex1: {
    flex: 1,
  },
  marginRight8: {
    marginRight: 8,
  },
  card: {
    backgroundColor: COLORS.cardBackground,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardActive: {
    borderColor: GOLD,
  },
  cardTextContainer: {
    flex: 1,
    paddingRight: 12,
  },
  cardTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: GOLD,
    borderColor: GOLD,
  },
  checkmark: {
    color: '#000000',
    fontSize: 13,
    fontWeight: '800',
  },
  toggleCard: {
    backgroundColor: COLORS.cardBackground,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleTextContainer: {
    flex: 1,
    paddingRight: 12,
  },
  primaryButton: {
    backgroundColor: COLORS.textPrimary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  primaryButtonText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  backButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  backButtonText: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
});