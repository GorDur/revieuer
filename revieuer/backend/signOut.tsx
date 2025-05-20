import { useNavigate } from 'react-router-dom';
import { signOut }      from 'firebase/auth';
import { auth }         from './firebase';

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // navigate('/auth');
    } catch (err: any) {
      console.error('Logout error:', err);
    }
  };

  return <button onClick={handleLogout}>Sign Out</button>;
}
