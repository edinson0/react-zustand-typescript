import useAuthStore from "../store/auth";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  
  const logout = useAuthStore(state => state.logout);
  const profile = useAuthStore(state => state.profile);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  }

  return (
    <div>ProfilePage

      {JSON.stringify(profile)} 
      
      <button onClick={handleLogout}>
        Logout
      </button>
      
    </div>
  )
}
