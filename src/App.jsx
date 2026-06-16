import "./App.css";
import { Routes, Route } from "react-router";
import Logon from "./features/Logon.jsx";
import TodosPage from "./features/Todos/TodosPage.jsx";
import Header from "./shared/Header.jsx";
import LoginPage from "./pages/LoginPage.jsx";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route path="/todos" element={<TodosPage></TodosPage>} />
      </Routes>
    </>
  );
}

export default App;
