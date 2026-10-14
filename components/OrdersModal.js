import React, { useEffect, useState } from 'react';
import {
  Modal,
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { fetchCustomerOrders } from '../setup-airtable';

export default function OrdersModal({ visible, onClose, customerId }) {
  const [activeTab, setActiveTab] = useState('active'); // 'active' | 'history'
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (visible) {
      loadOrders();
    }
  }, [visible, customerId]);

  const loadOrders = async () => {
    setLoading(true);
    setErrorMessage(null);
    
    if (!customerId) {
      setOrders([]);
      setLoading(false);
      return;
    }

    try {
      const records = await fetchCustomerOrders(customerId);
      
      // Suppress the red toast — just show empty state instead
      if (!Array.isArray(records)) {
        setOrders([]);
        setLoading(false);
        return;
      }
      
      const formatted = records.map((r) => ({
        id: r.id,
        orderId: r.fields['Order ID'] || r.id,
        date: r.fields['Order Date'] || '',
        type: r.fields['Order Type'] || 'Vault Purchase',
        status: r.fields['Status'] || 'Processing',
        wines: r.fields['Wines ordered'] || 'Wine Allocation',
        quantity: r.fields['Quantity'] || 1,
        total: r.fields['Total Amount Paid'] || 0,
        tracking: r.fields['Tracking Number'] || null,
      }));
      setOrders(formatted);
    } catch (err) {
      console.error('Error loading orders:', err);
      setErrorMessage('Could not load orders. Please try again later.');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const activeOrders = orders.filter((o) => o.status === 'Processing' || o.status === 'In Transit');
  const pastOrders = orders.filter((o) => o.status !== 'Processing' && o.status !== 'In Transit');
  const displayedOrders = activeTab === 'active' ? activeOrders : pastOrders;

  const getEmptyMessage = () => {
    if (activeTab === 'active') {
      return 'You don\'t have any active orders.\nWhen you place an order, it will appear here.';
    }
    return 'You don\'t have any past orders yet.';
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />

        {/* TOP BAR */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={onClose} style={styles.backBtn} activeOpacity={0.7}>
            <Text style={styles.backBtnText}>← CLOSE</Text>
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>MY ORDERS</Text>
          <View style={{ width: 60 }} />
        </View>

        {/* TABS */}
        <View style={styles.tabContainer}>
          <View style={styles.toggleRow}>
            <TouchableOpacity
              style={[styles.toggleBtn, activeTab === 'active' && styles.toggleBtnActive]}
              onPress={() => setActiveTab('active')}
            >
              <Text style={[styles.toggleText, activeTab === 'active' && styles.toggleTextActive]}>
                ACTIVE ({activeOrders.length})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleBtn, activeTab === 'history' && styles.toggleBtnActive]}
              onPress={() => setActiveTab('history')}
            >
              <Text style={[styles.toggleText, activeTab === 'history' && styles.toggleTextActive]}>
                PAST ORDERS ({pastOrders.length})
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* CONTENT */}
        {loading ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#D4AF37" />
          </View>
        ) : errorMessage ? (
          <View style={styles.centerContainer}>
            <Text style={styles.errorText}>{errorMessage}</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={loadOrders}>
              <Text style={styles.retryBtnText}>TRY AGAIN</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {displayedOrders.length === 0 ? (
              <View style={styles.centerContainer}>
                <Text style={styles.emptyText}>{getEmptyMessage()}</Text>
              </View>
            ) : (
              displayedOrders.map((order) => (
                <View key={order.id} style={styles.orderCard}>
                  <View style={styles.cardHeader}>
                    <View>
                      <Text style={styles.orderId}>REF: #{order.orderId}</Text>
                      <Text style={styles.orderDate}>{order.date} · {order.type}</Text>
                    </View>
                    <View style={styles.statusPill}>
                      <Text style={styles.statusText}>{order.status}</Text>
                    </View>
                  </View>

                  <View style={styles.itemRow}>
                    <Text style={styles.itemName}>{order.wines}</Text>
                    <Text style={styles.itemQty}>Qty: {order.quantity}</Text>
                  </View>

                  <View style={styles.cardFooter}>
                    <Text style={styles.footerLabel}>TOTAL PAID</Text>
                    <Text style={styles.footerPrice}>£{order.total.toLocaleString()}</Text>
                  </View>
                </View>
              ))
            )}
          </ScrollView>
        )}
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070103' },
  topBar: { height: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#1E050C' },
  backBtn: { paddingVertical: 6, paddingHorizontal: 10, backgroundColor: '#1E050C', borderRadius: 6 },
  backBtnText: { color: '#D4AF37', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  topBarTitle: { color: '#FFFFFF', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  tabContainer: { paddingHorizontal: 20, paddingTop: 16 },
  toggleRow: { flexDirection: 'row', backgroundColor: '#1E050C', borderRadius: 12, padding: 4, borderWidth: 1, borderColor: '#320B17' },
  toggleBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  toggleBtnActive: { backgroundColor: '#2A0812' },
  toggleText: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  toggleTextActive: { color: '#FFFFFF' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  centerContainer: { alignItems: 'center', marginTop: 80, paddingHorizontal: 30 },
  emptyText: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 13, textAlign: 'center', lineHeight: 20 },
  errorText: { color: '#FF6B6B', fontSize: 13, marginBottom: 16, textAlign: 'center' },
  retryBtn: { backgroundColor: '#D4AF37', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 8 },
  retryBtnText: { color: '#070103', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  orderCard: { backgroundColor: '#1E050C', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#320B17', marginBottom: 16 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#2A0812' },
  orderId: { color: '#FFFFFF', fontSize: 14, fontWeight: '900' },
  orderDate: { color: '#D4AF37', fontSize: 9, fontWeight: '800', marginTop: 2 },
  statusPill: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, backgroundColor: '#2A0812' },
  statusText: { color: '#FFFFFF', fontSize: 8, fontWeight: '900', letterSpacing: 0.5 },
  itemRow: { marginBottom: 12 },
  itemName: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  itemQty: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 10, marginTop: 2 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTopWidth: 1, borderTopColor: '#2A0812' },
  footerLabel: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 8, fontWeight: '800' },
  footerPrice: { color: '#FFFFFF', fontSize: 15, fontWeight: '900' },
});