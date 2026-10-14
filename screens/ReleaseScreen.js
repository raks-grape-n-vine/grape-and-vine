import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';

export default function ReleaseScreen() {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.subHeader}>GRAPE 'N' VINE EXCLUSIVE</Text>
        <Text style={styles.mainTitle}>FEATURED RELEASE</Text>

        {/* FEATURED CARD */}
        <View style={styles.releaseCard}>
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80' }}
            style={styles.cardHero}
            imageStyle={{ borderRadius: 16 }}
          >
            <View style={styles.allocationBadge}>
              <Text style={styles.allocationText}>2018 ALLOCATION</Text>
            </View>

            <TouchableOpacity 
              style={styles.videoBtn}
              onPress={() => Alert.alert('Vineyard Story', 'Playing estate documentary...')}
            >
              <Text style={styles.videoBtnText}>▶ WATCH VINEYARD STORY</Text>
            </TouchableOpacity>
          </ImageBackground>

          <View style={styles.cardDetails}>
            <Text style={styles.wineTitle}>Château Margaux</Text>
            <Text style={styles.wineSub}>Premier Grand Cru Classé · Bordeaux, France</Text>

            {/* REVIEWS */}
            <Text style={styles.sectionTitle}>CRITIC & COMMUNITY REVIEWS</Text>
            <View style={styles.gridRow}>
              <View style={styles.statBox}>
                <Text style={styles.statVal}>99 PTS</Text>
                <Text style={styles.statLabel}>ROBERT PARKER</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statVal}>98 PTS</Text>
                <Text style={styles.statLabel}>JAMES SUCKLING</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statVal}>4.8 ★</Text>
                <Text style={styles.statLabel}>VIVINO (1.2K+)</Text>
              </View>
            </View>

            {/* SPECIFICATIONS */}
            <Text style={styles.sectionTitle}>SPECIFICATIONS</Text>
            <View style={styles.gridRow}>
              <View style={styles.statBox}>
                <Text style={styles.statVal}>13.5%</Text>
                <Text style={styles.statLabel}>ABV</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statVal}>FULL</Text>
                <Text style={styles.statLabel}>BODY</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statVal}>2025–2045</Text>
                <Text style={styles.statLabel}>DRINKING WINDOW</Text>
              </View>
            </View>

            {/* SOMMELIER PERSPECTIVE */}
            <Text style={styles.sectionTitle}>OUR PERSPECTIVE</Text>
            <Text style={styles.headlineText}>"An absolute masterpiece of power and elegance."</Text>
            <Text style={styles.bodyParagraph}>
              The 2018 Château Margaux stands out as one of the finest vintages of the decade. From the Grape 'N' Vine cellars, we view this allocation as an essential cornerstone for any collector seeking extraordinary longevity and regal silkiness.
            </Text>

            {/* TASTING NOTES */}
            <Text style={styles.sectionTitle}>TASTING NOTES</Text>
            <View style={styles.tastingContainer}>
              <View style={styles.tastingRow}>
                <Text style={styles.tastingLabel}>AROMA:</Text>
                <Text style={styles.tastingDesc}>Vibrant crème de cassis, violet florals, and subtle cedarwood.</Text>
              </View>
              <View style={styles.tastingRow}>
                <Text style={styles.tastingLabel}>PALATE:</Text>
                <Text style={styles.tastingDesc}>Velvety, multi-layered blackcurrant, dark chocolate, and graphite.</Text>
              </View>
              <View style={styles.tastingRow}>
                <Text style={styles.tastingLabel}>FINISH:</Text>
                <Text style={styles.tastingDesc}>Exceptionally long, seamless tannins with lingering sweet spices.</Text>
              </View>
            </View>

            {/* THE VINEYARD STORY */}
            <Text style={styles.sectionTitle}>THE VINEYARD STORY</Text>
            <Text style={styles.bodyParagraph}>
              Dating back to the 16th century, Château Margaux holds a revered position among Bordeaux’s elite First Growths. Situated on unique gravelly knolls overlooking the Gironde estuary, its microclimate and deep-rooted vines impart an unmistakable floral complexity and refined structure that defined generations of luxury winemaking.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* BOTTOM BUY BAR */}
      <View style={styles.buyBar}>
        <View>
          <Text style={styles.priceLabel}>MEMBER PRICE</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceVal}>£680</Text>
            <Text style={styles.priceUnit}> / bottle</Text>
          </View>
        </View>

        <View style={styles.qtyContainer}>
          <TouchableOpacity style={styles.qtyBtn} onPress={handleDecrement}>
            <Text style={styles.qtyBtnText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qtyText}>{quantity}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={handleIncrement}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.buyBtn} 
          activeOpacity={0.85}
          onPress={() => Alert.alert('Order Confirmed', `Added ${quantity} bottle(s) to your account.`)}
        >
          <Text style={styles.buyBtnText}>BUY NOW</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070103',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 110,
  },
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
  releaseCard: {
    backgroundColor: '#1E050C',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#320B17',
    overflow: 'hidden',
  },
  cardHero: {
    height: 240,
    width: '100%',
    justifyContent: 'space-between',
    padding: 16,
  },
  allocationBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(7, 1, 3, 0.75)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  allocationText: {
    color: '#D4AF37',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  videoBtn: {
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(7, 1, 3, 0.85)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  videoBtnText: {
    color: '#D4AF37',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cardDetails: {
    padding: 20,
  },
  wineTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 2,
  },
  wineSub: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#D4AF37',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 16,
    marginBottom: 10,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A0812',
    marginHorizontal: 3,
  },
  statVal: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 2,
  },
  statLabel: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 7,
    fontWeight: '800',
    textAlign: 'center',
  },
  headlineText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    fontStyle: 'italic',
    marginBottom: 8,
    lineHeight: 22,
  },
  bodyParagraph: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 8,
  },
  tastingContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#2A0812',
    marginBottom: 8,
  },
  tastingRow: {
    marginBottom: 8,
  },
  tastingLabel: {
    color: '#D4AF37',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 2,
  },
  tastingDesc: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 11,
    lineHeight: 16,
  },
  buyBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#070103',
    borderTopWidth: 1,
    borderTopColor: '#1A040A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  priceLabel: {
    color: '#D4AF37',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  priceVal: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },
  priceUnit: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 10,
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E050C',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#320B17',
    paddingHorizontal: 6,
    height: 40,
  },
  qtyBtn: {
    width: 28,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  qtyText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    paddingHorizontal: 8,
  },
  buyBtn: {
    backgroundColor: '#FFFFFF',
    height: 44,
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buyBtnText: {
    color: '#070103',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
});