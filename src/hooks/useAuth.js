import { useSelector } from "react-redux";

// Same rule the app always used: redux flag OR a stored userId.
export default function useAuth() {
  const reduxLogin = useSelector((state) => state.isLogin);
  const userId =
    typeof window !== "undefined" ? localStorage.getItem("userId") : null;
  const role =
    typeof window !== "undefined" ? localStorage.getItem("role") : null;
  return { isLogin: Boolean(reduxLogin || userId), userId, role };
}
