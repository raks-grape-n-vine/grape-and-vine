import React from 'react';
import { StyleSheet, Text, View, Modal, TouchableOpacity, SafeAreaView } from 'react-native';

const COLORS = {
  background: '#120409',
  cardBackground: '#1A080F',
  border: '#3A1823',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.7)',
  accent: '#E2B873',
};

export default function BurgerMenu({ visible, onClose, onSelectOption }) {
  const menuItems = [
    { id: 'profile', label: 'Personal Details & Address' },
    { id: 'orders', label: 'Orders & Dispatches' },
    { id: 'subscription', label: 'Subscription & Billing' },
    { id: 'referral', label: 'Refer a Friend' },
    { id: 'concierge', label: 'Concierge & Support' },
    { id: 'legal', label: 'Terms & Privacy' },
  ];

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>← CLOSE</Text>
          </TouchableOpacity>
          <Text style={styles.title}>MENU</Text>
          <View style={{ width: 60 }} />
        </View>

        <View style={styles.menuContent}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => {
                onClose();
                onSelectOption(item.id);
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.menuItemText}>{item.label}</Text>
              <Text style={styles.chevron}>→</Text>
            </TouchableOpacity>
          ))}
        </View>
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
  menuContent: { padding: 20, paddingTop: 30 },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuItemText: { color: COLORS.textPrimary, fontSize: 15, fontWeight: '500' },
  chevron: { color: COLORS.accent, fontSize: 16 },
});