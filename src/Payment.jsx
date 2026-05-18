import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

const PaymentScreen = ({navigation}) => {
  const [selectedMethod, setSelectedMethod] = useState('card');

  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const totalAmount = 450;

  const handlePayment = () => {
    if (
      cardNumber === '' ||
      cardHolder === '' ||
      expiry === '' ||
      cvv === ''
    ) {
      Alert.alert('Error', 'Please fill all payment details');
      return;
    }

    Alert.alert(
      'Payment Successful 🎉',
      `Your payment of ₹${totalAmount} has been completed`,
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('HomeScreen'),
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Payment</Text>

        <View style={{width: 30}} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Amount Card */}
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>Total Amount</Text>
          <Text style={styles.amount}>₹{totalAmount}</Text>
        </View>

        {/* Payment Methods */}
        <Text style={styles.sectionTitle}>Choose Payment Method</Text>

        <View style={styles.paymentMethodsContainer}>
          <TouchableOpacity
            style={[
              styles.methodCard,
              selectedMethod === 'card' && styles.selectedCard,
            ]}
            onPress={() => setSelectedMethod('card')}>
            <Ionicons name="card-outline" size={30} color="#fff" />
            <Text style={styles.methodText}>Card</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.methodCard,
              selectedMethod === 'upi' && styles.selectedCard,
            ]}
            onPress={() => setSelectedMethod('upi')}>
            <Ionicons name="phone-portrait-outline" size={30} color="#fff" />
            <Text style={styles.methodText}>UPI</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.methodCard,
              selectedMethod === 'wallet' && styles.selectedCard,
            ]}
            onPress={() => setSelectedMethod('wallet')}>
            <Ionicons name="wallet-outline" size={30} color="#fff" />
            <Text style={styles.methodText}>Wallet</Text>
          </TouchableOpacity>
        </View>

        {/* Card Form */}
        <View style={styles.formContainer}>
          <Text style={styles.inputLabel}>Card Number</Text>

          <TextInput
            style={styles.input}
            placeholder="1234 5678 9012 3456"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            value={cardNumber}
            onChangeText={setCardNumber}
            maxLength={19}
          />

          <Text style={styles.inputLabel}>Card Holder Name</Text>

          <TextInput
            style={styles.input}
            placeholder="Ananda Kumar"
            placeholderTextColor="#94A3B8"
            value={cardHolder}
            onChangeText={setCardHolder}
          />

          <View style={styles.row}>
            <View style={{flex: 1, marginRight: 10}}>
              <Text style={styles.inputLabel}>Expiry</Text>

              <TextInput
                style={styles.input}
                placeholder="MM/YY"
                placeholderTextColor="#94A3B8"
                value={expiry}
                onChangeText={setExpiry}
                maxLength={5}
              />
            </View>

            <View style={{flex: 1}}>
              <Text style={styles.inputLabel}>CVV</Text>

              <TextInput
                style={styles.input}
                placeholder="123"
                placeholderTextColor="#94A3B8"
                keyboardType="numeric"
                secureTextEntry
                value={cvv}
                onChangeText={setCvv}
                maxLength={3}
              />
            </View>
          </View>
        </View>

        {/* Pay Button */}
        <TouchableOpacity
          style={styles.payButton}
          onPress={handlePayment}>
          <Text style={styles.payButtonText}>
            Pay ₹{totalAmount}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  amountCard: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginTop: 10,
  },

  amountLabel: {
    color: '#94A3B8',
    fontSize: 16,
  },

  amount: {
    color: '#fff',
    fontSize: 38,
    fontWeight: 'bold',
    marginTop: 8,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 30,
    marginHorizontal: 20,
    marginBottom: 15,
  },

  paymentMethodsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
  },

  methodCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    marginHorizontal: 5,
    borderRadius: 15,
    paddingVertical: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },

  selectedCard: {
    borderColor: '#F43F5E',
  },

  methodText: {
    color: '#fff',
    marginTop: 8,
    fontWeight: '600',
  },

  formContainer: {
    marginTop: 30,
    marginHorizontal: 20,
  },

  inputLabel: {
    color: '#fff',
    marginBottom: 8,
    marginTop: 15,
    fontSize: 15,
    fontWeight: '600',
  },

  input: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    color: '#fff',
    fontSize: 16,
  },

  row: {
    flexDirection: 'row',
  },

  payButton: {
    backgroundColor: '#F43F5E',
    marginHorizontal: 20,
    marginTop: 40,
    borderRadius: 15,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },

  payButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});