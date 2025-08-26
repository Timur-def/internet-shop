import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch("http://localhost:5000/api/auth/user", {
          credentials: 'include'
        });

        if (!response.ok) {
          if (response.status === 401) {
            navigate("/");
            return;
          }
          const errorData = await response.json();
          throw new Error(`Ошибка: ${response.status} - ${errorData.message}`);
        }

        const userData = await response.json();
        setUser(userData);
      } catch (err) {
        console.error("Ошибка при получении профиля:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/logout", {
        credentials: 'include'
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Ошибка: ${response.status} - ${errorData.message}`);
      }

      navigate("/login");
    } catch (err) {
      console.error("Ошибка при выходе:", err);
      setError(err.message);
    }
  };

  if (loading) {
    return <div>Загрузка...</div>;
  }

  if (error) {
    return <div>Ошибка: {error}</div>;
  }

  if (!user) {
    return <div>Пользователь не найден</div>;
  }

  return (
    <div>
      <h1>Профиль</h1>
      <p>Логин: {user.login}</p>
      <p>Имя: {user.fullname}</p>
      {user.isAdmin && <p>Роль: Администратор</p>} {/* Отображаем роль администратора только для администратора */}
      <button onClick={handleLogout}>Выйти</button>
    </div>
  );
}
