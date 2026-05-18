import React, {useState} from 'react';
import {useNavigation} from '@react-navigation/native';

import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hidePassword, setHidePassword] =
    useState(true);

  const [rememberMe, setRememberMe] =
    useState(false);

  const navigation = useNavigation();

  // STATIC LOGIN DETAILS
  const staticEmail = 'admin@gmail.com';
  const staticPassword = '123456';

  // LOGIN FUNCTION
  const handleLogin = () => {
    if (
      email === staticEmail &&
      password === staticPassword
    ) {
      navigation.navigate('Home');
    } else {
      Alert.alert(
        'Login Failed',
        'Invalid Email or Password',
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#F5F5F5"
        barStyle="dark-content"
      />

      {/* Logo */}
      <Image
        source={require('../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Heading */}
      <Text style={styles.title}>
        Arctic Fox Cinemas
      </Text>

      <Text style={styles.subtitle}>
        Enter your Gmail ID to continue
      </Text>

      {/* Email Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Gmail ID</Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="Enter your email"
          placeholderTextColor="#999"
          style={styles.input}
        />
      </View>

      {/* Password Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>

        <View style={styles.passwordContainer}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter password"
            placeholderTextColor="#999"
            secureTextEntry={hidePassword}
            style={styles.passwordInput}
          />

          <TouchableOpacity
            onPress={() =>
              setHidePassword(!hidePassword)
            }>

            <Ionicons
              name={
                hidePassword
                  ? 'eye-off'
                  : 'eye'
              }
              size={24}
              color="#777"
            />

          </TouchableOpacity>
        </View>
      </View>

      {/* Remember Me + Forgot Password */}
      <View style={styles.termsContainer}>

        <TouchableOpacity
          style={styles.checkbox}
          onPress={() =>
            setRememberMe(!rememberMe)
          }>

          {rememberMe && (
            <Ionicons
              name="checkmark"
              size={16}
              color="red"
            />
          )}

        </TouchableOpacity>

        <Text style={styles.termsText}>
          Remember me
        </Text>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate(
              'ForgotPassword',
            )
          }>

          <Text style={styles.forgetPassword}>
            Forget Password?
          </Text>

        </TouchableOpacity>

      </View>

      {/* Continue Button */}
      <TouchableOpacity
        style={styles.continueBtn}
        onPress={handleLogin}>

        <Text style={styles.continueText}>
          Continue
        </Text>

      </TouchableOpacity>

      {/* Bottom */}
      <View style={styles.bottomContainer}>

        <Text style={styles.accountText}>
          Don't have an account?
        </Text>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate('Signup')
          }>

          <Text style={styles.signUp}>
            {' '}
            Sign Up
          </Text>

        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    alignItems: 'center',
    paddingHorizontal: 25,
  },

  logo: {
    width: 220,
    height: 120,
    marginTop: 10,
  },

  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#000',
    marginTop: 10,
  },

  subtitle: {
    fontSize: 18,
    color: '#8A8A8A',
    marginTop: 20,
    textAlign: 'center',
  },

  inputContainer: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 18,
    marginTop: 30,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },

  label: {
    fontSize: 15,
    color: '#8A8A8A',
    marginBottom: 8,
    fontWeight: '600',
  },

  input: {
    fontSize: 18,
    color: '#000',
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  passwordInput: {
    flex: 1,
    fontSize: 18,
    color: '#000',
  },

  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    width: '100%',
  },

  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#666',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  termsText: {
    flex: 1,
    color: '#777',
    fontSize: 16,
    fontWeight: '500',
  },

  forgetPassword: {
    color: '#777',
    fontSize: 16,
    textDecorationLine: 'underline',
  },

  continueBtn: {
    width: '100%',
    height: 65,
    backgroundColor: '#FF4B11',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },

  continueText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
  },

  bottomContainer: {
    flexDirection: 'row',
    marginTop: 40,
    alignItems: 'center',
  },

  accountText: {
    fontSize: 18,
    color: '#777',
  },

  signUp: {
    fontSize: 18,
    color: '#000',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});