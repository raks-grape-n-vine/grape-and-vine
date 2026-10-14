import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

import CheckoutModal from '../components/CheckoutModal';
import WineDetailModal from '../components/WineDetailModal';

export default function VaultScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('instock');
  const [isCheckoutVisible, setIsCheckoutVisible] = useState(false);
  const [selectedWine, setSelectedWine] = useState(null);

  // Vault Items tagged with availability status
  const vaultItems = [
    {
      id: 'drc-2017',
      status: 'instock',
      allocationTag: '2017 ALLOCATION',
      title: 'Domaine de la Romanée-Conti',
      region: 'Échezeaux Grand Cru · Burgundy, France',
      perspectiveQuote: 'A masterpiece of precision offering intense red fruit notes.',
      criticScore: '97 PTS',
      criticSource: 'PARKER',
      vivinoScore: '4.7',
      unitPrice: 2850,
      abv: '13.0%',
      body: 'FULL',
      drinkingWindow: '2026 – 2045',
    },
    {
      id: 'lafite-2015',
      status: 'instock',
      allocationTag: '2015 ALLOCATION',
      title: 'Château Lafite Rothschild',
      region: 'Pauillac Premier Grand Cru · Bordeaux, France',
      perspectiveQuote: 'Phenomenal depth and density, balanced by lively acidity.',
      criticScore: '99 PTS',
      criticSource: 'SUCKLING',
      vivinoScore: '4.8',
      unitPrice: 1150,
      abv: '12.5%',
      body: 'FULL',
      drinkingWindow: '2025 – 2055',
    },
    // Example upcoming item (ready when needed)
    /*
    {
      id: 'latour-2018',
      status: 'upcoming',
      allocationTag: '2018 ALLOCATION',
      title: 'Château Latour Premier Grand Cru',
      region: 'Pauillac · Bordeaux, France',
      perspectiveQuote: 'Structured and timeless, arriving next quarter.',
      criticScore: '100 PTS',
      criticSource: 'PARKER',
      vivinoScore: '4.9',
      unitPrice: 1450,
      abv: '13.5%',
      body: 'FULL',
      drinkingWindow: '2028 – 2060',
    }
    */
  ];

  // Filter items based on active tab
  const inStockItems = vaultItems.filter((item) => item.status === 'instock');
  const upcomingItems = vaultItems.filter((item) => item.status === 'upcoming');

  const currentItems = activeTab === 'instock' ? inStockItems : upcomingItems;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.subHeader}>GRAPE 'N' VINE SELECTION</Text>
        <Text style={styles.mainTitle}>G'N'V VAULT</Text>

        {/* TOP SEGMENTED TABS WITH DYNAMIC COUNTERS */}
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[
              styles.toggleBtn,
              activeTab === 'instock' && styles.toggleBtnActive,
            ]}
            activeOpacity={0.85}
            onPress={() => setActiveTab('instock')}
          >
            <Text
              style={[
                styles.toggleText,
                activeTab === 'instock' && styles.toggleTextActive,
              ]}
            >
              IN STOCK ({inStockItems.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleBtn,
              activeTab === 'upcoming' && styles.toggleBtnActive,
            ]}
            activeOpacity={0.85}
            onPress={() => setActiveTab('upcoming')}
          >
            <Text
              style={[
                styles.toggleText,
                activeTab === 'upcoming' && styles.toggleTextActive,
              ]}
            >
              UPCOMING ({upcomingItems.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* VAULT ITEMS LIST OR EMPTY STATES */}
        {currentItems.length > 0 ? (
          currentItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              activeOpacity={0.88}
              onPress={() => setSelectedWine(item)}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.allocationTag}>{item.allocationTag}</Text>
                <Text style={styles.availabilityTag}>
                  {item.status === 'instock'
                    ? 'AVAILABLE IN VAULT'
                    : 'COMING SOON'}
                </Text>
              </View>

              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemSub}>{item.region}</Text>
              <Text style={styles.itemDesc}>"{item.perspectiveQuote}"</Text>

              <View style={styles.reviewRow}>
                <View style={styles.reviewBox}>
                  <Text style={styles.reviewLabel}>CRITIC</Text>
                  <Text style={styles.reviewValue}>
                    {item.criticScore} ({item.criticSource})
                  </Text>
                </View>
                <View style={styles.reviewBox}>
                  <Text style={styles.reviewLabel}>COMMUNITY</Text>
                  <Text style={styles.reviewValue}>
                    {item.vivinoScore} ★ (Vivino)
                  </Text>
                </View>
              </View>

              <View style={styles.cardFooter}>
                <View>
                  <Text style={styles.priceLabel}>PRICE PER BOTTLE</Text>
                  <Text style={styles.totalPrice}>
                    £{item.unitPrice.toLocaleString()}
                  </Text>
                </View>

                <View style={styles.inspectBtn}>
                  <Text style={styles.inspectBtnText}>
                    {item.status === 'instock'
                      ? 'VIEW STORY & BUY →'
                      : 'PREVIEW ALLOCATION →'}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : activeTab === 'instock' ? (
          /* EMPTY STATE: IN STOCK */
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>NO IN-STOCK ALLOCATIONS</Text>
            <Text style={styles.emptySub}>
              Vault allocations are currently reserved. Check back soon or switch
              to <Text style={{ color: '#D4AF37' }}>UPCOMING</Text> to preview next month's releases.
            </Text>
          </View>
        ) : (
          /* EMPTY STATE: UPCOMING */
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>NO UPCOMING ALLOCATIONS</Text>
            <Text style={styles.emptySub}>
              All current vault releases are available right now under{' '}
              <Text style={{ color: '#D4AF37' }}>IN STOCK</Text>.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* DETAIL MODAL */}
      <WineDetailModal
        visible={!!selectedWine}
        wine={selectedWine}
        mode="vault"
        onClose={() => setSelectedWine(null)}
        onAction={() => setIsCheckoutVisible(true)}
      />

      {/* CHECKOUT MODAL */}
      <CheckoutModal
        visible={isCheckoutVisible}
        onClose={() => setIsCheckoutVisible(false)}
        onOrderPlaced={() => console.log('Purchase order placed!')}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070103' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 },
  subHeader: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 4,
  },
  mainTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1.5,
    textAlign: 'center',
    marginBottom: 20,
  },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: '#1E050C',
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: '#320B17',
    marginBottom: 20,
  },
  toggleBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  toggleBtnActive: { backgroundColor: '#2A0812' },
  toggleText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  toggleTextActive: { color: '#FFFFFF' },
  card: {
    backgroundColor: '#1E050C',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#320B17',
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  allocationTag: { color: '#D4AF37', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  availabilityTag: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },
  itemTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '900', marginBottom: 2 },
  itemSub: { color: 'rgba(255, 255, 255, 0.6)', fontSize: 11, marginBottom: 10 },
  itemDesc: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 11,
    fontStyle: 'italic',
    marginBottom: 14,
  },
  reviewRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  reviewBox: {
    flex: 1,
    backgroundColor: '#2A0812',
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3E0D1B',
  },
  reviewLabel: { color: '#D4AF37', fontSize: 8, fontWeight: '800', marginBottom: 2 },
  reviewValue: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#2A0812',
  },
  priceLabel: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 8, fontWeight: '800' },
  totalPrice: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
  inspectBtn: {
    backgroundColor: '#FFFFFF',
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inspectBtnText: { color: '#070103', fontSize: 9, fontWeight: '900', letterSpacing: 1 },

  /* EMPTY STATE STYLING */
  emptyCard: {
    backgroundColor: '#1E050C',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#320B17',
    alignItems: 'center',
    marginTop: 10,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 8,
  },
  emptySub: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 18,
  },
});