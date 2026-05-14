import { useState } from "react";

function App() {
  const serverUrl = "http://localhost:8000";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  async function registrarUsuario() {
    const response = await fetch(`${serverUrl}/auth/usuarios`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name: fullName,
        username: username,
        password: password,
      }),
    });

    if (response.ok) {
      alert("Usuario creado exitosamente");
      setFullName("");
      setUsername("");
      setPassword("");
    } else {
      alert("Hubo un fallo en la creación del usuario");
    }
  }

  async function login(event: React.SyntheticEvent) {
    event.preventDefault();
    const loginPayload = {
      username: username,
      password: password,
    };

    try {
      const response = await fetch(`${serverUrl}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginPayload),
        credentials: "include",
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("apiToken", `Bearer ${data.body.access_token}`);
        alert("¡Login exitoso!");
      } else {
        alert("Error: " + (data.detail || "Fallo en la autenticación"));
      }
    } catch (e) {
      console.error("Error de conexión:", e);
    } finally {
      setUsername("");
      setPassword("");
    }
  }

  async function getCurrentUser() {
    const accessToken = localStorage.getItem("apiToken") || "";
    const response = await fetch(`${serverUrl}/auth/user/me`, {
      method: "GET",
      credentials: "include",
      headers: {
        Authorization: accessToken,
      },
    });

    console.log(await response.json());
  }

  return (
    <div>
      <h1>Manejo de Usuarios</h1>

      <form onSubmit={login}>
        <input
          type="text"
          placeholder="Nombre Real (Solo registro)"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          type="text"
          placeholder="User Name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div>
          <button type="button" onClick={registrarUsuario}>
            Registrar Usuario
          </button>

          <button type="submit">Login</button>

          <button type="button" onClick={getCurrentUser}>
            Obtener Información (/users/me)
          </button>
        </div>
      </form>
    </div>
  );
}

export default App;
