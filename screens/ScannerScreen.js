import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { Camera, CameraView } from 'expo-camera';

export default function ScannerScreen() {
  const [activeTab, setActiveTab] = useState('scanner');
  const [hasPermission, setHasPermission] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState(null);

  // Request camera permissions on load
  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarcodeScanned = ({ type, data }) => {
    if (isScanning) return;
    setIsScanning(true);
    setScannedResult(data);
    
    // Simulate processing scan
    setTimeout(() => {
      setIsScanning(false);
      alert(`Label Scanned! Result: ${data}`);
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.scrollContent}>
        <Text style={styles.subHeader}>LABEL RECOGNITION</Text>
        <Text style={styles.mainTitle}>WINE SCANNER</Text>

        {/* Tab Toggle */}
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, activeTab === 'scanner' && styles.toggleBtnActive]}
            onPress={() => setActiveTab('scanner')}
          >
            <Text style={[styles.toggleText, activeTab === 'scanner' && styles.toggleTextActive]}>
              SCANNER
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, activeTab === 'scans' && styles.toggleBtnActive]}
            onPress={() => setActiveTab('scans')}
          >
            <Text style={[styles.toggleText, activeTab === 'scans' && styles.toggleTextActive]}>
              MY SCANS (1)
            </Text>
          </TouchableOpacity>
        </View>

        {/* Camera Viewfinder Container */}
        <View style={styles.viewfinderCard}>
          <Text style={styles.instructionsTitle}>HOW IT WORKS</Text>
          <Text style={styles.instructionsDesc}>
            Scan any wine label to discover critic scores, Vivino community reviews, tasting notes, and live vault stock.
          </Text>

          <View style={styles.cameraFrame}>
            {hasPermission === null ? (
              <ActivityIndicator color="#D4AF37" />
            ) : hasPermission === false ? (
              <Text style={styles.errorText}>NO CAMERA ACCESS GRANTED</Text>
            ) : (
              <CameraView
                style={StyleSheet.absoluteFillObject}
                facing="back"
                onBarcodeScanned={isScanning ? undefined : handleBarcodeScanned}
                barcodeScannerSettings={{
                  barcodeTypes: ['qr', 'ean13', 'upc_a'],
                }}
              >
                <View style={styles.overlayGuide}>
                  <View style={styles.cornerTL} />
                  <View style={styles.cornerTR} />
                  <View style={styles.cornerBL} />
                  <View style={styles.cornerBR} />
                </View>
              </CameraView>
            )}
          </View>

          <Text style={styles.alignText}>
            {isScanning ? 'PROCESSING LABEL...' : 'ALIGN BOTTLE LABEL INSIDE SQUARE'}
          </Text>

          <TouchableOpacity 
            style={[styles.scanBtn, isScanning && styles.scanBtnDisabled]} 
            activeOpacity={0.85}
            onPress={() => setIsScanning(!isScanning)}
          >
            <Text style={styles.scanBtnText}>
              {isScanning ? 'SCANNING...' : 'SCAN BOTTLE'}
            </Text>
          </TouchableOpacity>
        </View>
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
    flex: 1,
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
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: '#1E050C',
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: '#320B17',
    marginBottom: 20,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  toggleBtnActive: {
    backgroundColor: '#2A0812',
  },
  toggleText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  viewfinderCard: {
    backgroundColor: '#1E050C',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#320B17',
    alignItems: 'center',
  },
  instructionsTitle: {
    color: '#D4AF37',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  instructionsDesc: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 20,
  },
  cameraFrame: {
    width: '100%',
    height: 220,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#3E0D1B',
  },
  overlayGuide: {
    flex: 1,
    margin: 20,
    position: 'relative',
  },
  cornerTL: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 20,
    height: 20,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: '#D4AF37',
  },
  cornerTR: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 20,
    height: 20,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: '#D4AF37',
  },
  cornerBL: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 20,
    height: 20,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: '#D4AF37',
  },
  cornerBR: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: '#D4AF37',
  },
  errorText: {
    color: '#FF4D4D',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  alignText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 16,
  },
  scanBtn: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanBtnDisabled: {
    opacity: 0.5,
  },
  scanBtnText: {
    color: '#070103',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
});