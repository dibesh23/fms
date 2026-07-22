"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { axiosInstance, setAccessToken } from "@/lib/axios";
import { setCredentials, clearCredentials } from "@/store/slices/authSlice";

interface AuthCheckContextValue {
  isChecking: boolean;
}

const AuthCheckContext = createContext<AuthCheckContextValue>({
  isChecking: true,
});

export function useAuthCheck() {
  return useContext(AuthCheckContext);
}

export function AuthInitializer({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const res = await axiosInstance.post("/auth/refresh", null, {
          timeout: 5000, // fail fast if backend is unreachable
        });
        const { accessToken, user } = res.data.data;
        setAccessToken(accessToken);
        dispatch(setCredentials({ user, accessToken }));
      } catch {
        dispatch(clearCredentials());
      } finally {
        setIsChecking(false);
      }
    };

    restoreSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthCheckContext.Provider value={{ isChecking }}>
      {children}
    </AuthCheckContext.Provider>
  );
}
