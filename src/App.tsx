import { Outlet } from "react-router-dom";
import "./App.scss";
import Header from "./components/header";
import Navigation from "./components/navigation";

function App() {
  return (
    <div className="App">
      <header>
        <Header />
      </header>
      <div className="flex-container">
        <aside style={{ height: "90vh" }}>{<Navigation />}</aside>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default App;
