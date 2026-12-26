import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../services/api/axiosInstance";
import { setImpersonatedUser } from "../redux/authSlice";
import { persistor } from "../redux/store";

export default function Impersonate() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const token = new URLSearchParams(window.location.hash.slice(1)).get("token");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    // sirf user ka token badalta hai, adminToken ko touch nahi karta
    localStorage.setItem("userToken", token);
    window.history.replaceState(null, "", "/impersonate"); // URL se token hatao

    axiosInstance
      .get("/auth/me")
      .then(async ({ data }) => {
        dispatch(
          setImpersonatedUser({
            auth: data.auth,
            token,
            expireAt: Date.now() + 30 * 60 * 1000,
          })
        );
        // redux-persist ko localStorage mein save karne do, phir navigate
        await persistor.flush();
        navigate("/user/dashboard", { replace: true });
      })
      .catch(() => {
        localStorage.removeItem("userToken");
        navigate("/login", { replace: true });
      });
  }, [dispatch, navigate]);

  return <p style={{ color: "#fff", padding: 20 }}>Logging in...</p>;
}