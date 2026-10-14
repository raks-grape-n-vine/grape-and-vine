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
  Alert,
  Clipboard,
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

export default function ReferralModal({ visible, onClose, userData }) {
  const [friendName, setFriendName] = useState('');
  const [friendEmail, setFriendEmail] = useState('');
  const [copied, setCopied] = useState(false);

  const referralCode = userData?.firstName 
    ? `${userData.firstName.toUpperCase()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`
    : 'GRAPEVINE-2026';
  
  const referralLink = `https://grapenvine.com/refer?ref=${referralCode}`;

  const handleCopyLink = async () => {
    await Clipboard.setStringAsync(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendInvite = () => {
    if (!friendName.trim() || !friendEmail.trim()) {
      Alert.alert('Please fill in your friend\'s name and email');
      return;
    }
    console.log('Invite sent to:', friendEmail, 'from:', referralCode);
    Alert.alert(
      'Invite Sent! 🎉',
      `${friendName} will receive an email shortly with your invitation.`,
      [
        { 
          text: 'Great!', 
          onPress: () => {
            setFriendName('');
            setFriendEmail('');
          }
        }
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
          <Text style={styles.title}>REFER A FRIEND</Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* HEADER */}
          <View style={styles.headerSection}>
            <Text style={styles.emoji}>🍷</Text>
            <Text style={styles.heading}>Share the experience</Text>
            <Text style={styles.subheading}>
              Invite a fellow wine lover to join Grape 'N' Vine. When they become a member, you'll both enjoy exclusive benefits.
            </Text>
          </View>

          {/* YOUR LINK */}
          <View style={styles.linkSection}>
            <Text style={styles.sectionLabel}>Your referral link</Text>
            <View style={styles.linkBox}>
              <Text style={styles.linkText} numberOfLines={1}>{referralLink}</Text>
              <TouchableOpacity 
                style={styles.copyBtn} 
                onPress={handleCopyLink}
                activeOpacity={0.8}
              >
                <Text style={styles.copyBtnText}>{copied ? '✓ COPIED' : 'COPY'}</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.codeLabel}>Your code: <Text style={styles.codeValue}>{referralCode}</Text></Text>
          </View>

          {/* DIVIDER */}
          <View style={styles.divider}>
            <Text style={styles.dividerText}>OR</Text>
          </View>

          {/* SEND INVITE FORM */}
          <View style={styles.formSection}>
            <Text style={styles.sectionLabel}>Send a direct invitation</Text>
            <TextInput
              style={styles.input}
              placeholder="Friend's name"
              placeholderTextColor="rgba(255,255,255,0.4)"
              value={friendName}
              onChangeText={setFriendName}
              autoCapitalize="words"
            />
            <TextInput
              style={styles.input}
              placeholder="Friend's email address"
              placeholderTextColor="rgba(255,255,255,0.4)"
              value={friendEmail}
              onChangeText={setFriendEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TouchableOpacity style={styles.sendBtn} onPress={handleSendInvite} activeOpacity={0.8}>
              <Text style={styles.sendBtnText}>SEND INVITATION</Text>
            </TouchableOpacity>
          </View>

          {/* HOW IT WORKS */}
          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>How it works</Text>
            
            <View style={styles.stepRow}>
              <View style={styles.stepNumber}><Text style={styles.stepNumText}>1</Text></View>
              <View style={styles.stepTextWrap}>
                <Text style={styles.stepTitle}>Share your link</Text>
                <Text style={styles.stepDesc}>Send your unique code or link to anyone you'd like to invite</Text>
              </View>
            </View>
            
            <View style={styles.stepRow}>
              <View style={styles.stepNumber}><Text style={styles.stepNumText}>2</Text></View>
              <View style={styles.stepTextWrap}>
                <Text style={styles.stepTitle}>They apply & join</Text>
                <Text style={styles.stepDesc}>Your friend creates their account and enters your code during sign-up</Text>
              </View>
            </View>
            
            <View style={styles.stepRow}>
              <View style={styles.stepNumber}><Text style={styles.stepNumText}>3</Text></View>
              <View style={styles.stepTextWrap}>
                <Text style={styles.stepTitle}>You both benefit</Text>
                <Text style={styles.stepDesc}>Once their membership is confirmed, we'll apply your rewards to your accounts</Text>
              </View>
            </View>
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

  headerSection: { alignItems: 'center', marginBottom: 32 },
  emoji: { fontSize: 48, marginBottom: 16 },
  heading: { color: COLORS.textPrimary, fontSize: 22, fontWeight: '700', marginBottom: 8 },
  subheading: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 22, textAlign: 'center' },

  linkSection: { marginBottom: 24 },
  sectionLabel: { color: COLORS.textSecondary, fontSize: 12, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 },
  linkBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.cardBackground, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, padding: 12, marginBottom: 8 },
  linkText: { color: COLORS.textPrimary, fontSize: 12, flex: 1 },
  copyBtn: { backgroundColor: COLORS.accent, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 6, marginLeft: 10 },
  copyBtnText: { color: '#070103', fontSize: 10, fontWeight: '800' },
  codeLabel: { color: COLORS.textSecondary, fontSize: 12 },
  codeValue: { color: COLORS.accent, fontWeight: '600' },

  divider: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 24 },
  dividerText: { color: COLORS.border, fontSize: 12, paddingHorizontal: 10 },

  formSection: { marginBottom: 32 },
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
  sendBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  sendBtnText: { color: '#070103', fontSize: 13, fontWeight: '800', letterSpacing: 1 },

  infoSection: {},
  infoTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '700', marginBottom: 20 },
  stepRow: { flexDirection: 'row', marginBottom: 20, alignItems: 'flex-start' },
  stepNumber: { 
    width: 36, 
    height: 36, 
    borderRadius: 18, 
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumText: { color: COLORS.accent, fontSize: 14, fontWeight: '700' },
  stepTextWrap: { flex: 1 },
  stepTitle: { color: COLORS.textPrimary, fontSize: 14, fontWeight: '600', marginBottom: 2 },
  stepDesc: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 18 },
});