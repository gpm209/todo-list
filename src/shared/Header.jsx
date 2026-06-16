import { useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import Navigation from "./Navigation.jsx";
function Header() {
  const { isAuthenticated, logout } = useAuth();
  const [logoutError, setLogoutError] = useState();

  const handleLogout = async () => {
    const result = await logout();
    if (!result.success) {
      setLogoutError(result.error);
    }
  };

  return (
    <header>
      <h1>Todo List</h1>
      <Navigation />
      {logoutError && <p>{logoutError}</p>}
      {isAuthenticated && <button onClick={handleLogout}>Log Out</button>}
    </header>
  );
}

export default Header;
