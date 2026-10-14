import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';

// ✅ Reads from your .env file — keys hidden & safe
const AIRTABLE_BASE_ID = process.env.EXPO_PUBLIC_AIRTABLE_BASE_ID;
const AIRTABLE_PAT = process.env.EXPO_PUBLIC_AIRTABLE_PAT;

export default function SignInScreen({ onSignInSuccess, onNavigateToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const passwordRef = useRef(null);

  const handleSignIn = async () => {
    const formattedEmail = email.trim().toLowerCase();

    if (!formattedEmail || !password.trim()) {
      Alert.alert('Missing Fields', 'Please enter both your email and password.');
      return;
    }

    setIsLoading(true);

    try {
      // Build safe, clean URL
      const filterFormula = `LOWER({Email}) = '${formattedEmail}'`;
      const encodedFilter = encodeURIComponent(filterFormula);
      const searchUrl = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/Customers?filterByFormula=${encodedFilter}`;

      const response = await fetch(searchUrl, {
        headers: {
          Authorization: `Bearer ${AIRTABLE_PAT}`,
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();

      if (result.records && result.records.length > 0) {
        const record = result.records[0];
        const fields = record.fields;

        const fetchedUserData = {
          airtableRecordId: record.id,
          firstName: fields['First Name'] || '',
          lastName: fields['Last Name'] || '',
          email: fields['Email'] || formattedEmail,
          phone: fields['Phone Number'] || '',
          address: fields['Address Line 1'] || '',
          city: fields['City'] || '',
          postcode: fields['Postcode'] || '',
          membershipTier: fields['Membership Tier'] || 'Tastemaker',
          selectedStyles: fields['Wine Styles'] || [],
          selectedSpends: fields['Price Range'] || [],
        };

        if (onSignInSuccess) {
          onSignInSuccess(fetchedUserData);
        }
      } else {
        Alert.alert(
          'Member Not Found',
          'We couldn’t find an active vault profile associated with this email address.'
        );
      }
    } catch (error) {
      console.error('Sign in error:', error);
      Alert.alert('Error', 'Unable to verify profile. Please check your network connection.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <Text style={styles.brandSubtitle}>GRAPE 'N' VINE</Text>
          <Text style={styles.title}>WELCOME BACK</Text>
          <Text style={styles.subtitle}>Sign in to access your private cellar vault.</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>EMAIL ADDRESS</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />

          <Text style={styles.label}>PASSWORD</Text>
          <TextInput
            ref={passwordRef}
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={handleSignIn}
          />

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSignIn}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#070103" />
            ) : (
              <Text style={styles.submitButtonText}>ACCESS VAULT →</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Not a Grand Cru member yet? </Text>
          <TouchableOpacity onPress={onNavigateToSignUp}>
            <Text style={styles.linkText}>Apply Here</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070103' },
  content: { flex: 1, paddingHorizontal: 24, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 32 },
  brandSubtitle: { color: '#D4AF37', fontSize: 10, fontWeight: '800', letterSpacing: 2, marginBottom: 6 },
  title: { color: '#FFFFFF', fontSize: 26, fontWeight: '900', letterSpacing: 1.5, marginBottom: 8 },
  subtitle: { color: 'rgba(255, 255, 255, 0.6)', fontSize: 13, textAlign: 'center' },
  form: { marginBottom: 24 },
  label: { color: '#D4AF37', fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 8, marginTop: 12 },
  input: { backgroundColor: '#1E050C', borderRadius: 12, borderWidth: 1, borderColor: '#320B17', height: 50, paddingHorizontal: 16, color: '#FFFFFF', fontSize: 14 },
  submitButton: { backgroundColor: '#FFFFFF', height: 52, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 24 },
  submitButtonText: { color: '#070103', fontSize: 12, fontWeight: '900', letterSpacing: 1.5 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 24 },
  footerText: { color: 'rgba(255, 255, 255, 0.6)', fontSize: 13 },
  linkText: { color: '#D4AF37', fontSize: 13, fontWeight: '700' },
});