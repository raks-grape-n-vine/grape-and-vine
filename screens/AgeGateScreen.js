import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';

export default function AgeGateScreen({ onConfirmAge }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Crest Logo */}
        <Image
          source={require('../assets/logo-white.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
        {/* Brand Text */}
        <Text style={styles.brandTitle}>GRAPE 'N' VINE</Text>

        <View style={styles.card}>
          <Text style={styles.subHeader}>AGE VERIFICATION</Text>
          <Text style={styles.title}>Are you 18 or older?</Text>
          <Text style={styles.description}>
            To access exclusive Grape 'N' Vine releases, vault allocations, and digital cellar services, you must be of legal drinking age in the UK.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={onConfirmAge}
          >
            <Text style={styles.primaryButtonText}>YES, I AM 18 OR OVER</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            activeOpacity={0.85}
            onPress={() => alert('You must be 18 or older to enter.')}
          >
            <Text style={styles.secondaryButtonText}>NO, I AM UNDER 18</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.disclaimer}>Please drink responsibly. bedrinkaware.co.uk</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070103',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoImage: {
    width: 60,
    height: 60,
    marginBottom: 8,
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 3,
    marginBottom: 24,
  },
  card: {
    width: '100%',
    backgroundColor: '#1E050C',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#320B17',
    alignItems: 'center',
  },
  subHeader: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 6,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 24,
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#070103',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  secondaryButton: {
    backgroundColor: '#2A0812',
    width: '100%',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3E0D1B',
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  disclaimer: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 10,
    marginTop: 24,
    textAlign: 'center',
  },
});