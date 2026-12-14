import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import firebase from '@react-native-firebase/app';

const host = process.env.EXPO_PUBLIC_EMULATOR_HOST || '10.0.2.2';
if (firebase.app().options.projectId !== 'demo-food-delivery') {
  throw new Error('Local demo requires the demo-food-delivery Firebase project.');
}
auth().useEmulator(`http://${host}:9099`);
firestore().useEmulator(host, 8080);
