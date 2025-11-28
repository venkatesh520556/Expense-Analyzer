import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
// import GlobalParticles from "./components/GlobalParticles";

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">

      {/* Animation Behind Everything */}
      {/* <GlobalParticles /> */}

      {/* App UI */}
      <div className="relative z-10">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
          </Routes>
        </BrowserRouter>
      </div>

    </div>
  );
}
