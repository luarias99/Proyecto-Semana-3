export default function UserCard({ user }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Empresa: {user.company?.name}</p>
    </div>
  );
}