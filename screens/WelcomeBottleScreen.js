import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import COLORS from '../theme/colors';

const BOTTLE_OPTIONS = [
  {
    id: 'red',
    type: 'RED WINE',
    title: 'Premier Grand Cru Bordeaux',
    region: 'Margaux, Bordeaux · France',
    notes: 'Rich blackcurrant, dark plum, cedarwood, and velvet tannins.',
    icon: '🍷',
  },
  {
    id: 'white',
    type: 'WHITE WINE',
    title: 'Chablis Grand Cru Chardonnay',
    region: 'Burgundy · France',
    notes: 'Crisp green apple, flinty minerality, citrus blossom, and toasted brioche.',
    icon: '🥂',
  },
  {
    id: 'rose',
    type: 'ROSÉ WINE',
    title: 'Côtes de Provence Prestige',
    region: 'Provence · France',
    notes: 'Wild strawberry, white peach, crushed herbs, and vibrant acidity.',
    icon: '🌸',
  },
  {
    id: 'sparkling',
    type: 'SPARKLING',
    title: 'Vintage Blanc de Blancs Champagne',
    region: 'Épernay, Champagne · France',
    notes: 'Brioche, Meyer lemon, fine persistent bead, and chalky finish.',
    icon: '🍾',
  },
];

export default function WelcomeBottleScreen({ onSelectBottle, selectedBottleId }) {
  const [selected, setSelected] = useState(selectedBottleId || 'red');

  const handleConfirm = () => {
    const chosenBottle = BOTTLE_OPTIONS.find((b) => b.id === selected);
    if (onSelectBottle) {
      onSelectBottle(chosenBottle);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.subtitle}>GRAPE 'N' VINE GIFT</Text>
        <Text style={styles.title}>CLAIM YOUR WELCOME BOTTLE</Text>
        <Text style={styles.description}>
          Select a complimentary bottle below to initialize your private cellar collection.
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {BOTTLE_OPTIONS.map((bottle) => {
          const isSelected = selected === bottle.id;
          return (
            <TouchableOpacity
              key={bottle.id}
              activeOpacity={0.8}
              style={[styles.card, isSelected && styles.cardSelected]}
              onPress={() => setSelected(bottle.id)}
            >
              <View style={styles.cardHeader}>
                <View style={styles.cardTitleGroup}>
                  <Text style={styles.cardType}>
                    {bottle.icon} {bottle.type}
                  </Text>
                  <Text style={styles.cardTitle}>{bottle.title}</Text>
                </View>
                <View style={[styles.radio, isSelected && styles.radioSelected]}>
                  {isSelected && <View style={styles.radioInner} />}
                </View>
              </View>

              <Text style={styles.cardRegion}>{bottle.region}</Text>
              <Text style={styles.cardNotes}>{bottle.notes}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={handleConfirm}>
          <Text style={styles.buttonText}>CONFIRM SELECTION & CONTINUE →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    alignItems: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 1.5,
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 10,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  cardSelected: {
    borderColor: COLORS.border,
    backgroundColor: '#240C15',
    borderWidth: 1.5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  cardTitleGroup: {
    flex: 1,
    marginRight: 10,
  },
  cardType: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 2,
  },
  cardTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  cardRegion: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    marginBottom: 8,
  },
  cardNotes: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    lineHeight: 16,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  radioSelected: {
    borderColor: COLORS.textPrimary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.textPrimary,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
  },
  button: {
    backgroundColor: COLORS.textPrimary,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.background,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
  },
});