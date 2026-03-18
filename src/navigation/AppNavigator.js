import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import GameLogo from '../components/GameLogo';
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import FlipCoinScreen from '../screens/FlipCoinScreen';
import SpinBottleScreen from '../screens/SpinBottleScreen';
import GuessNumberScreen from '../screens/GuessNumberScreen';
import RockPaperScissorsScreen from '../screens/RockPaperScissorsScreen';
import {COLORS} from '../utils/theme';

const Stack = createNativeStackNavigator();

function AppNavigator({hasCompletedOnboarding, onFinishOnboarding}) {
  return (
    <Stack.Navigator
      initialRouteName={hasCompletedOnboarding ? 'Home' : 'Onboarding'}
      screenOptions={{
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: COLORS.dark,
        },
        headerTitleStyle: {
          color: COLORS.white,
          fontWeight: '800',
        },
        headerTintColor: '#91EAF2',
        contentStyle: {
          backgroundColor: COLORS.secondary,
        },
      }}>
      <Stack.Screen name="Onboarding" options={{headerShown: false}}>
        {props => (
          <OnboardingScreen
            {...props}
            onFinish={() => {
              onFinishOnboarding();
              props.navigation.replace('Home');
            }}
          />
        )}
      </Stack.Screen>
      <Stack.Screen
        component={HomeScreen}
        name="Home"
        options={{
          headerTitle: () => <GameLogo compact />,
        }}
      />
      <Stack.Screen
        component={FlipCoinScreen}
        name="FlipCoin"
        options={{title: 'Flip a Coin'}}
      />
      <Stack.Screen
        component={SpinBottleScreen}
        name="SpinBottle"
        options={{title: 'Spin the Bottle'}}
      />
      <Stack.Screen
        component={GuessNumberScreen}
        name="GuessNumber"
        options={{title: 'Guess the Number'}}
      />
      <Stack.Screen
        component={RockPaperScissorsScreen}
        name="RockPaperScissors"
        options={{title: 'Rock Paper Scissors'}}
      />
    </Stack.Navigator>
  );
}

export default AppNavigator;
