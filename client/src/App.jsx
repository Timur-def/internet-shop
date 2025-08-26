import { Route, Routes, Link } from "react-router-dom";
import RegistrOrLogin from "./pages/registrOrLogin/RegistrOrLogin";
import AddProductForm from "./pages/addProduct/AddProductForm";
import MainPage from "./pages/mainPage/MainPage";
import Profile from "./pages/profile/Profile";
import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="linksBtn">
        <Link to={"/profile"}>
        Профиль
        </Link>
      </div>
      <Routes>
        <Route path="/" element={<RegistrOrLogin />} />
        <Route path="/mainPage" element={<MainPage />} />
        <Route path="/addProductForm" element={<AddProductForm />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}

export default App;

