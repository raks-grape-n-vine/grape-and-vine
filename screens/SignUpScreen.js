// screens/SignUpScreen.js
import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../theme/colors';

export default function SignUpScreen({ selectedBottle, onSignUpSuccess, onBack }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Refs for focusing next inputs on Return press
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleContinue = () => {
    if (!fullName || !email || !password) {
      alert('Please fill in all details.');
      return;
    }
    onSignUpSuccess({ fullName, email, password });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backButtonText}>← BACK</Text>
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.stepBadge}>STEP 2 OF 3</Text>
            <Text style={styles.title}>CREATE YOUR CELLAR ACCOUNT</Text>
            <Text style={styles.subtitle}>
              Your account grants access to drop notifications, cellar vaults, and tracking.
            </Text>
          </View>

          {/* SELECTED BOTTLE SUMMARY BANNER */}
          {selectedBottle && (
            <View style={styles.selectedBanner}>
              <Text style={styles.selectedBannerLabel}>SELECTED WELCOME BOTTLE</Text>
              <Text style={styles.selectedBannerTitle}>{selectedBottle.name}</Text>
              <Text style={styles.selectedBannerPrice}>{selectedBottle.price}</Text>
            </View>
          )}

          {/* INPUT FORM */}
          <View style={styles.form}>
            {/* FULL NAME */}
            <Text style={styles.label}>FULL NAME</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Alexander Wright"
              placeholderTextColor={COLORS.textMuted}
              value={fullName}
              onChangeText={setFullName}
              // Autofill
              textContentType="name"
              autoComplete="name"
              // Keyboard Focus Jump
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
              blurOnSubmit={false}
            />

            {/* EMAIL ADDRESS */}
            <Text style={styles.label}>EMAIL ADDRESS</Text>
            <TextInput
              ref={emailRef}
              style={styles.input}
              placeholder="alexander@example.com"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              // Autofill
              textContentType="emailAddress"
              autoComplete="email"
              // Keyboard Focus Jump
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              blurOnSubmit={false}
            />

            {/* PASSWORD */}
            <Text style={styles.label}>PASSWORD</Text>
            <TextInput
              ref={passwordRef}
              style={styles.input}
              placeholder="••••••••••••"
              placeholderTextColor={COLORS.textMuted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              // Autofill
              textContentType="newPassword"
              autoComplete="password-new"
              // Keyboard Submit
              returnKeyType="go"
              onSubmitEditing={handleContinue}
            />
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleContinue} activeOpacity={0.85}>
            <Text style={styles.submitButtonText}>PROCEED TO CHECKOUT</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { padding: 20 },
  backButton: { marginBottom: 16 },
  backButtonText: { color: COLORS.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  header: { marginBottom: 20 },
  stepBadge: { color: COLORS.badgeGoldText, fontSize: 10, fontWeight: '800', letterSpacing: 2, marginBottom: 6 },
  title: { color: COLORS.textPrimary, fontSize: 22, fontWeight: '800', letterSpacing: 1, marginBottom: 8 },
  subtitle: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 19 },
  selectedBanner: { backgroundColor: COLORS.cardBackground, padding: 14, borderRadius: 12, marginBottom: 24, borderWidth: 1, borderColor: COLORS.borderSubtle },
  selectedBannerLabel: { color: COLORS.badgeGoldText, fontSize: 9, fontWeight: '800', letterSpacing: 1, marginBottom: 4 },
  selectedBannerTitle: { color: COLORS.textPrimary, fontSize: 14, fontWeight: '700' },
  selectedBannerPrice: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  form: { marginBottom: 28 },
  label: { color: COLORS.textMuted, fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 8 },
  input: { backgroundColor: COLORS.cardBackground, borderWidth: 1, borderColor: COLORS.borderSubtle, borderRadius: 10, padding: 14, color: COLORS.textPrimary, fontSize: 14, marginBottom: 16 },
  submitButton: { backgroundColor: '#F6F5EA', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  submitButtonText: { color: COLORS.background, fontSize: 12, fontWeight: '800', letterSpacing: 1 },
});