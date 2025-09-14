import type { KeyValueStore } from "./storage";

const hasLS = typeof window !== "undefined" && !!window.localStorage;

const storage: KeyValueStore = {
  async getItem(key) {
    try {
      return hasLS ? window.localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  },
  async setItem(key, value) {
    try {
      if (hasLS) window.localStorage.setItem(key, value);
    } catch {
      /* ignore quota/blocked */
    }
  },
  async removeItem(key) {
    try {
      if (hasLS) window.localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  },
};

export default storage;
