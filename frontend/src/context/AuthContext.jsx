import {
  createContext,
  useState,
  useEffect
} from "react";

import api from "../api/axios";

export const AuthContext =
  createContext();

function AuthProvider({ children }) {

    

  const [user, setUser] =
    useState(null);

  const [token, setToken] =
    useState(
      localStorage.getItem("token")
    );

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    setToken(null);
    setUser(null);

  };

  useEffect(() => {

  const fetchUser =
    async () => {

      try {

        if (!token) return;

        const res =
          await api.get(
            "/users/me"
          );

        setUser(res.data);

      } catch (error) {

        console.log(error);

      }

    };

  fetchUser();

}, [token]);

  return (

    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        setToken,
        logout
      }}
    >

      {children}

    </AuthContext.Provider>

  );

}

export default AuthProvider;