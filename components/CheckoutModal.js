// @ts-nocheck
import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import { createAirtableOrder } from '../setup-airtable';

export default function CheckoutModal(props) {
  const visible = props.visible || false;
  const onClose = props.onClose;
  const onOrderPlaced = props.onOrderPlaced;
  const totalAmount = props.totalAmount || '£0.00';
  const currentUser = props.currentUser || {};
  const cartItems = props.cartItems || [];
  const orderType = props.orderType || 'Vault Purchase';

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postcode, setPostcode] = useState('');
  const [instructions, setInstructions] = useState('');
  const [selectedShipping, setSelectedShipping] = useState('standard');
  const [isProcessing, setIsProcessing] = useState(false);

  const cityRef = useRef(null);
  const postcodeRef = useRef(null);
  const instructionsRef = useRef(null);

  // 1. Check dispatch flow & membership tier
  const isDispatch = orderType === 'Physical Dispatch Request';
  const isGrandReserve = currentUser.membershipTier === 'Grand Reserve';

  // 2. Dynamic 3-tier shipping options
  const shippingOptions = [
    {
      id: 'standard',
      name: 'Standard Climate',
      deliveryTime: '2-3 Working Days',
      price: isGrandReserve ? 0 : 4.95,
      label: isGrandReserve ? 'FREE (Grand Reserve)' : '£4.95',
    },
    {
      id: 'express',
      name: 'Express Temp-Controlled',
      deliveryTime: '1-2 Working Days',
      price: isGrandReserve ? 4.95 : 8.95,
      label: isGrandReserve ? '£4.95' : '£8.95',
    },
    {
      id: 'concierge',
      name: 'White Glove Concierge',
      deliveryTime: 'Scheduled Slot + Unpacking',
      price: 12.50,
      label: '£12.50',
    },
  ];

  let currentOption = shippingOptions[0];
  for (let i = 0; i < shippingOptions.length; i++) {
    if (shippingOptions[i].id === selectedShipping) {
      currentOption = shippingOptions[i];
      break;
    }
  }

  // 3. Compute payable total (Dispatch = shipping only, Purchase = wine + shipping)
  const computeFinalPayable = () => {
    if (isDispatch) {
      return currentOption.price;
    }
    const rawVal = String(totalAmount).replace(/[^0-9.-]+/g, '');
    const numericWineTotal = parseFloat(rawVal) || 0;
    return numericWineTotal + currentOption.price;
  };

  const finalPayable = computeFinalPayable();
  const formattedFinalPayable = '£' + finalPayable.toFixed(2);

  const handleConfirmOrder = async () => {
    if (!address.trim() || !city.trim() || !postcode.trim()) {
      Alert.alert('Missing Address', 'Please provide a full UK delivery address.');
      return;
    }

    setIsProcessing(true);

    try {
      const fullDeliveryAddress = address.trim() + ', ' + city.trim() + ', ' + postcode.trim().toUpperCase();
      let combinedInstructions = fullDeliveryAddress + ' | Service: ' + currentOption.name;
      if (instructions.trim()) {
        combinedInstructions += ' | Notes: ' + instructions.trim();
      }

      let wineNames = ['Fine Wine Allocation'];
      if (Array.isArray(cartItems) && cartItems.length > 0) {
        wineNames = cartItems.map(function(item) {
          const name = item.name || item.title || 'Wine';
          const qty = item.quantity || 1;
          return name + ' (x' + qty + ')';
        });
      }

      let totalQuantity = 1;
      if (Array.isArray(cartItems) && cartItems.length > 0) {
        totalQuantity = cartItems.reduce(function(sum, item) {
          return sum + (item.quantity || 1);
        }, 0);
      }

      const newOrder = await createAirtableOrder({
        customerId: currentUser.airtableRecordId || 'recDemoCustomer',
        orderType: orderType,
        wineNames: wineNames,
        totalQuantity: totalQuantity,
        totalAmount: finalPayable,
        deliveryInstructions: combinedInstructions,
        isUnderBond: !isDispatch,
      });

      setIsProcessing(false);

      const orderRefNumber = (newOrder && newOrder.fields && newOrder.fields['Order ID']) || (newOrder && newOrder.id) || 'CONFIRMED';

      Alert.alert(
        'Request Confirmed',
        'Your request #' + orderRefNumber + ' has been logged successfully.',
        [
          {
            text: 'OK',
            onPress: function() {
              if (onOrderPlaced) onOrderPlaced(newOrder);
              if (onClose) onClose();
            },
          },
        ]
      );
    } catch (error) {
      setIsProcessing(false);
      
      // ✅ Friendly error messages — never show "JSON parse" to users
      let friendlyMessage = 'We couldn’t submit your request. Please check your internet and try again.';
      const msg = (error && error.message) || '';
      
      if (msg.includes('JSON') || msg.includes('parse') || msg.includes('unexpected')) {
        friendlyMessage = 'There was a temporary connection issue. Please try again — your details are safe.';
      } else if (msg.includes('network') || msg.includes('fetch') || msg.includes('Failed')) {
        friendlyMessage = 'Connection problem — please check your internet and try again.';
      } else if (msg) {
        friendlyMessage = msg;
      }
      
      Alert.alert('Unable to Submit', friendlyMessage);
    }
  };

  let buttonText = 'AUTHORISE PAYMENT (' + formattedFinalPayable + ')';
  if (isDispatch) {
    if (finalPayable === 0) {
      buttonText = 'CONFIRM FREE DISPATCH';
    } else {
      buttonText = 'PAY SHIPPING & DISPATCH (' + formattedFinalPayable + ')';
    }
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flexOne}>
          <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
            
            <View style={styles.headerRow}>
              <Text style={styles.headerTitle}>{isDispatch ? 'CELLAR DISPATCH' : 'CHECKOUT'}</Text>
              <TouchableOpacity onPress={onClose}>
                <Text style={styles.closeText}>CLOSE</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>
                {isDispatch ? 'BOTTLES FOR DISPATCH' : 'TOTAL ALLOCATION'}
              </Text>

              {isDispatch ? (
                <View style={styles.itemList}>
                  {Array.isArray(cartItems) && cartItems.map(function(item, index) {
                    const itemName = item.name || item.title || 'Wine';
                    const itemQty = item.quantity || 1;
                    return (
                      <Text key={index} style={styles.itemRowText}>
                        {'• ' + itemName + ' (x' + itemQty + ') - '}
                        <Text style={styles.paidBadge}>PAID / IN STORAGE</Text>
                      </Text>
                    );
                  })}
                </View>
              ) : (
                <Text style={styles.summaryAmount}>{totalAmount}</Text>
              )}
            </View>

            <Text style={styles.inputLabel}>SELECT DELIVERY SPEED</Text>
            {shippingOptions.map(function(option) {
              const isSelected = selectedShipping === option.id;
              return (
                <TouchableOpacity
                  key={option.id}
                  style={[styles.shippingCard, isSelected ? styles.selectedShippingCard : null]}
                  activeOpacity={0.8}
                  onPress={function() { setSelectedShipping(option.id); }}
                >
                  <View style={styles.shippingInfo}>
                    <Text style={[styles.shippingName, isSelected ? styles.selectedText : null]}>
                      {option.name}
                    </Text>
                    <Text style={styles.shippingSub}>{option.deliveryTime}</Text>
                  </View>
                  <Text style={[styles.shippingPrice, isSelected ? styles.selectedText : null]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}

            <Text style={styles.inputLabel}>STREET ADDRESS *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 12 Mayfair Avenue"
              placeholderTextColor="#555"
              value={address}
              onChangeText={setAddress}
              textContentType="streetAddressLine1"
              autoComplete="address-line1"
              returnKeyType="next"
              onSubmitEditing={function() { if (cityRef.current) cityRef.current.focus(); }}
              blurOnSubmit={false}
            />

            <View style={styles.rowInputs}>
              <View style={styles.flexHalfRight}>
                <Text style={styles.inputLabel}>CITY *</Text>
                <TextInput
                  ref={cityRef}
                  style={styles.input}
                  placeholder="London"
                  placeholderTextColor="#555"
                  value={city}
                  onChangeText={setCity}
                  textContentType="addressCity"
                  autoComplete="address-level2"
                  returnKeyType="next"
                  onSubmitEditing={function() { if (postcodeRef.current) postcodeRef.current.focus(); }}
                  blurOnSubmit={false}
                />
              </View>
              <View style={styles.flexHalfLeft}>
                <Text style={styles.inputLabel}>POSTCODE *</Text>
                <TextInput
                  ref={postcodeRef}
                  style={styles.input}
                  placeholder="W1K 4BN"
                  placeholderTextColor="#555"
                  autoCapitalize="characters"
                  value={postcode}
                  onChangeText={setPostcode}
                  textContentType="postalCode"
                  autoComplete="postal-code"
                  returnKeyType="next"
                  onSubmitEditing={function() { if (instructionsRef.current) instructionsRef.current.focus(); }}
                  blurOnSubmit={false}
                />
              </View>
            </View>

            <Text style={styles.inputLabel}>DELIVERY INSTRUCTIONS (OPTIONAL)</Text>
            <TextInput
              ref={instructionsRef}
              style={[styles.input, styles.multilineInput]}
              placeholder="e.g. Leave with gate keeper if unavailable."
              placeholderTextColor="#555"
              multiline
              numberOfLines={3}
              value={instructions}
              onChangeText={setInstructions}
              returnKeyType="done"
              blurOnSubmit={true}
            />

            <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmOrder} disabled={isProcessing}>
              {isProcessing ? (
                <ActivityIndicator color="#070103" />
              ) : (
                <Text style={styles.confirmButtonText}>{buttonText}</Text>
              )}
            </TouchableOpacity>

          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070103' },
  flexOne: { flex: 1 },
  flexHalfRight: { flex: 1, marginRight: 8 },
  flexHalfLeft: { flex: 1, marginLeft: 8 },
  scrollContent: { padding: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '900', letterSpacing: 1.5 },
  closeText: { color: '#D4AF37', fontSize: 12, fontWeight: '800' },
  summaryCard: { backgroundColor: '#1E050C', borderRadius: 12, padding: 16, borderLeftWidth: 4, borderLeftColor: '#D4AF37', marginBottom: 20 },
  summaryLabel: { color: 'rgba(255, 255, 255, 0.6)', fontSize: 10, fontWeight: '800', letterSpacing: 1, marginBottom: 6 },
  summaryAmount: { color: '#FFFFFF', fontSize: 22, fontWeight: '900' },
  itemList: { marginTop: 4 },
  itemRowText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700', marginVertical: 2 },
  paidBadge: { color: '#D4AF37', fontSize: 10, fontWeight: '800' },
  shippingCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1E050C', borderRadius: 12, borderWidth: 1, borderColor: '#320B17', padding: 14, marginBottom: 8 },
  selectedShippingCard: { borderColor: '#D4AF37', backgroundColor: '#2A0812' },
  shippingInfo: { flex: 1 },
  shippingName: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 13, fontWeight: '800' },
  shippingSub: { color: 'rgba(255, 255, 255, 0.4)', fontSize: 10, marginTop: 2 },
  shippingPrice: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 13, fontWeight: '900' },
  selectedText: { color: '#D4AF37' },
  inputLabel: { color: '#D4AF37', fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 8, marginTop: 14 },
  input: { backgroundColor: '#1E050C', borderRadius: 12, borderWidth: 1, borderColor: '#320B17', height: 50, paddingHorizontal: 16, color: '#FFFFFF', fontSize: 14 },
  multilineInput: { height: 80, paddingTop: 12, textAlignVertical: 'top' },
  rowInputs: { flexDirection: 'row' },
  confirmButton: { backgroundColor: '#D4AF37', height: 52, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 28 },
  confirmButtonText: { color: '#070103', fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
});