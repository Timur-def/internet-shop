import { useNavigate } from "react-router-dom";
import "../registrOrLogin/RegistrOrLogin.css";
import { useState } from "react";

export default function Registr() {
  const [fullname, setFullname] = useState("");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const userForm = {
      fullname: fullname,
      login: login,
      password: password,
    };

    try {
      const response = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userForm),
        credentials: "include", //  Отправлять cookie с запросом
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Ошибка: ${response.status} - ${errorData.message}`);
      }

      //const data = await response.json(); // Не используем JWT
      navigate("/mainPage"); // После успешной регистрации перенаправляем на страницу входа
    } catch (error) {
      console.error("Error adding product:", error);
      setError(error.message);
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      {error && <div className="error-message">{error}</div>}
      <input
        type="text"
        placeholder="Фамилия и имя"
        value={fullname}
        onChange={(e) => setFullname(e.target.value)}
      />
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
      <button type="submit">Зарегистрироваться</button>
    </form>
  );
}
