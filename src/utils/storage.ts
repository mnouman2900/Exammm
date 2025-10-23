import AsyncStorage from '@react-native-async-storage/async-storage';

// User type for clarity
export interface User {
  id: string;
  username: string;
  email?: string;
  // Add more fields as needed
}

/**
 * Store the currently logged-in user (session)
 */
export const storeUser = async (user: User): Promise<void> => {
  try {
    await AsyncStorage.setItem('@loggedUser', JSON.stringify(user));
    console.log('✅ Logged-in user stored successfully');
  } catch (error) {
    console.error('❌ Error storing logged-in user:', error);
  }
};

/**
 * Get the currently logged-in user (session)
 */
export const getUser = async (): Promise<User | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem('@loggedUser');
    if (!jsonValue) return null;
    return JSON.parse(jsonValue) as User;
  } catch (error) {
    console.error('❌ Error reading logged-in user:', error);
    return null;
  }
};

/**
 * Remove the current logged-in user session (logout)
 */
export const removeUser = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem('@loggedUser');
    console.log('🗑️ Logged-in user session removed');
  } catch (error) {
    console.error('❌ Error removing logged-in user:', error);
  }
};

/**
 * Store all registered users
 */
export const storeUsersList = async (users: User[]): Promise<void> => {
  try {
    await AsyncStorage.setItem('@users', JSON.stringify(users));
    console.log('✅ Users list stored successfully');
  } catch (error) {
    console.error('❌ Error storing users list:', error);
  }
};

/**
 * Get all registered users
 */
export const getUsersList = async (): Promise<User[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem('@users');
    if (!jsonValue) return [];
    return JSON.parse(jsonValue) as User[];
  } catch (error) {
    console.error('❌ Error reading users list:', error);
    return [];
  }
};

/**
 * Store any generic data under a key
 */
export const storeData = async <T>(key: string, value: T): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    console.log(`✅ Data stored under key "${key}"`);
  } catch (error) {
    console.error(`❌ Error storing data for key "${key}":`, error);
  }
};

/**
 * Get any generic data by key
 */
export const getData = async <T>(key: string): Promise<T | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    if (!jsonValue) return null;
    return JSON.parse(jsonValue) as T;
  } catch (error) {
    console.error(`❌ Error reading data for key "${key}":`, error);
    return null;
  }
};

/**
 * Remove any data by key
 */
export const removeData = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
    console.log(`🗑️ Data removed for key "${key}"`);
  } catch (error) {
    console.error(`❌ Error removing data for key "${key}":`, error);
  }
};
