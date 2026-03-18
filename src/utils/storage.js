import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = 'mini-games-hub:onboarding-complete';

export const getOnboardingComplete = async () => {
  const value = await AsyncStorage.getItem(ONBOARDING_KEY);
  return value === 'true';
};

export const setOnboardingComplete = async () => {
  await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
};
