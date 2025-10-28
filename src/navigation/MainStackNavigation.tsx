import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Home from '../screens/home';
import MedicalReport from '../screens/medical_report';
import MainTabNavigation from './MainTabNavigation';
import Appointment_booking from '../screens/appointment_booking/Appointment_booking';
import {Specialty} from '../screens/home/specialty';
import {ProfileUser} from '../screens';
import {HomeTermOfService, PrivacyPolicy, UsageRules} from '../screens/user';
import DetailHospital from '../screens/appointment_booking/DetailHospital';
import ChooseDoctor from '../screens/appointment_booking/ChooseDoctor';
import ChooseSpecoalties from '../screens/appointment_booking/ChooseSpecoalties';
import ScheduleAppointment from '../screens/appointment_booking/ScheduleAppointment';
import CheckoutScreen from '../screens/vnpay/CheckoutScreen';
import PaymentReturn from './../screens/vnpay/PaymentReturn';
import ChatBot from '../screens/home/chatbot';

export type MainStackParams = {
  MainTabNavigation: undefined;
  Home: undefined;
  MedicalReport: undefined;
  ProfileUser: undefined;
  Appointment_booking: undefined;
  Specialty: undefined;
  ProfileUserStack: undefined;
  UsageRules: undefined;
  PrivacyPolicy: undefined;
  TermOfService: undefined;
  DetailHospital: undefined;
  ChooseDoctor: undefined;
  ChooseSpecoalties: undefined;
  ScheduleAppointment: undefined;
  CheckoutScreen: undefined;
  PaymentReturn: undefined;
  ChatBot: undefined;
};
const Stack = createNativeStackNavigator<MainStackParams>();

export default function MainStackNavigation() {
  return (
    <View style={styles.containerAuthStack}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="MainTabNavigation" component={MainTabNavigation} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="ChatBot" component={ChatBot} />
        <Stack.Screen
          name="MedicalReport"
          component={MedicalReport}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="ProfileUser"
          component={ProfileUser}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Appointment_booking"
          component={Appointment_booking}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="ChooseDoctor"
          component={ChooseDoctor}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="ChooseSpecoalties"
          component={ChooseSpecoalties}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="ScheduleAppointment"
          component={ScheduleAppointment}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Specialty"
          component={Specialty}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="UsageRules"
          component={UsageRules}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="PrivacyPolicy"
          component={PrivacyPolicy}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="TermOfService"
          component={HomeTermOfService}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="DetailHospital"
          component={DetailHospital}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="CheckoutScreen"
          component={CheckoutScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="PaymentReturn"
          component={PaymentReturn}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  containerAuthStack: {
    flex: 1,
  },
});
