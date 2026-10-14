import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import ConciergeModal from '../components/ConciergeModal.js';

const COLORS = {
  background: '#120409',
  cardBackground: '#1A080F',
  border: '#3A1823',
  borderSubtle: 'rgba(255, 255, 255, 0.08)',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.7)',
  accent: '#E2B873',
};

const TIER_DETAILS = {
  cellar_club: {
    name: 'Cellar Club',
    price: '£25 / month',
    perks: 'Bonded Vault Storage · Standard Dispatch Rates · Allocation Access',
  },
  explorer: {
    name: 'Explorer',
    price: '£50 / month',
    perks: 'Priority Allocations · Free Tasting Notes · Priority Dispatch Rates',
  },
  grand_reserve: {
    name: 'Grand Reserve',
    price: '£100 / month',
    perks: 'Free Standard Dispatches · VIP Concierge · Rare Vintage Drops',
  },
};

export default function ProfileScreen({ userData, onUpdateUserData, onSignOut }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isConciergeVisible, setIsConciergeVisible] = useState(false);

  // Editable Form State
  const [firstName, setFirstName] = useState(userData?.firstName || 'Alexander');
  const [lastName, setLastName] = useState(userData?.lastName || 'Sterling');
  const [email, setEmail] = useState(userData?.email || 'alexander@example.co.uk');
  const [phone, setPhone] = useState(userData?.phone || '+44 7700 900077');
  const [membershipTier, setMembershipTier] = useState(userData?.membershipTier || 'explorer');

  // Input Refs
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  const activeTierObj = TIER_DETAILS[membershipTier] || TIER_DETAILS.explorer;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updatedData = {
        ...userData,
        firstName,
        lastName,
        email,
        phone,
        membershipTier,
      };

      if (onUpdateUserData) {
        await onUpdateUserData(updatedData);
      }

      setIsEditing(false);
      Alert.alert('Profile Updated', 'Your profile and membership details have been saved.');
    } catch (error) {
      Alert.alert('Error', 'Could not update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* HEADER — Title only, button moved down */}
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>PERSONAL DETAILS & ADDRESS</Text>
          </View>

          {/* Membership Tier Card */}
          <View style={styles.tierCard}>
            <Text style={styles.sectionHeader}>CURRENT SUBSCRIPTION</Text>
            <View style={styles.tierHeaderRow}>
              <Text style={styles.tierName}>{activeTierObj.name}</Text>
              <Text style={styles.tierPrice}>{activeTierObj.price}</Text>
            </View>
            <Text style={styles.tierPerks}>{activeTierObj.perks}</Text>

            {isEditing && (
              <View style={styles.tierSelectorContainer}>
                <Text style={styles.fieldLabel}>CHANGE SUBSCRIPTION TIER</Text>
                {Object.keys(TIER_DETAILS).map((tierKey) => (
                  <TouchableOpacity
                    key={tierKey}
                    style={[
                      styles.tierOption,
                      membershipTier === tierKey && styles.tierOptionSelected,
                    ]}
                    onPress={() => setMembershipTier(tierKey)}
                  >
                    <Text
                      style={[
                        styles.tierOptionText,
                        membershipTier === tierKey && styles.tierOptionTextSelected,
                      ]}
                    >
                      {TIER_DETAILS[tierKey].name} ({TIER_DETAILS[tierKey].price})
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Personal Information */}
          <View style={styles.card}>
            <Text style={styles.sectionHeader}>PERSONAL INFORMATION</Text>

            <Text style={styles.fieldLabel}>FIRST NAME</Text>
            <TextInput
              style={[styles.input, !isEditing && styles.inputDisabled]}
              value={firstName}
              onChangeText={setFirstName}
              editable={isEditing}
              returnKeyType="next"
              onSubmitEditing={() => lastNameRef.current?.focus()}
            />

            <Text style={styles.fieldLabel}>LAST NAME</Text>
            <TextInput
              ref={lastNameRef}
              style={[styles.input, !isEditing && styles.inputDisabled]}
              value={lastName}
              onChangeText={setLastName}
              editable={isEditing}
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
            />

            <Text style={styles.fieldLabel}>EMAIL ADDRESS</Text>
            <TextInput
              ref={emailRef}
              style={[styles.input, !isEditing && styles.inputDisabled]}
              value={email}
              onChangeText={setEmail}
              editable={isEditing}
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next"
              onSubmitEditing={() => phoneRef.current?.focus()}
            />

            <Text style={styles.fieldLabel}>MOBILE NUMBER</Text>
            <TextInput
              ref={phoneRef}
              style={[styles.input, !isEditing && styles.inputDisabled]}
              value={phone}
              onChangeText={setPhone}
              editable={isEditing}
              keyboardType="phone-pad"
            />
          </View>

          {/* EDIT / SAVE BUTTON — Now at the bottom of the form */}
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => (isEditing ? handleSave() : setIsEditing(true))}
            disabled={isSaving}
          >
            {isSaving ? (
              <ActivityIndicator size="small" color="#070103" />
            ) : (
              <Text style={styles.editButtonText}>
                {isEditing ? '✓ SAVE CHANGES' : '✏ EDIT DETAILS'}
              </Text>
            )}
          </TouchableOpacity>

          {/* Concierge & Support Action */}
          <TouchableOpacity
            style={styles.conciergeBtn}
            onPress={() => setIsConciergeVisible(true)}
          >
            <Text style={styles.conciergeBtnText}>💬 CONTACT CELLAR CONCIERGE</Text>
          </TouchableOpacity>

          {/* Sign Out Action */}
          <TouchableOpacity style={styles.signOutBtn} onPress={onSignOut}>
            <Text style={styles.signOutBtnText}>SIGN OUT</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <ConciergeModal
        visible={isConciergeVisible}
        onClose={() => setIsConciergeVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  headerRow: {
    marginBottom: 20,
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
  },
  editButton: {
    backgroundColor: COLORS.accent,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  editButtonText: {
    color: '#070103',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  tierCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.accent,
    marginBottom: 16,
  },
  sectionHeader: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  tierHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  tierName: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '900',
  },
  tierPrice: {
    color: COLORS.accent,
    fontSize: 14,
    fontWeight: '800',
  },
  tierPerks: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  tierSelectorContainer: {
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    paddingTop: 12,
  },
  tierOption: {
    backgroundColor: COLORS.background,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 6,
  },
  tierOptionSelected: {
    borderColor: COLORS.accent,
  },
  tierOptionText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  tierOptionTextSelected: {
    color: COLORS.accent,
  },
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },
  fieldLabel: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 10,
    marginBottom: 4,
  },
  input: {
    backgroundColor: COLORS.background,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 44,
    paddingHorizontal: 12,
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  inputDisabled: {
    opacity: 0.6,
  },
  conciergeBtn: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.accent,
    marginBottom: 12,
  },
  conciergeBtnText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  signOutBtn: {
    backgroundColor: COLORS.border,
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signOutBtnText: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
});