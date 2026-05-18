import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

import Ionicons from 'react-native-vector-icons/Ionicons';

const SignupScreen = () => {

  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#0D0D0D" barStyle="light-content" />

      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Heading */}
      <Text style={styles.title}>Signup</Text>

      <Text style={styles.subtitle}>
        Please create an account
      </Text>

      {/* Email Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email Address</Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />
      </View>

      {/* Password Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>

        <View style={styles.passwordRow}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            style={styles.passwordInput}
          />

          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons
              name={showPassword ? 'eye' : 'eye-off'}
              size={22}
              color="#777"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Confirm Password */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Confirm Password</Text>

        <View style={styles.passwordRow}>
          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirmPassword}
            style={styles.passwordInput}
          />

          <TouchableOpacity
            onPress={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          >
            <Ionicons
              name={showConfirmPassword ? 'eye' : 'eye-off'}
              size={22}
              color="#777"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Terms */}
      <View style={styles.termsContainer}>
        <View style={styles.checkbox} />

        <Text style={styles.termsText}>
          By signing up, I'm accepting your{' '}
          <Text style={styles.highlight}>
            Privacy Policy
          </Text>{' '}
          &{' '}
          <Text style={styles.highlight}>
            Terms of Service
          </Text>
        </Text>
      </View>

      {/* Signup Button */}
      <TouchableOpacity style={styles.signupBtn}>
        <Text style={styles.signupText}>Signup</Text>
      </TouchableOpacity>

      {/* Divider */}
      <View style={styles.dividerContainer}>
        <View style={styles.line} />

        <Text style={styles.orText}>OR</Text>

        <View style={styles.line} />
      </View>

      {/* Bottom Text */}
      <View style={styles.bottomContainer}>
        <Text style={styles.bottomText}>
          Already have an account?
        </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginText}> Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: '#FFF',
  },

  logoContainer: {
    alignItems: 'center',
    marginTop: 20,
  },

  logo: {
    width: 220,
    height: 120,
    marginTop: 10,
  },

  title: {
    color: '#FF4B11',
    fontSize: 34,
    fontWeight: '800',
    marginTop: 10,
  },

  subtitle: {
    color: '#888',
    fontSize: 16,
    marginTop: 6,
    marginBottom: 30,
  },

  inputContainer: {
    width: '100%',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingTop: 10,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#1E1E1E',
  },

  label: {
    color: '#777',
    fontSize: 14,
    marginBottom: 8,
  },

  input: {
    color: '#000',
    fontSize: 16,
    paddingBottom: 12,
  },

  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  passwordInput: {
    flex: 1,
    color: '#000',
    fontSize: 16,
    paddingBottom: 12,
  },

  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
  },

  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#666',
    marginTop: 3,
    marginRight: 10,
  },

  termsText: {
    flex: 1,
    color: '#777',
    fontSize: 13,
    lineHeight: 20,
  },

  highlight: {
    color: '#FF4B11',
  },

  signupBtn: {
    width: '100%',
    height: 58,
    backgroundColor: '#FF4B11',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },

  signupText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '800',
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 35,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#2A2A2A',
  },

  orText: {
    color: '#777',
    marginHorizontal: 12,
    fontSize: 15,
  },

  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 35,
  },

  bottomText: {
    color: '#777',
    fontSize: 16,
  },

  loginText: {
    color: '#FF4B11',
    fontSize: 16,
    fontWeight: '700',
  },
});