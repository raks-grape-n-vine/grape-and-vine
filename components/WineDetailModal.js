import React, { useState } from 'react';
import {
  Modal,
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';

export default function WineDetailModal({ visible, wine, mode, onClose, onAction }) {
  if (!wine) return null;

  const [quantity, setQuantity] = useState(1);

  const isVaultMode = mode === 'vault'; // 'vault' for purchasing, 'cellar' for physical dispatch

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen">
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        
        {/* TOP NAV BAR */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={onClose} style={styles.backBtn} activeOpacity={0.7}>
            <Text style={styles.backBtnText}>← BACK</Text>
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>
            {isVaultMode ? 'ALLOCATION DETAIL' : 'CELLAR HOLDING'}
          </Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* HERO IMAGE CONTAINER */}
          <View style={styles.heroContainer}>
            <Image 
              source={{ uri: wine.heroImage || 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop' }} 
              style={styles.heroImage} 
            />
            <View style={styles.vintageBadge}>
              <Text style={styles.vintageText}>{wine.allocationTag || wine.vintage}</Text>
            </View>
          </View>

          {/* WINE TITLE & REGION */}
          <Text style={styles.wineTitle}>{wine.title}</Text>
          <Text style={styles.wineSub}>{wine.region}</Text>

          {/* REVIEWS ROW */}
          <View style={styles.reviewRow}>
            {wine.criticScore && (
              <View style={styles.reviewBox}>
                <Text style={styles.reviewScore}>{wine.criticScore}</Text>
                <Text style={styles.reviewLabel}>{wine.criticSource || 'CRITIC SCORE'}</Text>
              </View>
            )}
            {wine.vivinoScore && (
              <View style={styles.reviewBox}>
                <Text style={styles.reviewScore}>{wine.vivinoScore} ★</Text>
                <Text style={styles.reviewLabel}>VIVINO COMMUNITY</Text>
              </View>
            )}
          </View>

          {/* SPECIFICATIONS ROW */}
          <Text style={styles.sectionHeader}>SPECIFICATIONS</Text>
          <View style={styles.specRow}>
            <View style={styles.specBox}>
              <Text style={styles.specVal}>{wine.abv || '13.5%'}</Text>
              <Text style={styles.specLabel}>ABV</Text>
            </View>
            <View style={styles.specBox}>
              <Text style={styles.specVal}>{wine.body || 'FULL'}</Text>
              <Text style={styles.specLabel}>BODY</Text>
            </View>
            <View style={styles.specBox}>
              <Text style={styles.specVal}>{wine.drinkingWindow || '2026–2045'}</Text>
              <Text style={styles.specLabel}>DRINKING WINDOW</Text>
            </View>
          </View>

          {/* OUR PERSPECTIVE */}
          <Text style={styles.sectionHeader}>OUR PERSPECTIVE</Text>

          <View style={styles.perspectiveCard}>
            <Text style={styles.quoteText}>"{wine.perspectiveQuote || 'An absolute masterpiece of power and elegance.'}"</Text>
            <Text style={styles.perspectiveBody}>
              {wine.perspectiveBody || 'Selected exclusively for Grape \'N\' Vine members. This allocation offers exceptional aging potential, impeccably balanced tannins, and world-class provenance straight from bonded storage.'}
            </Text>
          </View>

          {/* TASTING NOTES */}
          <Text style={styles.sectionHeader}>TASTING NOTES</Text>

          <View style={styles.tastingCard}>
            <Text style={styles.tasteLabel}>AROMA:</Text>
            <Text style={styles.tasteText}>{wine.aroma || 'Crème de cassis, violet florals, and subtle cedarwood.'}</Text>
            
            <Text style={styles.tasteLabel}>PALATE:</Text>
            <Text style={styles.tasteText}>{wine.palate || 'Velvety, multi-layered blackcurrant, dark chocolate, and graphite.'}</Text>
            
            <Text style={styles.tasteLabel}>FINISH:</Text>
            <Text style={styles.tasteText}>{wine.finish || 'Exceptionally long, seamless tannins with lingering sweet spices.'}</Text>
          </View>

          {/* VINEYARD STORY */}
          <Text style={styles.sectionHeader}>THE VINEYARD STORY</Text>

          <Text style={styles.storyText}>
            {wine.story || 'Dating back through generations of elite winemaking, this estate holds a revered position among wine connoisseurs globally. Microclimates and deep-rooted gravelly soils impart an unmistakable floral complexity and regal structure.'}
          </Text>

        </ScrollView>

        {/* BOTTOM FIXED BAR */}
        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.bottomLabel}>{isVaultMode ? 'MEMBER PRICE' : 'HOLDINGS'}</Text>
            <Text style={styles.bottomPrice}>
              {isVaultMode ? `£${wine.unitPrice || wine.price}` : `${wine.vaultCount || '2 Bottles'} in Vault`}
            </Text>
          </View>

          <View style={styles.actionGroup}>
            <View style={styles.qtyBox}>
              <TouchableOpacity 
                style={styles.qtyBtn} 
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Text style={styles.qtyBtnText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNum}>{quantity}</Text>
              <TouchableOpacity 
                style={styles.qtyBtn} 
                onPress={() => setQuantity(quantity + 1)}
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.actionBtn} 
              activeOpacity={0.85}
              onPress={() => {
                onClose();
                if (onAction) onAction(wine, quantity);
              }}
            >
              <Text style={styles.actionBtnText}>
                {isVaultMode ? 'BUY NOW' : 'REQUEST'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070103' },
  topBar: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1E050C',
  },
  backBtn: { paddingVertical: 6, paddingHorizontal: 10, backgroundColor: '#1E050C', borderRadius: 6 },
  backBtnText: { color: '#D4AF37', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  topBarTitle: { color: '#FFFFFF', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 110 },
  heroContainer: { position: 'relative', height: 200, borderRadius: 16, overflow: 'hidden', marginBottom: 16 },
  heroImage: { width: '100%', height: '100%' },
  vintageBadge: { position: 'absolute', top: 12, left: 12, backgroundColor: '#1E050C', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, borderWidth: 1, borderColor: '#D4AF37' },
  vintageText: { color: '#D4AF37', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  wineTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '900', marginBottom: 4 },
  wineSub: { color: 'rgba(255, 255, 255, 0.6)', fontSize: 12, marginBottom: 16 },
  reviewRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  reviewBox: { flex: 1, backgroundColor: '#1E050C', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#320B17' },
  reviewScore: { color: '#FFFFFF', fontSize: 16, fontWeight: '900', marginBottom: 2 },
  reviewLabel: { color: '#D4AF37', fontSize: 8, fontWeight: '800', letterSpacing: 0.5 },
  sectionHeader: { color: '#D4AF37', fontSize: 9, fontWeight: '800', letterSpacing: 1.5, marginTop: 12, marginBottom: 10 },
  specRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  specBox: { flex: 1, backgroundColor: '#1E050C', padding: 10, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#320B17' },
  specVal: { color: '#FFFFFF', fontSize: 12, fontWeight: '900', marginBottom: 2 },
  specLabel: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 8, fontWeight: '800' },
  perspectiveCard: { backgroundColor: '#1E050C', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#320B17', marginBottom: 16 },
  quoteText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800', fontStyle: 'italic', marginBottom: 8 },
  perspectiveBody: { color: 'rgba(255, 255, 255, 0.7)', fontSize: 11, lineHeight: 16 },
  tastingCard: { backgroundColor: '#1E050C', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#320B17', marginBottom: 16 },
  tasteLabel: { color: '#D4AF37', fontSize: 9, fontWeight: '800', marginTop: 4 },
  tasteText: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 11, marginBottom: 8, lineHeight: 15 },
  storyText: { color: 'rgba(255, 255, 255, 0.7)', fontSize: 11, lineHeight: 17, marginBottom: 20 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, backgroundColor: '#070103', borderTopWidth: 1, borderTopColor: '#1E050C', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 },
  bottomLabel: { color: '#D4AF37', fontSize: 8, fontWeight: '800', letterSpacing: 1 },
  bottomPrice: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
  actionGroup: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E050C', borderRadius: 8, borderWidth: 1, borderColor: '#320B17', height: 38 },
  qtyBtn: { width: 30, height: 38, justifyContent: 'center', alignItems: 'center' },
  qtyBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  qtyNum: { color: '#FFFFFF', fontSize: 12, fontWeight: '800', paddingHorizontal: 4 },
  actionBtn: { backgroundColor: '#FFFFFF', height: 38, paddingHorizontal: 18, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  actionBtnText: { color: '#070103', fontSize: 10, fontWeight: '900', letterSpacing: 1 },
});