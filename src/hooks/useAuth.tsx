import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { loginThunk, logout } from "@/store/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, accessToken, loading, error } = useSelector((s: RootState) => s.auth);

  const signIn = async (loginId: string, password: string) => {
    const result = await dispatch(loginThunk({ loginId, password, role: "ROOT" }));
    if (loginThunk.rejected.match(result)) {
      return { error: result.payload as string };
    }
    return { error: null };
  };

  const signOut = async () => {
    dispatch(logout());
  };

  return { user, accessToken, loading, error, signIn, signOut };
};
