import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  TouchableOpacity,
  Text,
  StatusBar,
  ActivityIndicator,
  Image,
  Alert,
} from 'react-native';
import { StripeProvider } from '@stripe/stripe-react-native';

// Components
import Header from './components/Header';
import BurgerMenu from './components/BurgerMenu';
import OrdersModal from './components/OrdersModal';
import LegalModal from './components/LegalModal';
import ConciergeModal from './components/ConciergeModal';
import ReferralModal from './components/ReferralModal';
import SubscriptionModal from './components/SubscriptionModal';

// Screens
import AgeGateScreen from './screens/AgeGateScreen';
import WelcomeScreen from './screens/WelcomeScreen.js';
import SignInScreen from './screens/SignInScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import ReleaseScreen from './screens/ReleaseScreen';
import VaultScreen from './screens/VaultScreen';
import ScannerScreen from './screens/ScannerScreen';
import CellarScreen from './screens/CellarScreen';
import ProfileScreen from './screens/ProfileScreen';

// Icons
import { ReleaseIcon, VaultIcon, ScannerIcon, CellarIcon } from './components/TabIcons';

// ✅ SECURE: Now we get these from Vercel — NOT hard-coded!
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
const AIRTABLE_PAT = process.env.AIRTABLE_PAT;

export default function App() {
  const [isAgeVerified, setIsAgeVerified] = useState(false);
  const [isWelcomeSeen, setIsWelcomeSeen] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(false);
  const [userData, setUserData] = useState(null);
  const [activeTab, setActiveTab] = useState('Release');
  const [previousTab, setPreviousTab] = useState('Release');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [isReferralOpen, setIsReferralOpen] = useState(false);
  const [isSubscriptionOpen, setIsSubscriptionOpen] = useState(false);

  // Loading Sequence State
  const [isLoadingSequence, setIsLoadingSequence] = useState(false);
  const [loadingText, setLoadingText] = useState('UNLOCKING THE VAULT...');

  const handleCompleteOnboarding = async (data) => {
    setIsLoadingSequence(true);
    setLoadingText('SAVING MEMBER PROFILE...');

    try {
      const formattedEmail = data.email ? data.email.trim().toLowerCase() : '';
      const searchUrl = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/Customers?filterByFormula=${encodeURIComponent(
        `LOWER({Email}) = '${formattedEmail}'`
      )}`;

      const searchResponse = await fetch(searchUrl, {
        headers: { Authorization: `Bearer ${AIRTABLE_PAT}` },
      });

      const searchResult = await searchResponse.json();
      const existingRecord = searchResult.records && searchResult.records[0];

      const fieldsPayload = {
        'First Name': data.firstName,
        'Last Name': data.lastName,
        'Date of Birth': data.dob,
        'Email': data.email,
        'Phone Number': data.phone,
        'Address Line 1': data.address,
        'City': data.city,
        'Postcode': data.postcode,
        'Wine Styles': data.selectedStyles,
        'Buying Intent': data.intent,
        'Price Range': data.selectedSpends,
        'Push Enabled': data.pushEnabled ?? true,
        'Email Enabled': data.emailEnabled ?? true,
        'SMS Enabled': data.smsEnabled ?? true,
      };

      let recordId = existingRecord?.id;

      if (existingRecord) {
        const patchRes = await fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/Customers/${existingRecord.id}`,
          {
            method: 'PATCH',
            headers: { Authorization: `Bearer ${AIRTABLE_PAT}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ fields: fieldsPayload }),
          });
        const patchData = await patchRes.json();
        recordId = patchData.id;
      } else {
        const postRes = await fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/Customers`,
          {
            method: 'POST',
            headers: { Authorization: `Bearer ${AIRTABLE_PAT}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ fields: fieldsPayload }),
          });
        const postData = await postRes.json();
        recordId = postData.id;
      }

      setUserData({
        ...data,
        airtableRecordId: recordId,
      });
    } catch (error) {
      console.error('Failed to sync to Airtable:', error);
      setUserData(data);
    }

    setLoadingText('UNLOCKING THE VAULT...');
    setTimeout(() => { setLoadingText("POURING TODAY'S RELEASE..."); }, 1200);
    setTimeout(() => {
      setIsLoadingSequence(false);
      setIsOnboardingComplete(true);
      setActiveTab('Release');
    }, 2800);
  };

  const handleSignInSuccess = (fetchedUserData) => {
    setUserData(fetchedUserData);
    setIsSigningIn(false);
    setIsWelcomeSeen(true);
    setIsOnboardingComplete(true);
    setActiveTab('Release');
  };

  const handleSignOut = () => {
    setUserData(null);
    setIsOnboardingComplete(false);
    setIsWelcomeSeen(false);
    setIsSigningIn(false);
    setActiveTab('Release');
  };

  const handleNavigateToProfile = () => {
    setPreviousTab(activeTab);
    setActiveTab('Profile');
    setIsMenuOpen(false);
  };

  const handleBackFromProfile = () => {
    if (!previousTab || previousTab === 'Profile') {
      setActiveTab('Release');
    } else {
      setActiveTab(previousTab);
    }
  };

  const handleMenuOptionSelect = (optionId) => {
    setIsMenuOpen(false);
    if (optionId === 'profile') {
      handleNavigateToProfile();
    } else if (optionId === 'orders') {
      setIsOrdersOpen(true);
    } else if (optionId === 'legal') {
      setIsLegalOpen(true);
    } else if (optionId === 'subscription') {
      setIsSubscriptionOpen(true);
    } else if (optionId === 'referral') {
      setIsReferralOpen(true);
    } else if (optionId === 'concierge') {
      setIsConciergeOpen(true);
    }
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'Release':
        return <ReleaseScreen userData={userData} />;
      case 'Vault':
        return <VaultScreen userData={userData} />;
      case 'Scanner':
        return <ScannerScreen userData={userData} />;
      case 'My Cellar':
        return <CellarScreen userData={userData} />;
      case 'Profile':
        return (
          <ProfileScreen
            userData={userData}
            onUpdateUserData={(updated) => setUserData(updated)}
            onSignOut={handleSignOut}
          />
        );
      default:
        return <ReleaseScreen userData={userData} />;
    }
  };

  return (
    <StripeProvider publishableKey="pk_test_51U7A5v1S9r4hJxTRaeAOtpMOXWJ75dIYFnb6vWMIx5acVVMpIdXwBYCuAgW33c8bgScIBe7NBUcmJbX9Qou7oJE200kAPHTx5p">
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />

        {!isAgeVerified ? (
          <AgeGateScreen onConfirmAge={() => setIsAgeVerified(true)} />
        ) : isSigningIn ? (
          <SignInScreen
            onSignInSuccess={handleSignInSuccess}
            onNavigateToSignUp={() => {
              setIsSigningIn(false);
              setIsWelcomeSeen(true);
            }}
          />
        ) : !isWelcomeSeen ? (
          <WelcomeScreen
            onContinue={() => setIsWelcomeSeen(true)}
            onOpenSignIn={() => setIsSigningIn(true)}
          />
        ) : isLoadingSequence ? (
          <View style={styles.loadingContainer}>
            <Image
              source={require('./assets/logo-white.png')}
              style={styles.loadingLogo}
              resizeMode="contain"
            />
            <Text style={styles.loadingBrandTitle}>GRAPE 'N' VINE</Text>
            <ActivityIndicator size="small" color="#FFFFFF" style={styles.spinner} />
            <Text style={styles.loadingText}>{loadingText}</Text>
          </View>
        ) : !isOnboardingComplete ? (
          <OnboardingScreen 
            onCompleteOnboarding={handleCompleteOnboarding}
            onGoBack={() => setIsWelcomeSeen(false)}
          />
        ) : (
          <View style={styles.mainLayout}>
            <Header
              onMenuPress={() => setIsMenuOpen(true)}
              showBack={activeTab === 'Profile'}
              onBackPress={handleBackFromProfile}
            />

            <View style={styles.content}>{renderScreen()}</View>

            <View style={styles.tabBar}>
              <TouchableOpacity
                style={styles.tabItem}
                onPress={() => setActiveTab('Release')}
                activeOpacity={0.7}
              >
                <ReleaseIcon color={activeTab === 'Release' ? '#FFFFFF' : '#888888'} size={22} />
                <Text style={[styles.tabLabel, activeTab === 'Release' && styles.activeText]}>
                  Release
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.tabItem}
                onPress={() => setActiveTab('Vault')}
                activeOpacity={0.7}
              >
                <VaultIcon color={activeTab === 'Vault' ? '#FFFFFF' : '#888888'} size={22} />
                <Text style={[styles.tabLabel, activeTab === 'Vault' && styles.activeText]}>
                  Vault
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.tabItem}
                onPress={() => setActiveTab('Scanner')}
                activeOpacity={0.7}
              >
                <ScannerIcon color={activeTab === 'Scanner' ? '#FFFFFF' : '#888888'} size={22} />
                <Text style={[styles.tabLabel, activeTab === 'Scanner' && styles.activeText]}>
                  Scanner
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.tabItem}
                onPress={() => setActiveTab('My Cellar')}
                activeOpacity={0.7}
              >
                <CellarIcon color={activeTab === 'My Cellar' ? '#FFFFFF' : '#888888'} size={22} />
                <Text style={[styles.tabLabel, activeTab === 'My Cellar' && styles.activeText]}>
                  My Cellar
                </Text>
              </TouchableOpacity>
            </View>

            <BurgerMenu
              visible={isMenuOpen}
              onClose={() => setIsMenuOpen(false)}
              onSelectOption={handleMenuOptionSelect}
            />

            <OrdersModal
              visible={isOrdersOpen}
              onClose={() => setIsOrdersOpen(false)}
              customerId={userData?.airtableRecordId}
            />

            <LegalModal
              visible={isLegalOpen}
              onClose={() => setIsLegalOpen(false)}
            />

            <ConciergeModal
              visible={isConciergeOpen}
              onClose={() => setIsConciergeOpen(false)}
            />

            <ReferralModal
              visible={isReferralOpen}
              onClose={() => setIsReferralOpen(false)}
              userData={userData}
            />

            <SubscriptionModal
              visible={isSubscriptionOpen}
              onClose={() => setIsSubscriptionOpen(false)}
              userData={userData}
            />
          </View>
        )}
      </SafeAreaView>
    </StripeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070103',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#070103',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingLogo: {
    width: 60,
    height: 60,
    marginBottom: 8,
  },
  loadingBrandTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 3,
    marginBottom: 20,
  },
  spinner: {
    marginVertical: 16,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
  },
  mainLayout: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    height: 65,
    backgroundColor: '#070103',
    borderTopWidth: 1,
    borderTopColor: '#1A040A',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 10,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabLabel: {
    color: '#888888',
    fontSize: 10,
    marginTop: 4,
    fontWeight: '600',
  },
  activeText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});