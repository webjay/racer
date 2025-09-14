export interface KeyValueStore {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

// Just a placeholder type; Metro will replace this file at build time
declare const storage: KeyValueStore;
export default storage;
