import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: 'intro',
    headline: 'Welcome to Grape & Vine',
    body: 'We connect you with exceptional, small-batch wines from independent family vineyards around the world.',
  },
  {
    id: '1',
    headline: 'Direct from the Source',
    body: 'Partnering directly with family-run estates to bring you unique wines at fair prices.',
  },
  {
    id: '2',
    headline: 'Spot & Share Great Finds',
    body: 'Found something special? Scan and share — our team will source it for the community.',
  },
  {
    id: '3',
    headline: 'More Than Just a Wine Club',
    body: 'Build your profile, unlock early access, exclusive releases, rewards, and special events.',
  },
];

export default function WelcomeScreen({ onContinue, onOpenSignIn }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef(null);

  const handleScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveSlide(index);
  };

  const handleSkip = () => {
    console.log('Skip pressed — onContinue type:', typeof onContinue);
    if (onContinue) {
      onContinue();
    } else {
      Alert.alert('Debug', 'onContinue prop is missing');
    }
  };

  const handleSignIn = () => {
    console.log('Sign In pressed — onOpenSignIn type:', typeof onOpenSignIn);
    if (onOpenSignIn) {
      onOpenSignIn();
    } else {
      Alert.alert('Debug', 'onOpenSignIn prop is missing');
    }
  };

  const goToNext = () => {
    if (activeSlide < slides.length - 1) {
      scrollRef.current?.scrollTo({ x: (activeSlide + 1) * width, animated: true });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Skip Button */}
      <TouchableOpacity
        style={styles.skipBtn}
        activeOpacity={0.6}
        onPress={handleSkip}
      >
        <Text style={styles.skipText}>Skip →</Text>
      </TouchableOpacity>

      {/* Brand Name */}
      <Text style={styles.brandName}>GRAPE & VINE</Text>

      {/* Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {slides.map((item, index) => (
          <View key={item.id} style={styles.slide}>
            <View style={styles.visualPlaceholder}>
              <Text style={styles.visualEmoji}>
                {index === 0 ? '🍷' : index === 1 ? '🍇' : index === 2 ? '📸' : '✨'}
              </Text>
            </View>
            <Text style={styles.headline}>{item.headline}</Text>
            <Text style={styles.body}>{item.body}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Dots */}
      <View style={styles.dotsContainer}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, activeSlide === i ? styles.dotActive : styles.dotInactive]}
          />
        ))}
      </View>

      {/* Bottom Buttons */}
      <View style={styles.bottomSection}>
        {activeSlide === slides.length - 1 ? (
          <>
            <TouchableOpacity
              style={styles.primaryBtn}
              activeOpacity={0.8}
              onPress={handleSkip}
            >
              <Text style={styles.primaryBtnText}>BECOME A MEMBER</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryBtn}
              activeOpacity={0.6}
              onPress={handleSignIn}
            >
              <Text style={styles.secondaryBtnText}>EXISTING MEMBER? SIGN IN</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.nextBtn}
            activeOpacity={0.8}
            onPress={goToNext}
          >
            <Text style={styles.nextBtnText}>NEXT →</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070103',
  },
  skipBtn: {
    position: 'absolute',
    top: 20,
    right: 24,
    zIndex: 100,
    padding: 8,
  },
  skipText: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 14,
    fontWeight: '500',
  },
  brandName: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 3,
    color: 'rgba(255, 255, 255, 0.35)',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  slide: {
    width,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 32,
  },
  visualPlaceholder: {
    width: 200,
    height: 200,
    borderRadius: 24,
    backgroundColor: '#1E050C',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#320B17',
  },
  visualEmoji: {
    fontSize: 64,
  },
  headline: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 32,
  },
  body: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.55)',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 8,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 32,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 6,
  },
  dotInactive: {
    backgroundColor: '#2A0812',
  },
  dotActive: {
    backgroundColor: '#D4AF37',
    width: 24,
  },
  bottomSection: {
    paddingHorizontal: 32,
    paddingBottom: 48,
    width: '100%',
  },
  primaryBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  primaryBtnText: {
    color: '#070103',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
  },
  secondaryBtn: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: 'rgba(255, 255, 255, 0.45)',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  nextBtn: {
    backgroundColor: '#D4AF37',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 32,
  },
  nextBtnText: {
    color: '#070103',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
});