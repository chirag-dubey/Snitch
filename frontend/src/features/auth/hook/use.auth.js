import { setError, setLoading, setUser } from "../statte/auth.slice";
import { useDispatch } from "react-redux";
import { register, login, getMe, logout } from "../service/auth.api";

export const useAuth = () => {
    const dispatch = useDispatch();

    async function handleRegister({
        email,
        password,
        contact,
        fullname,
        isSeller = false
    }) {
        const data = await register({
            email,
            password,
            contact,
            fullname,
            isSeller
        });
       
        return data;
    }

    async function handleLogin({ email, password }) {
    try {
        const data = await login({ email, password });

        if (data.success) {
            dispatch(setUser(data.user));
        }

        return data;

    } catch (error) {
        dispatch(setError(error?.message || "Login failed"));
        throw error;
    }
}
    async function handleGetMe() {
        try {
            dispatch(setLoading(true));
            const data = await getMe();
            dispatch(setUser(data.user));
        } catch (error) {
            dispatch(setUser(null));
            dispatch(setError(error?.message || "Session expired"));
        }finally {
            dispatch(setLoading(false));
        }
    }
    async function handleLogout() {
    await logout();
    dispatch(setUser(null));
}

    return { handleRegister, handleLogin, handleGetMe ,handleLogout};
};