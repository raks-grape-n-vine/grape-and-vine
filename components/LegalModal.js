import React, { useState } from 'react';
import {
  Modal,
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';

const COLORS = {
  background: '#070103',
  cardBackground: '#1E050C',
  border: '#320B17',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255, 255, 255, 0.7)',
  accent: '#D4AF37',
};

const TERMS_TEXT = `GRAPE 'N' VINE LTD — TERMS & CONDITIONS
Last updated: October 2026

1. ABOUT US
Grape 'N' Vine Ltd is a company registered in England and Wales, with its registered office in London. Our business is the sale and supply of wine to members aged 18 years or over.

2. MEMBERSHIP & ELIGIBILITY
- You must be at least 18 years of age to become a member and purchase wine through our service. By creating an account, you confirm that you are 18 or older.
- Membership is by invitation or application only. We reserve the right to accept or decline membership applications at our discretion.
- Your membership is personal to you and may not be transferred to another person. You may share your account access with a partner at your own risk, but you remain fully responsible for all activity and orders placed under your account. We reserve the right to restrict or remove shared access at any time.

3. PRODUCTS, PRICING & PAYMENT
- All wines listed are subject to availability. Publication of a wine does not constitute a legally binding offer. Your order is confirmed only once payment has been successfully processed and we have sent you a confirmation email.
- Full payment is required at the time of order. All costs including product price, delivery, insurance, and applicable duties are paid upfront.
- Prices are shown in Pounds Sterling (£) and include VAT where applicable.
- Payment is processed securely via Stripe. We do not store your full card details on our systems.
- Prices may be updated from time to time without notice. The price charged will be the price displayed at the date your order is confirmed.

4. STORAGE, DELIVERY & DISPATCH
- Wine may be held in secure bonded warehouse facilities on your behalf until you request delivery. Even where wine is stored for you, all costs including duty and VAT are paid upfront — no further payments will be due when your wine is released for delivery.
- Delivery is currently available to addresses in the United Kingdom and Republic of Ireland. We do not deliver to other destinations at this time.
- Someone aged 18 years or older must be present to accept delivery. If no one is available to receive the order, it may be returned to our warehouse and a re-delivery fee may apply.

5. CANCELLATIONS, RETURNS & REFUNDS

5.1 General Policy
Once an order has been confirmed and payment processed, it is considered final. Because many of our wines are allocated or held specifically for you, you cannot cancel your order and request a refund simply if you change your mind. This does not affect your statutory rights.

5.2 Damaged or Faulty Wine
If your wine arrives damaged, appears to be corked, or is otherwise faulty:
- You must notify us within 48 hours of delivery
- Please provide clear photographs of the bottle, packaging, and any damage
- Our team will review your claim and may arrange collection or replacement at our discretion
- Where a replacement is not available, a refund will be issued for the purchase price only
- We are not responsible for damage caused by improper storage or handling after delivery

5.3 Incorrect Orders
If we have sent you the wrong item, please contact us immediately. We will arrange collection and send the correct item at no additional cost to you.

6. YOUR RIGHTS & OUR OBLIGATIONS
Nothing in these terms seeks to exclude or limit your statutory rights as a consumer under UK law, including the Consumer Rights Act 2015 and the Consumer Contracts Regulations 2013. If you have any questions about your rights, please contact us at hello@grapenvine.com.

7. CONTACT INFORMATION
Grape 'N' Vine Ltd
London, United Kingdom
Email: hello@grapenvine.com`;

