import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import { setCredentials, clearCredentials } from "../store/slices/authSlice";
import { setAccessToken } from "../lib/axios";

export function useAuth() {
  const dispatch = useDispatch();
  const { user, accessToken, isAuthenticated } = useSelector(
    (state: RootState) => state.auth,
  );

  const login = (
    user: { id: string; fullName: string; email: string },
    token: string,
  ) => {
    setAccessToken(token);
    dispatch(setCredentials({ user, accessToken: token }));
  };

  const logout = () => {
    setAccessToken(null);
    dispatch(clearCredentials());
  };

  return { user, accessToken, isAuthenticated, login, logout };
}
