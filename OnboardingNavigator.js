import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import AgeGateScreen from './AgeGateScreen';
import WelcomeBottleScreen from './WelcomeBottleScreen';

export default function OnboardingNavigator({ onCompleteOnboarding }) {
  // Step manager: 'age_gate' | 'welcome_bottle' | 'door_transition' | 'pouring_transition'
  const [step, setStep] = useState('age_gate');
  const [selectedBottle, setSelectedBottle] = useState(null);

  // Handle automatic timer transitions for splash/loading screens
  useEffect(() => {
    let timer;
    if (step === 'door_transition') {
      timer = setTimeout(() => {
        setStep('pouring_transition');
      }, 2500);
    } else if (step === 'pouring_transition') {
      timer = setTimeout(() => {
        if (onCompleteOnboarding) {
          onCompleteOnboarding(selectedBottle);
        }
      }, 2500);
    }
    return () => clearTimeout(timer);
  }, [step, selectedBottle, onCompleteOnboarding]);

  // 1. Age Gate Handler
  const handleAgeConfirmed = () => {
    setStep('welcome_bottle');
  };

  // 2. Welcome Bottle Handler
  const handleBottleSelected = (bottle) => {
    setSelectedBottle(bottle);
    // Transitions directly into opening cellar door
    setStep('door_transition');
  };

  // RENDER FLOW: Step 1 - Age Verification
  if (step === 'age_gate') {
    return <AgeGateScreen onConfirmAge={handleAgeConfirmed} />;
  }

  // RENDER FLOW: Step 2 - Welcome Bottle Selection
  if (step === 'welcome_bottle') {
    return (
      <WelcomeBottleScreen
        onSelectBottle={handleBottleSelected}
        selectedBottleId={selectedBottle?.id}
      />
    );
  }

  // RENDER FLOW: Steps 3 & 4 - Animated Transitions ("Opening Cellar Door..." & "Pouring Today's Release...")
  if (step === 'door_transition' || step === 'pouring_transition') {
    return (
      <SafeAreaView style={styles.transitionContainer}>
        <StatusBar barStyle="light-content" />
        <View style={styles.logoContainer}>
          <Text style={styles.brandLogoText}>GV</Text>
          <Text style={styles.brandTitle}>GRAPE 'N' VINE</Text>
        </View>

        <ActivityIndicator size="small" color="#FFFFFF" style={styles.spinner} />

        <Text style={styles.transitionText}>
          {step === 'door_transition'
            ? 'OPENING THE CELLAR DOOR...'
            : "POURING TODAY'S RELEASE..."}
        </Text>
      </SafeAreaView>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  transitionContainer: {
    flex: 1,
    backgroundColor: '#120409',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  brandLogoText: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  brandTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 3,
    marginTop: 10,
  },
  spinner: {
    marginBottom: 20,
  },
  transitionText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.8)',
    letterSpacing: 2,
    textAlign: 'center',
  },
});