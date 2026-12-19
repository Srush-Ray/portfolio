import { FirebaseApp, getApp, getApps, initializeApp } from "firebase/app";
import { Analytics, getAnalytics, isSupported, logEvent } from "firebase/analytics";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_APIKEY,
  authDomain: process.env.NEXT_PUBLIC_AUTHDOMAIN,
  projectId: process.env.NEXT_PUBLIC_PROJECTID,
  storageBucket: process.env.NEXT_PUBLIC_STORAGEBUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_MESSAGINGSENDERID,
  appId: process.env.NEXT_PUBLIC_APPID,
  measurementId: process.env.NEXT_PUBLIC_MEASUREMENTID,
};

const hasFirebaseConfig = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

let app: FirebaseApp | null = null;
let analytics: Analytics | null = null;

const getFirebaseApp = (): FirebaseApp | null => {
  if (!hasFirebaseConfig) {
    return null;
  }
  if (!app) {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    console.log("connected to firebase");
  }
  return app;
};

export const initializeAnalytics = async (): Promise<Analytics | null> => {
  if (typeof window === "undefined") {
    return null;
  }
  if (analytics) {
    return analytics;
  }

  const firebaseApp = getFirebaseApp();
  if (!firebaseApp) {
    return null;
  }

  const supported = await isSupported();
  if (supported) {
    analytics = getAnalytics(firebaseApp);
  }
  return analytics;
};

export const trackClick = (
  eventName: string,
  eventParams?: Record<string, unknown>
) => {
  if (analytics) {
    logEvent(analytics, eventName, eventParams);
  }
};

export { getFirebaseApp };