const PRIVACY_TEXT = `GRAPE 'N' VINE LTD — PRIVACY POLICY
Last updated: October 2026

1. INTRODUCTION
Grape 'N' Vine Ltd respects your privacy and is committed to protecting your personal data. This policy explains what personal data we collect, how we use it, and your rights under the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.

2. WHAT DATA WE COLLECT
We collect and process the following categories of personal information:
- Identity data: Your name, date of birth, and membership details
- Contact data: Your email address, telephone number, and delivery address
- Transaction data: Details of products you have purchased, payments made, and delivery instructions
- Communication preferences: Your choices about how we contact you

We do not collect or store your full credit or debit card details — this is handled securely by our payment provider, Stripe. We do not use analytics tools to track your activity beyond the essential operation of the app.

3. HOW WE USE YOUR DATA
We use your personal data for the following purposes:
- To create, manage, and maintain your membership account
- To process, confirm, store, and deliver your wine orders
- To communicate with you about your orders, releases, and membership updates via email, SMS, and push notifications
- To comply with legal and regulatory obligations, including age verification and excise duty requirements

3.1 Communication Preferences
We may contact you by email, SMS, and push notifications with news, updates, and relevant offers — but only if you have opted in. You can update your preferences or opt out completely at any time directly within the app in your profile settings. There's no need to email us — simply toggle your preferences on or off whenever you like. Transactional messages about your orders and account status will still be sent by email regardless of marketing preferences.

4. DATA SHARING & SECURITY
- We never sell your personal data to third parties for marketing purposes.
- We may share your data only with trusted third parties necessary to operate our service, including:
  - Payment processor Stripe (for secure transaction processing)
  - Our warehouse and delivery partners (only the information required to store and deliver your order)
  - Professional advisors and legal authorities where required by law
- Your data is stored securely and only accessible by authorised personnel. We implement industry-standard security measures to protect your information from unauthorised access, loss, or misuse.

5. YOUR RIGHTS
Under UK data protection law, you have the following rights:
- Right to access: Request a copy of the personal data we hold about you
- Right to correction: Request that we update or correct inaccurate information
- Right to erasure: Request deletion of your personal data (subject to legal record-keeping requirements)
- Right to restrict processing: Request we stop processing your data in certain circumstances
- Right to data portability: Request a machine-readable copy of your data
- Right to object: Object to our processing of your data for legitimate business purposes

To exercise any of these rights, please contact us at hello@grapenvine.com. We will respond to valid requests within one month.

6. DATA RETENTION
We retain your personal data only for as long as necessary:
- Account and order data: retained for the duration of your membership and for up to 7 years after account closure for legal, tax, and accounting purposes
- Communication preferences: retained until you update them or close your account
- When your data is no longer required, it is securely deleted or anonymised

7. CONTACT & DATA CONTROLLER
The data controller responsible for your personal data is:
Grape 'N' Vine Ltd
London, United Kingdom
Email: hello@grapenvine.com

If you have concerns about how we process your personal data, you may also report concerns to the Information Commissioner's Office (ICO), the UK's independent data protection regulator.`;

export default function LegalModal({ visible, onClose, initialTab = 'terms' }) {
  const [activeTab, setActiveTab] = useState(initialTab);

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />

        <View style={styles.topBar}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>← CLOSE</Text>
          </TouchableOpacity>
          <Text style={styles.title}>LEGAL</Text>
          <View style={{ width: 60 }} />
        </View>

        <View style={styles.tabContainer}>
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'terms' && styles.tabActive]}
              onPress={() => setActiveTab('terms')}
            >
              <Text style={[styles.tabText, activeTab === 'terms' && styles.tabTextActive]}>
                TERMS
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'privacy' && styles.tabActive]}
              onPress={() => setActiveTab('privacy')}
            >
              <Text style={[styles.tabText, activeTab === 'privacy' && styles.tabTextActive]}>
                PRIVACY
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.contentText}>
            {activeTab === 'terms' ? TERMS_TEXT : PRIVACY_TEXT}
          </Text>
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
  tabContainer: { paddingHorizontal: 20, paddingTop: 16 },
  tabRow: { flexDirection: 'row', backgroundColor: COLORS.cardBackground, borderRadius: 12, padding: 4, borderWidth: 1, borderColor: COLORS.border },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  tabActive: { backgroundColor: COLORS.border },
  tabText: { color: COLORS.textSecondary, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  tabTextActive: { color: COLORS.textPrimary },
  scrollContent: { padding: 20, paddingBottom: 40 },
  contentText: { color: COLORS.textSecondary, fontSize: 12, lineHeight: 20 },
});