import React from 'react';
import { StyleSheet, View, Image, TouchableOpacity, Text } from 'react-native';

export default function Header({ onMenuPress, showBack, onBackPress }) {
  return (
    <View style={styles.headerContainer}>
      {/* LEFT ITEM: BACK BUTTON OR LOGO */}
      {showBack ? (
        <TouchableOpacity onPress={onBackPress} style={styles.backButton} activeOpacity={0.7}>
          <Text style={styles.backText}>← BACK</Text>
        </TouchableOpacity>
      ) : (
        <Image
          source={require('../assets/logo-white.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
      )}

      {/* RIGHT ITEM: BURGER MENU BUTTON */}
      <TouchableOpacity onPress={onMenuPress} activeOpacity={0.7} style={styles.menuButton}>
        <View style={styles.menuLine} />
        <View style={styles.menuLine} />
        <View style={styles.menuLine} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    height: 56,
    backgroundColor: '#070103',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1A040A',
  },
  logoImage: {
    width: 28,
    height: 28,
  },
  backButton: {
    paddingVertical: 6,
    paddingRight: 12,
  },
  backText: {
    color: '#E2B873',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  menuButton: {
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuLine: {
    width: 18,
    height: 2,
    backgroundColor: '#FFFFFF',
    marginVertical: 1.5,
    borderRadius: 1,
  },
});