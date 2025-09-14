import AsyncStorage from "@react-native-async-storage/async-storage";
import type { KeyValueStore } from "./storage";

const storage: KeyValueStore = {
  async getItem(key) {
    return AsyncStorage.getItem(key);
  },
  async setItem(key, value) {
    await AsyncStorage.setItem(key, value);
  },
  async removeItem(key) {
    await AsyncStorage.removeItem(key);
  },
};

export default storage;
