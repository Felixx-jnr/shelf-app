import { Client, Account, Avatars, Databases } from "react-native-appwrite";

// 1. FIXED: Inject a safe global fallback for Appwrite's Realtime WebSocket listener
if (typeof window !== "undefined" && !window.localStorage) {
  window.localStorage = {
    getItem: () => null,
    setItem: () => null,
    removeItem: () => null,
    clear: () => null,
  };
}

export const client = new Client()
  .setProject("6a0245c3003199ec325c")
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setPlatform("com.felixdev.shelf");

export const account = new Account(client);
export const avatars = new Avatars(client);
export const databases = new Databases(client);
