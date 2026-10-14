// screens/TasteSurveyScreen.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../theme/colors';

const SURVEY_QUESTIONS = [
  {
    id: 'styles',
    title: 'WHAT WINE STYLES DO YOU ENJOY?',
    subtitle: 'Select all that appeal to your palate.',
    options: [
      { id: 'red_light', label: '🍷 Light & Delicate Reds', detail: 'Pinot Noir, Gamay' },
      { id: 'red_medium', label: '🍷 Medium & Spicy Reds', detail: 'Rioja, Syrah, Grenache' },
      { id: 'red_bold', label: '🍷 Bold & Full-Bodied Reds', detail: 'Bordeaux, Cabernet, Malbec' },
      { id: 'white_crisp', label: '🥂 Crisp & Refreshing Whites', detail: 'Sauvignon Blanc, Pinot Grigio' },
      { id: 'white_rich', label: '🥂 Rich & Oaky Whites', detail: 'Oaked Chardonnay, Viognier' },
      { id: 'white_aromatic', label: '🥂 Aromatic & Floral Whites', detail: 'Riesling, Gewürztraminer' },
      { id: 'rose', label: '🌸 Dry Provençal Rosé', detail: 'Pale, crisp, red-berry driven' },
      { id: 'sparkling', label: '🍾 Champagne & Fine Sparkling', detail: 'Cava, Crémant, Grower Champagne' },
    ],
  },
  {
    id: 'flavors',
    title: 'WHAT FLAVORS DO YOU LOVE?',
    subtitle: 'Choose flavor notes you naturally lean toward.',
    options: [
      { id: 'flavor_berry', label: '🍓 Ripe Berry & Red Fruit' },
      { id: 'flavor_oak', label: '🪵 Oak, Vanilla & Toast' },
      { id: 'flavor_earth', label: '🌿 Earthy, Leather & Mineral Depth' },
      { id: 'flavor_citrus', label: '🍋 Citrus, Zest & Crisp Acidity' },
      { id: 'flavor_floral', label: '🍯 Floral, Honey & Stone Fruit' },
    ],
  },
  {
    id: 'occasions',
    title: 'HOW DO YOU PLAN TO ENJOY YOUR WINE?',
    subtitle: 'Select all occasions that fit your lifestyle.',
    options: [
      { id: 'dinner', label: '🍽️ Pairing with home-cooked meals' },
      { id: 'gift', label: '🎁 Gifting to friends, clients & family' },
      { id: 'party', label: '🎉 Weekend gatherings & celebrations' },
      { id: 'cellar', label: '🍷 Cellaring long-term for future drinking' },
    ],
  },
  {
    id: 'focus',
    title: 'WHAT MATTERS MOST IN YOUR BOTTLE SELECTIONS?',
    subtitle: 'What guides your drinking choices?',
    options: [
      { id: 'boutique', label: '💎 Rare, micro-batch boutique allocations' },
      { id: 'classics', label: '🏆 Iconic, high-scoring classic estates' },
      { id: 'organic', label: '🍇 Organic, biodynamic or low-intervention' },
      { id: 'value', label: '🏷️ Exceptional value-to-quality ratio' },
    ],
  },
];

export default function TasteSurveyScreen({ onCompleteSurvey }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const question = SURVEY_QUESTIONS[currentStep];
  const selectedForQuestion = answers[question.id] || [];

  const toggleOption = (optionId) => {
    setAnswers((prev) => {
      const currentSelections = prev[question.id] || [];
      const exists = currentSelections.includes(optionId);
      const updated = exists
        ? currentSelections.filter((id) => id !== optionId)
        : [...currentSelections, optionId];

      return { ...prev, [question.id]: updated };
    });
  };

  const handleNext = () => {
    if (currentStep < SURVEY_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onCompleteSurvey(answers);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* PROGRESS BAR */}
        <View style={styles.progressBarBg}>
          <View 
            style={[
              styles.progressBarFill, 
              { width: `${((currentStep + 1) / SURVEY_QUESTIONS.length) * 100}%` }
            ]} 
          />
        </View>

        <View style={styles.headerRow}>
          {currentStep > 0 ? (
            <TouchableOpacity onPress={handleBack}>
              <Text style={styles.navText}>← BACK</Text>
            </TouchableOpacity>
          ) : <View />}
          <Text style={styles.stepIndicator}>QUESTION {currentStep + 1} OF {SURVEY_QUESTIONS.length}</Text>
        </View>

        {/* QUESTION HEADER */}
        <View style={styles.questionHeader}>
          <Text style={styles.questionTitle}>{question.title}</Text>
          <Text style={styles.questionSubtitle}>{question.subtitle}</Text>
        </View>

        {/* OPTIONS LIST */}
        {question.options.map((opt) => {
          const isSelected = selectedForQuestion.includes(opt.id);
          return (
            <TouchableOpacity
              key={opt.id}
              style={[styles.optionCard, isSelected && styles.optionCardSelected]}
              onPress={() => toggleOption(opt.id)}
              activeOpacity={0.85}
            >
              <View style={styles.checkboxOuter}>
                {isSelected && <View style={styles.checkboxInner} />}
              </View>
              <View style={styles.optionTextContainer}>
                <Text style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>
                  {opt.label}
                </Text>
                {opt.detail && <Text style={styles.optionDetail}>{opt.detail}</Text>}
              </View>
            </TouchableOpacity>
          );
        })}

      </ScrollView>

      {/* FOOTER ACTION BUTTON */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.continueButton, 
            selectedForQuestion.length === 0 && styles.continueButtonDisabled
          ]}
          onPress={handleNext}
          disabled={selectedForQuestion.length === 0}
          activeOpacity={0.85}
        >
          <Text style={styles.continueButtonText}>
            {currentStep === SURVEY_QUESTIONS.length - 1 ? 'SELECT MY WELCOME BOTTLE' : 'NEXT QUESTION'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { padding: 20, paddingBottom: 100 },
  progressBarBg: { height: 4, backgroundColor: COLORS.borderSubtle, borderRadius: 2, marginBottom: 16 },
  progressBarFill: { height: 4, backgroundColor: COLORS.badgeGoldText, borderRadius: 2 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  navText: { color: COLORS.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  stepIndicator: { color: COLORS.badgeGoldText, fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  questionHeader: { marginBottom: 24 },
  questionTitle: { color: COLORS.textPrimary, fontSize: 20, fontWeight: '800', letterSpacing: 1, marginBottom: 6 },
  questionSubtitle: { color: COLORS.textSecondary, fontSize: 13 },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  optionCardSelected: { borderColor: COLORS.badgeGoldText, backgroundColor: '#380B17' },
  checkboxOuter: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  checkboxInner: { width: 10, height: 10, borderRadius: 3, backgroundColor: COLORS.badgeGoldText },
  optionTextContainer: { flex: 1 },
  optionLabel: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '700' },
  optionLabelSelected: { color: COLORS.textPrimary },
  optionDetail: { color: COLORS.textMuted, fontSize: 11, marginTop: 2 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.background, padding: 16, borderTopWidth: 1, borderTopColor: COLORS.borderSubtle },
  continueButton: { backgroundColor: '#F6F5EA', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  continueButtonDisabled: { opacity: 0.4 },
  continueButtonText: { color: COLORS.background, fontSize: 12, fontWeight: '800', letterSpacing: 1 },
});