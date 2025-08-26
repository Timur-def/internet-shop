import { useNavigate } from "react-router-dom";
import "../registrOrLogin/RegistrOrLogin.css";
import { useState } from "react";

export default function Login() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const userCredentials = {
      login: login,
      password: password,
    };

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userCredentials),
        credentials: 'include' //  Отправлять cookie с запросом
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Ошибка: ${response.status} - ${errorData.message}`);
      }

      //const data = await response.json(); // Больше не нужно получать токен

      navigate("/mainPage"); // Перенаправление после успешного входа
    } catch (error) {
      console.error("Ошибка при входе:", error);
      setError(error.message);
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      {error && <div className="error-message">{error}</div>}
      <input
        type="text"
        placeholder="Логин"
        value={login}
        onChange={(e) => setLogin(e.target.value)}
      />
      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Войти</button>
    </form>
  );
}

