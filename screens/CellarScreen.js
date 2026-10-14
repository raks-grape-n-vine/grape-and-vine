import React, { useState, useMemo } from 'react';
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

export default function CellarScreen({ navigation, currentUser }) {
  const [activeTab, setActiveTab] = useState('inCellar');
  const [isCheckoutVisible, setIsCheckoutVisible] = useState(false);
  const [selectedWine, setSelectedWine] = useState(null);

  // ✅ NEW: Track quantities per wine
  const [quantities, setQuantities] = useState({});

  // Update quantity
  const setQuantity = (wineId, change, maxQty) => {
    setQuantities(prev => {
      const current = prev[wineId] || 0;
      const newValue = Math.max(0, Math.min(maxQty, current + change));
      return { ...prev, [wineId]: newValue };
    });
  };

  // Calculate total selected bottles
  const totalSelected = useMemo(() => {
    return Object.values(quantities).reduce((sum, qty) => sum + qty, 0);
  }, [quantities]);

  const [checkoutPayload, setCheckoutPayload] = useState({
    cartItems: [],
    totalAmount: '£0.00',
    orderType: 'Physical Dispatch Request',
  });

  const cellarItems = [
    {
      id: 'margaux-2015',
      vintage: '2015 VINTAGE',
      binTag: 'BIN-4082-A',
      title: 'Château Margaux Premier Grand Cru',
      region: 'Margaux, Bordeaux · France',
      vaultCount: '2 Bottles',
      vaultQty: 2,
      unitPrice: 650,
      criticScore: '99 PTS',
      criticSource: 'ROBERT PARKER',
      vivinoScore: '4.8',
      abv: '13.5%',
      body: 'FULL',
      drinkingWindow: '2025 – 2050',
    },
    {
      id: 'domp-2004',
      vintage: '2004 VINTAGE',
      binTag: 'BIN-1094-C',
      title: 'Dom Pérignon P2 Rosé',
      region: 'Épernay, Champagne · France',
      vaultCount: '1 Bottle',
      vaultQty: 1,
      unitPrice: 420,
      criticScore: '98 PTS',
      criticSource: 'SUCKLING',
      vivinoScore: '4.7',
      abv: '12.5%',
      body: 'MEDIUM',
      drinkingWindow: '2024 – 2040',
    },
  ];

  const deliveredItems = [];
  const currentItems = activeTab === 'inCellar' ? cellarItems : deliveredItems;

  // Open checkout with selected wines
  const handleInitiateCheckout = (wine, quantity = 1, orderType = 'Physical Dispatch Request') => {
    const itemPrice = wine.unitPrice || wine.price || 0;
    const calculatedTotal = itemPrice * quantity;

    setCheckoutPayload({
      cartItems: [
        {
          id: wine.id,
          name: wine.title,
          quantity: quantity,
          price: itemPrice,
        },
      ],
      totalAmount: `£${calculatedTotal.toLocaleString('en-GB', { minimumFractionDigits: 2 })}`,
      orderType: orderType,
    });

    setIsCheckoutVisible(true);
  };

  // Dispatch selected wines from cellar
  const handleRequestDelivery = () => {
    const items = cellarItems
      .filter(item => quantities[item.id] > 0)
      .map((item) => ({
        id: item.id,
        name: item.title,
        quantity: quantities[item.id],
        price: item.unitPrice || 0,
      }));

    if (items.length === 0) return;

    setCheckoutPayload({
      cartItems: items,
      totalAmount: '£0.00 (Bonded Delivery)',
      orderType: 'Physical Dispatch Request',
    });

    setIsCheckoutVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.subHeader}>GRAPE 'N' VINE PORTFOLIO</Text>
        <Text style={styles.mainTitle}>MY CELLAR</Text>

        {/* VAULT STATS */}
        <View style={styles.statsCard}>
          <Text style={styles.statsHeader}>BONDED VAULT STORAGE</Text>
          <View style={styles.statsRow}>
            <View style={styles.statCol}>
              <Text style={styles.statVal}>3</Text>
              <Text style={styles.statLabel}>TOTAL BOTTLES</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCol}>
              <Text style={styles.statVal}>£4,320</Text>
              <Text style={styles.statLabel}>EST. VALUE</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCol}>
              <Text style={styles.statVal}>12.2°C</Text>
              <Text style={styles.statLabel}>CLIMATE OK</Text>
            </View>
          </View>
        </View>

        {/* TOP TABS */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'inCellar' && styles.activeTab]}
            activeOpacity={0.8}
            onPress={() => setActiveTab('inCellar')}
          >
            <Text style={[styles.tabText, activeTab === 'inCellar' && styles.activeTabText]}>
              IN CELLAR ({cellarItems.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'delivered' && styles.activeTab]}
            activeOpacity={0.8}
            onPress={() => setActiveTab('delivered')}
          >
            <Text style={[styles.tabText, activeTab === 'delivered' && styles.activeTabText]}>
              DELIVERED ({deliveredItems.length})
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>
          {activeTab === 'inCellar' ? 'CURRENT HOLDINGS' : 'DELIVERY HISTORY'}
        </Text>
        <Text style={styles.sectionSub}>
          {activeTab === 'inCellar'
            ? 'Select quantities below to schedule physical dispatch from storage'
            : 'Past orders dispatched directly to your residential address'}
        </Text>

        {/* WINE LIST WITH QUANTITY SELECTORS */}
        {currentItems.length > 0 ? (
          currentItems.map((item) => (
            <View key={item.id} style={styles.holdingCard}>
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={() => setSelectedWine(item)}
              >
                <View style={styles.cardTopRow}>
                  <Text style={styles.vintageTag}>{item.vintage}</Text>
                  <Text style={styles.binTag}>{item.binTag}</Text>
                </View>

                <Text style={styles.holdingTitle}>{item.title}</Text>
                <Text style={styles.holdingSub}>{item.region}</Text>
              </TouchableOpacity>

              {activeTab === 'inCellar' ? (
                <View style={styles.quantityRow}>
                  <Text style={styles.vaultCount}>In Cellar: {item.vaultCount}</Text>
                  <View style={styles.quantityControl}>
                    <Text style={styles.dispatchLabel}>DELIVER FROM CELLAR:</Text>
                    
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => setQuantity(item.id, -1, item.vaultQty)}
                    >
                      <Text style={styles.qtyBtnText}>−</Text>
                    </TouchableOpacity>
                    
                    <Text style={styles.qtyNumber}>{quantities[item.id] || 0}</Text>
                    
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => setQuantity(item.id, +1, item.vaultQty)}
                    >
                      <Text style={styles.qtyBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                <View style={styles.holdingFooter}>
                  <Text style={styles.vaultCount}>Status: Delivered</Text>
                  <TouchableOpacity
                    onPress={() => handleInitiateCheckout(item, 1, 'Buy Again')}
                  >
                    <Text style={styles.tapPrompt}>BUY AGAIN →</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))
        ) : activeTab === 'inCellar' ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>YOUR CELLAR IS EMPTY</Text>
            <Text style={styles.emptySub}>
              All your dispatched bottles have been shipped and can be viewed under your{' '}
              <Text style={{ color: '#D4AF37' }}>DELIVERED</Text> tab.
            </Text>
            <TouchableOpacity
              style={styles.exploreBtn}
              activeOpacity={0.85}
              onPress={() => navigation?.navigate('Shop')}
            >
              <Text style={styles.exploreBtnText}>EXPLORE RELEASES</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>NO DELIVERIES YET</Text>
            <Text style={styles.emptySub}>
              Once you request physical dispatch for your cellar holdings, your delivery record will appear here.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* BOTTOM DISPATCH BAR */}
      {activeTab === 'inCellar' && cellarItems.length > 0 && (
        <View style={styles.dispatchBar}>
          <View>
            <Text style={styles.dispatchHeader}>PHYSICAL DISPATCH</Text>
            <Text style={styles.dispatchSub}>
              {totalSelected > 0
                ? `${totalSelected} bottle${totalSelected > 1 ? 's' : ''} selected`
                : 'Select bottles to arrange delivery'}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.requestBtn, totalSelected > 0 ? styles.requestBtnActive : styles.requestBtnDisabled]}
            activeOpacity={totalSelected > 0 ? 0.85 : 1}
            onPress={handleRequestDelivery}
            disabled={totalSelected === 0}
          >
            <Text style={[styles.requestBtnText, totalSelected > 0 && styles.requestBtnTextActive]}>
              REQUEST DELIVERY
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* DETAIL MODAL */}
      <WineDetailModal
        visible={!!selectedWine}
        wine={selectedWine}
        mode={activeTab === 'inCellar' ? 'cellar' : 'delivered'}
        onClose={() => setSelectedWine(null)}
        onAction={(wine, quantity) => {
          handleInitiateCheckout(
            wine,
            quantity,
            activeTab === 'delivered' ? 'Buy Again' : 'Physical Dispatch Request'
          );
        }}
      />

      {/* CHECKOUT MODAL */}
      <CheckoutModal
        visible={isCheckoutVisible}
        currentUser={currentUser}
        cartItems={checkoutPayload.cartItems}
        totalAmount={checkoutPayload.totalAmount}
        orderType={checkoutPayload.orderType}
        onClose={() => setIsCheckoutVisible(false)}
        onOrderPlaced={() => {
          // ✅ Clear selections after successful order
          setQuantities({});
          console.log('Dispatch request placed!');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070103' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 110 },
  subHeader: { color: '#D4AF37', fontSize: 10, fontWeight: '800', letterSpacing: 2, textAlign: 'center', marginBottom: 4 },
  mainTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '900', letterSpacing: 1.5, textAlign: 'center', marginBottom: 20 },
  statsCard: { backgroundColor: '#1E050C', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#320B17', marginBottom: 20 },
  statsHeader: { color: '#D4AF37', fontSize: 9, fontWeight: '800', letterSpacing: 1, textAlign: 'center', marginBottom: 12 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  statCol: { alignItems: 'center' },
  statVal: { color: '#FFFFFF', fontSize: 18, fontWeight: '900', marginBottom: 2 },
  statLabel: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 8, fontWeight: '800' },
  statDivider: { width: 1, height: 24, backgroundColor: '#320B17' },
  tabContainer: { flexDirection: 'row', backgroundColor: '#1E050C', borderRadius: 12, padding: 3, borderWidth: 1, borderColor: '#320B17', marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 9 },
  activeTab: { backgroundColor: '#320B17' },
  tabText: { color: 'rgba(255, 255, 255, 0.4)', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  activeTabText: { color: '#D4AF37' },
  sectionTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '900', letterSpacing: 1, marginBottom: 4 },
  sectionSub: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 11, marginBottom: 16 },
  holdingCard: { backgroundColor: '#1E050C', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#320B17', marginBottom: 12 },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  vintageTag: { color: '#D4AF37', fontSize: 10, fontWeight: '800' },
  binTag: { color: 'rgba(255, 255, 255, 0.4)', fontSize: 9, fontWeight: '800' },
  holdingTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', marginBottom: 2 },
  holdingSub: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 11, marginBottom: 12 },
  quantityRow: { borderTopWidth: 1, borderTopColor: '#2A0812', paddingTop: 12, marginTop: 4 },
  vaultCount: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 11, fontWeight: '700', marginBottom: 8 },
  quantityControl: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
  dispatchLabel: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 10, fontWeight: '700', marginRight: 'auto' },
  qtyBtn: { width: 36, height: 36, backgroundColor: '#2A0812', borderRadius: 8, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#3E0D1B' },
  qtyBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  qtyNumber: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', minWidth: 36, textAlign: 'center' },
  holdingFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTopWidth: 1, borderTopColor: '#2A0812' },
  tapPrompt: { color: '#D4AF37', fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  emptyCard: { backgroundColor: '#1E050C', borderRadius: 16, padding: 24, borderWidth: 1, borderColor: '#320B17', alignItems: 'center', marginTop: 10 },
  emptyTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '900', letterSpacing: 1, marginBottom: 8 },
  emptySub: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 12, textAlign: 'center', lineHeight: 18, marginBottom: 16 },
  exploreBtn: { backgroundColor: '#2A0812', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10, borderWidth: 1, borderColor: '#3E0D1B' },
  exploreBtnText: { color: '#D4AF37', fontSize: 10, fontWeight: '900', letterSpacing: 1.5 },
  dispatchBar: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, backgroundColor: '#070103', borderTopWidth: 1, borderTopColor: '#1A040A', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 },
  dispatchHeader: { color: '#D4AF37', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  dispatchSub: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 10 },
  requestBtn: { height: 44, paddingHorizontal: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center', borderWidth: 1 },
  requestBtnDisabled: { backgroundColor: '#12060A', borderColor: '#2A1018' },
  requestBtnActive: { backgroundColor: '#D4AF37', borderColor: '#D4AF37' },
  requestBtnText: { fontSize: 10, fontWeight: '900', letterSpacing: 1.5, opacity: 0.4 },
  requestBtnTextActive: { color: '#070103', opacity: 1 },
});