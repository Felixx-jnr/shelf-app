import { createContext, useState, useEffect } from "react";
import { account } from "../constants/lib/appwrite";
import { ID } from "react-native-appwrite";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  //login
  async function login(email, password) {
    try {
      await account.createEmailPasswordSession(email, password);
      const response = await account.get();
      setUser(response);
    } catch (error) {
      throw Error(error.message);
    }
  }

  //register
  async function register(email, password) {
    try {
      await account.create(ID.unique(), email, password);
      await login(email, password);
      console.log("current emaail is", email);
    } catch (error) {
      throw Error(error.message);
    }
  }

  //logout
  async function logout() {
    await account.deleteSession("current");
    setUser(null);
    console.log("logged out");
  }

  //check if user is logged in on app start
  async function getInitialUserValue() {
    try {
      const response = await account.get();
      setUser(response);
    } catch (error) {
      setUser(null);
    } finally {
      setAuthChecked(true);
    }
  }

  useEffect(() => {
    getInitialUserValue();
  }, []);

  return (
    <UserContext.Provider
      value={{ user, login, register, logout, authChecked }}
    >
      {children}
    </UserContext.Provider>
  );
}
