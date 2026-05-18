import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { enableScreens } from "react-native-screens";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";

import MoviesHomeScreen from "./src/MoviesHomeScreen";
import MovieInfoScreen from "./src/MovieInfoScreen";
import BookNow from "./src/BookNow";
import BookingScreen from "./src/BookingScreen";
import CheckoutScreen from "./src/CheckoutScreen";
import LoginScreen from "./src/LoginScreen";
import SignupScreen from "./src/sign-in";
import ForgotPasswordScreen from "./src/ForgotScreen";
import VerifyOTPScreen from "./src/VerifyOTPScreen";  
import ResetPassword from "./src/Resetpassword";

enableScreens();

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <BottomSheetModalProvider>
          <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Signup" component={SignupScreen} />
              <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
              <Stack.Screen name="VerifyOTP" component={VerifyOTPScreen} />   
              <Stack.Screen name="ResetPassword" component={ResetPassword} />
              <Stack.Screen name="Home" component={MoviesHomeScreen} />
              <Stack.Screen name="MovieInfoScreen" component={MovieInfoScreen} />
              <Stack.Screen name="BookNow" component={BookNow} />
              <Stack.Screen name="BookingScreen" component={BookingScreen} />
              <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </BottomSheetModalProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}