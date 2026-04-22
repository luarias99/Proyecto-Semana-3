import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div>
      <h2>Perfil</h2>
      <p>Nombre: {user?.name}</p>
    </div>
  );
};

export default Profile;