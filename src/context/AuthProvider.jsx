import { useMemo, useState } from "react";
import {
  getSession,
  login as loginStore,
  logout as logoutStore,
  registerUser,
} from "../data/authStore";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getSession());

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login(email, password) {
        const result = loginStore(email, password);
        if (result.ok) setUser(result.session);
        return result;
      },
      register(nome, email, password) {
        const result = registerUser({ nome, email, password });
        if (!result.ok) return result;
        const loginResult = loginStore(email, password);
        if (loginResult.ok) setUser(loginResult.session);
        return { ok: true };
      },
      logout() {
        logoutStore();
        setUser(null);
      },
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
