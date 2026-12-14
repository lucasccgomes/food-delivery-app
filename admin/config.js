import { initializeApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

const app = initializeApp({
  apiKey: "demo-only",
  projectId: "demo-food-delivery",
  appId: "1:000000000000:web:0000000000000000000000"
});
const db = getFirestore(app);
connectFirestoreEmulator(db, process.env.EXPO_PUBLIC_EMULATOR_HOST || '10.0.2.2', 8080);

export { db };
