import { Link } from "react-router-dom";
import "./RegistrOrLogin.css";
import { useState } from "react";
import Login from "../components/Login";
import Registr from "../components/Registr";

export default function RegistrOrLogin() {
  const [pageNow, setPageNow] = useState("login");
  return (
    <div>
      <div onClick={() => setPageNow("login")}>Войти</div>
      <div onClick={() => setPageNow("registr")}>Зарегестрироваться</div>
      {pageNow == "login" && <Login />}
      {pageNow == "registr" && <Registr />}
    </div>
  );
}
