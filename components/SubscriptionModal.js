import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Alert,
  Linking,
  Modal,
} from 'react-native';

const COLORS = {
  background: '#070103',
  cardBackground: '#1E050C',
  border: '#320B17',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.7)',
  accent: '#D4AF37',
};

export default function SubscriptionModal({ visible, onClose, userData }) {
  const handleManageBilling = () => {
    Alert.alert(
      'Manage Billing',
      'This will open your secure billing portal in your browser.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open', onPress: () => Linking.openURL('https://grapenvine.com/billing') }
      ]
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        
        <View style={styles.topBar}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>← CLOSE</Text>
          </TouchableOpacity>
          <Text style={styles.title}>SUBSCRIPTION & BILLING</Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* CURRENT PLAN CARD */}
          <View style={styles.planCard}>
            <Text style={styles.planLabel}>CURRENT PLAN</Text>
            <Text style={styles.planName}>Member</Text>
            <View style={styles.divider} />
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Next payment</Text>
              <Text style={styles.detailValue}>14 Nov 2026</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Amount</Text>
              <Text style={styles.detailValue}>£0.00 / yr</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Payment method</Text>
              <Text style={styles.detailValue}>Card ending in ••••4242</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Status</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>ACTIVE</Text>
              </View>
            </View>
          </View>

          {/* MANAGE BUTTONS */}
          <View style={styles.buttonSection}>
            <TouchableOpacity style={styles.primaryBtn} onPress={handleManageBilling} activeOpacity={0.8}>
              <Text style={styles.primaryBtnText}>MANAGE PAYMENT METHOD</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.secondaryBtn} 
              onPress={() => Alert.alert(
                'Need Help?',
                'Email us at hello@grapenvine.com and we\'ll be happy to assist with your subscription.',
                [{ text: 'Got it' }]
              )}
              activeOpacity={0.8}
            >
              <Text style={styles.secondaryBtnText}>HAVE A QUESTION?</Text>
            </TouchableOpacity>
          </View>

          {/* INFO TEXT */}
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              Your membership gives you access to our monthly releases, cellar storage, and exclusive events. 
              Your subscription will renew automatically each year unless cancelled at least 30 days before renewal.
            </Text>
          </View>

        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  topBar: { height: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  closeBtn: { paddingVertical: 6, paddingHorizontal: 10, backgroundColor: COLORS.cardBackground, borderRadius: 6 },
  closeBtnText: { color: COLORS.accent, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  title: { color: COLORS.textPrimary, fontSize: 13, fontWeight: '800', letterSpacing: 1.5 },
  scrollContent: { padding: 20, paddingBottom: 40 },

  planCard: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
  },
  planLabel: { color: COLORS.textSecondary, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
  planName: { color: COLORS.textPrimary, fontSize: 24, fontWeight: '700', marginBottom: 16 },
  divider: { height: 1, backgroundColor: COLORS.border, marginBottom: 16 },
  
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  detailLabel: { color: COLORS.textSecondary, fontSize: 14 },
  detailValue: { color: COLORS.textPrimary, fontSize: 14, fontWeight: '500' },
  
  statusBadge: {
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: { color: '#4CAF50', fontSize: 11, fontWeight: '700', letterSpacing: 1 },

  buttonSection: { marginBottom: 24 },
  primaryBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryBtnText: { color: '#070103', fontSize: 13, fontWeight: '800', letterSpacing: 1 },
  secondaryBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryBtnText: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '700', letterSpacing: 1 },

  infoBox: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: 16,
  },
  infoText: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 18 },
});