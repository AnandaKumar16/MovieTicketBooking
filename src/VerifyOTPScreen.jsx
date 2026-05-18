import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Pressable, TouchableOpacity, TextInput, StatusBar, Image, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const VerifyOTPScreen = () => {

  const navigation = useNavigation();
  const code = '12345';

  const [otp, setOtp] = useState('');
  const [showError, setShowError] = useState(false);

  const inputRef = useRef(null);

  const handleChange = text => {

    const cleanedText = text.replace(/[^0-9]/g, '');

    if (cleanedText.length <= 5) {

      setOtp(cleanedText);
      setShowError(false);

      if (cleanedText.length === 5) {

        if (cleanedText === code) {

          navigation.navigate('ResetPassword');

        } else {

          setShowError(true);

        }
      }
    }
  };

  const handleVerification = () => {

    if (otp.length < 5) {

      setShowError(true);
      return;

    }

    if (otp === code) {

      navigation.navigate('ResetPassword');

    } else {

      setShowError(true);

    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        backgroundColor="#fff"
        barStyle="dark-content"
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled">

          <Pressable
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [
              styles.backBtn,
              pressed && styles.backBtnPressed,
            ]}>

            <Ionicons
              name="arrow-back"
              size={24}
              color="#000"
            />

          </Pressable>

          <View style={styles.overlay}>

            <Image
              source={require('../assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />

            <View style={styles.content}>

              <Text style={styles.title}>
                Verify Account To{'\n'}
                Continue Now
              </Text>

              <Text style={styles.subtitle}>
                Enter the 5-digit code sent to your email
              </Text>

              <TextInput
                ref={inputRef}
                value={otp}
                onChangeText={handleChange}
                keyboardType="number-pad"
                maxLength={5}
                style={styles.hiddenInput}
                autoFocus={true}
              />

              <TouchableOpacity
                activeOpacity={1}
                onPress={() => inputRef.current.focus()}>

                <View style={styles.otpContainer}>

                  {[0, 1, 2, 3, 4].map(index => (

                    <View
                      key={index}
                      style={[
                        styles.otpBox,
                        showError && { borderColor: 'red' },
                        otp[index] && !showError && { borderColor: '#FF4B11' },
                      ]}>

                      <Text style={styles.otpText}>
                        {otp[index] || ''}
                      </Text>

                    </View>
                  ))}
                </View>
              </TouchableOpacity>

              {showError && (
                <Text style={styles.errorText}>
                  Invalid OTP
                </Text>
              )}

              <TouchableOpacity
                style={styles.button}
                onPress={handleVerification}
                activeOpacity={0.8}>

                <Text style={styles.buttonText}>
                  Verification
                </Text>

              </TouchableOpacity>

              <Text style={styles.resend}>
                Don't receive code?{' '}
                <Text style={styles.resendNow}>
                  Resend Now
                </Text>
              </Text>

            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default VerifyOTPScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  overlay: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
  },

  backBtn: {
    position: 'absolute',
    top: 40,
    left: 15,
    zIndex: 10,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },

  backBtnPressed: {
    backgroundColor: '#F2F2F2',
  },

  logo: {
    width: 180,
    height: 80,
    alignSelf: 'center',
    marginBottom: 40,
  },

  content: {
    marginTop: 20,
  },

  title: {
    color: '#000',
    fontSize: 36,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 46,
  },

  subtitle: {
    color: '#555',
    textAlign: 'center',
    marginTop: 14,
    marginBottom: 30,
    fontSize: 15,
  },

  hiddenInput: {
    position: 'absolute',
    opacity: 0,
  },

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  otpBox: {
    width: 58,
    height: 58,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  otpText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
  },

  errorText: {
    color: 'red',
    textAlign: 'center',
    fontSize: 15,
    marginBottom: 20,
  },

  button: {
    height: 58,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FF4B11',
  },

  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },

  resend: {
    color: '#666',
    textAlign: 'center',
    marginTop: 25,
    fontSize: 15,
  },

  resendNow: {
    color: '#000',
    fontWeight: '700',
  },
});