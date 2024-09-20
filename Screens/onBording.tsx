import { OnboardFlow } from 'react-native-onboard';

export default function OnBoarding(){
  
  return (
    <OnboardFlow
      pages={[
        {
          imageUri: require('../Images/one.jpg'),
          title: 'Welcome to Eat N Meet! A revolutionary social platform connecting people through a love of food.',

        },
        {
          imageUri: require('../Images/two.jpg'),
          title: 'Join events based on your interests, like Italian night, sushi party, or a picnic with global cuisine.',
        },
        {
          imageUri: require('../Images/three.jpg'),
          title: 'Host guests for home-cooked meals, enjoy new flavors, and make new friends.',

        }
      ]}
      type={'fullscreen'}
    />
  );
};
