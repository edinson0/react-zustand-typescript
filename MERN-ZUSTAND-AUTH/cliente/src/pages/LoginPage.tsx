import {loginRequest, profileRequest} from "../api/auth";
import useAuthStore from "../store/auth";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {

    const setToken = useAuthStore(state => state.setToken);
    const setProfile = useAuthStore(state => state.setProfile);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const formData = new FormData(e.currentTarget);
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        const resLogin = await loginRequest(email, password);
        setToken(resLogin.data.token);

        const resProfile = await profileRequest(resLogin.data.token);
        console.log('Profile response:', resProfile.data); // Debug
        setProfile(resProfile.data); // Sin .profile 

        navigate('/profile');
    }

  return (
    <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder='email@mail.com' />
        <input type="password" name="password" placeholder='*****' />
        <button type="submit">Login</button>
    </form>
  )
}
