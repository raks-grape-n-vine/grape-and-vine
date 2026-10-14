import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Modal,
} from 'react-native';

const COLORS = {
  background: '#070103',
  cardBackground: '#1E050C',
  border: '#320B17',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.7)',
  accent: '#D4AF37',
  success: '#4CAF50',
};

const FAQS = [
  {
    question: 'How do I place an order?',
    answer: 'Browse our current offerings, select the wines you\'d like, and complete checkout. All prices include delivery to the UK and Republic of Ireland.',
  },
  {
    question: 'Can I store my wine with you?',
    answer: 'Yes — your wine can be held securely in our bonded warehouse until you\'re ready for delivery. Everything is paid upfront, no extra storage fees.',
  },
  {
    question: 'How do I request delivery?',
    answer: 'Go to your Cellar screen, select the bottles you\'d like delivered, and confirm your delivery address. Duty and VAT have already been paid — delivery is arranged at your convenience.',
  },
  {
    question: 'What happens if a bottle arrives damaged?',
    answer: 'Please notify us within 48 hours and send photos of the bottle and packaging. We\'ll arrange a replacement or refund.',
  },
];

export default function ConciergeModal({ visible, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const handleSend = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert('Please fill in all fields');
      return;
    }
    console.log('Message sent:', { name, email, message });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 3000);
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.topBar}>
            <TouchableOpacity onPress={onClose} style={styles.backBtn}>
              <Text style={styles.backBtnText}>← CLOSE</Text>
            </TouchableOpacity>
            <Text style={styles.title}>GET IN TOUCH</Text>
            <View style={{ width: 60 }} />
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <View style={styles.introSection}>
              <Text style={styles.introTitle}>We're here to help</Text>
              <Text style={styles.introText}>
                Have a question or need assistance? Send us a message below and our team will get back to you as soon as possible.
              </Text>
              <View style={styles.emailRow}>
                <Text style={styles.label}>Email us directly at:</Text>
                <Text style={styles.emailLink}>hello@grapenvine.com</Text>
              </View>
            </View>

            <View style={styles.formSection}>
              {submitted ? (
                <View style={styles.successBox}>
                  <Text style={styles.successIcon}>✓</Text>
                  <Text style={styles.successTitle}>Message Sent!</Text>
                  <Text style={styles.successText}>We'll be in touch shortly.</Text>
                </View>
              ) : (
                <>
                  <Text style={styles.sectionTitle}>Send us a message</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Your name"
                    placeholderTextColor="rgba(255,255,255,0.4)"
                    value={name}
                    onChangeText={setName}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Your email address"
                    placeholderTextColor="rgba(255,255,255,0.4)"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                  <TextInput
                    style={styles.textArea}
                    placeholder="How can we help?"
                    placeholderTextColor="rgba(255,255,255,0.4)"
                    value={message}
                    onChangeText={setMessage}
                    multiline
                    textAlignVertical="top"
                  />
                  <TouchableOpacity style={styles.sendBtn} onPress={handleSend} activeOpacity={0.8}>
                    <Text style={styles.sendBtnText}>SEND MESSAGE</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>

            <View style={styles.faqSection}>
              <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
              {FAQS.map((faq, index) => (
                <View key={index} style={styles.faqItem}>
                  <TouchableOpacity
                    style={styles.faqQuestion}
                    onPress={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  >
                    <Text style={styles.faqQuestionText}>{faq.question}</Text>
                    <Text style={styles.faqToggle}>{expandedFaq === index ? '−' : '+'}</Text>
                  </TouchableOpacity>
                  {expandedFaq === index && (
                    <View style={styles.faqAnswer}>
                      <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  topBar: { height: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  backBtn: { paddingVertical: 6, paddingHorizontal: 10, backgroundColor: COLORS.cardBackground, borderRadius: 6 },
  backBtnText: { color: COLORS.accent, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  title: { color: COLORS.textPrimary, fontSize: 13, fontWeight: '800', letterSpacing: 1.5 },
  scrollContent: { padding: 20, paddingBottom: 40 },

  introSection: { marginBottom: 32 },
  introTitle: { color: COLORS.textPrimary, fontSize: 22, fontWeight: '700', marginBottom: 8 },
  introText: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 22, marginBottom: 16 },
  emailRow: { marginTop: 8 },
  label: { color: COLORS.textSecondary, fontSize: 12 },
  emailLink: { color: COLORS.accent, fontSize: 14, fontWeight: '600', marginTop: 4 },

  formSection: { marginBottom: 40 },
  sectionTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '700', marginBottom: 16 },
  input: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: COLORS.textPrimary,
    fontSize: 14,
    marginBottom: 12,
  },
  textArea: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: COLORS.textPrimary,
    fontSize: 14,
    height: 120,
    marginBottom: 16,
  },
  sendBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  sendBtnText: { color: '#070103', fontSize: 13, fontWeight: '800', letterSpacing: 1 },

  successBox: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  successIcon: { fontSize: 40, color: COLORS.success, marginBottom: 12 },
  successTitle: { color: COLORS.textPrimary, fontSize: 18, fontWeight: '700', marginBottom: 4 },
  successText: { color: COLORS.textSecondary, fontSize: 14 },

  faqSection: {},
  faqItem: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    marginBottom: 10,
    overflow: 'hidden',
  },
  faqQuestion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  faqQuestionText: { color: COLORS.textPrimary, fontSize: 14, fontWeight: '600', flex: 1 },
  faqToggle: { color: COLORS.accent, fontSize: 18, fontWeight: '500', marginLeft: 10 },
  faqAnswer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  faqAnswerText: { color: COLORS.textSecondary, fontSize: 13, lineHeight: 20, marginTop: 12 },
});