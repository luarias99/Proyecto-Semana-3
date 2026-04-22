Tarea – Semana 3: Panel de Usuarios con Autenticación Simulada
Objetivo: Aplicar React Router, Context API, comunicación entre componentes y Lifting State Up.
Descripción: Crear una aplicación tipo dashboard con login simulado, navegación protegida y
manejo de usuarios.
Requisitos:
1. Login simulado usando Context API.
2. Rutas: /login, /dashboard, /users, /profile.
3. Rutas protegidas con ProtectedRoute.
4. Lista de usuarios desde API.
5. Mostrar usuario logueado en navbar.
Esqueleto de Código:
AuthContext.jsx:
function login(username) {
// TODO
}
function logout() {
// TODO
}
ProtectedRoute.jsx:
if (!user) {
// TODO: redirigir a /login
}
Login.jsx:
function handleLogin(e) {
e.preventDefault();
// TODO: login + navigate
}
Users.jsx:
useEffect(() => {
// TODO: fetch users
}, []);
UserCard.jsx:
<div>
{/* TODO: mostrar datos */}
</div>
Entrega:
Subir a GitHub con README.