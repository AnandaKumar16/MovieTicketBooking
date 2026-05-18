import React, {useState} from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
  Image,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';

const ResetPasswordScreen = () => {
  const navigation = useNavigation();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [showError, setShowError] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleResetPassword = () => {
    if (password === '' || confirmPassword === '') {
      setShowError(true);
      setErrorText('Please fill all fields');
      return;
    }

    if (password.length < 6) {
      setShowError(true);
      setErrorText('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setShowError(true);
      setErrorText('Passwords do not match');
      return;
    }

    setShowError(false);

    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : 'height'
        }>

        <ScrollView
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled">

          {/* Back Button */}
          <Pressable
            onPress={() => navigation.goBack()}
            style={({pressed}) => [
              styles.backBtn,
              pressed && styles.backBtnPressed,
            ]}>

            <Ionicons
              name="arrow-back"
              size={22}
              color="#333"
            />

          </Pressable>

          {/* Logo */}
          <Image
            source={require('../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* Card */}
          <View style={styles.card}>

            <Text style={styles.title}>
              Create Password To{'\n'}
              Secure Account
            </Text>

            {/* Password */}
            <Text style={styles.label}>
              Password
            </Text>

            <View
              style={[
                styles.inputContainer,
                showError &&
                  password === '' && {
                    borderColor: 'red',
                  },
              ]}>

              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#666"
              />

              <TextInput
                placeholder="Enter your password"
                placeholderTextColor="#999"
                style={styles.input}
                value={password}
                secureTextEntry={!showPassword}
                onChangeText={text => {
                  setPassword(text);
                  setShowError(false);
                }}
              />

              <TouchableOpacity
                onPress={() =>
                  setShowPassword(!showPassword)
                }>

                <Ionicons
                  name={
                    showPassword
                      ? 'eye-off-outline'
                      : 'eye-outline'
                  }
                  size={20}
                  color="#666"
                />

              </TouchableOpacity>

            </View>

            {/* Confirm Password */}
            <Text style={styles.label}>
              Confirm Password
            </Text>

            <View
              style={[
                styles.inputContainer,
                showError &&
                  confirmPassword === '' && {
                    borderColor: 'red',
                  },
              ]}>

              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#666"
              />

              <TextInput
                placeholder="Confirm your password"
                placeholderTextColor="#999"
                style={styles.input}
                value={confirmPassword}
                secureTextEntry={!showConfirmPassword}
                onChangeText={text => {
                  setConfirmPassword(text);
                  setShowError(false);
                }}
              />

              <TouchableOpacity
                onPress={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword,
                  )
                }>

                <Ionicons
                  name={
                    showConfirmPassword
                      ? 'eye-off-outline'
                      : 'eye-outline'
                  }
                  size={20}
                  color="#666"
                />

              </TouchableOpacity>

            </View>

            {/* Error */}
            {showError && (
              <Text style={styles.errorText}>
                {errorText}
              </Text>
            )}

          </View>

          {/* Button */}
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={handleResetPassword}>

            <Text style={styles.buttonText}>
              Reset Password
            </Text>

            <Ionicons
              name="chevron-forward"
              size={18}
              color="#fff"
            />

          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ResetPasswordScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  backBtn: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginLeft: 20,
    backgroundColor: '#fff',
    elevation: 2,
  },

  backBtnPressed: {
    opacity: 0.7,
  },

  logo: {
    width: 180,
    height: 120,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 10,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 24,
    borderRadius: 30,
    padding: 24,
    elevation: 3,
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#333',
    lineHeight: 40,
    marginBottom: 25,
  },

  label: {
    fontSize: 15,
    fontWeight: '500',
    color: '#444',
    marginBottom: 10,
    marginTop: 10,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 58,
    borderRadius: 18,
    backgroundColor: '#F8F8F8',
    paddingHorizontal: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: '#000',
    marginLeft: 10,
  },

  errorText: {
    color: 'red',
    fontSize: 14,
    marginTop: 5,
  },

  button: {
    marginTop: 35,
    marginHorizontal: 70,
    height: 58,
    borderRadius: 30,
    backgroundColor: '#ff4646',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },

  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
    marginRight: 5,
  },
});