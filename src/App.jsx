
import HomePage from "./HomePage";
import AdminDashboard from "./Components/AdminDashboard";
import AdminGate from "./Components/AdminGate";

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, "");

  if (currentPath === "/admin") {
    return (
      <AdminGate>
        <AdminDashboard />
      </AdminGate>
    );
  }

  return <HomePage />;
}

export default App;
