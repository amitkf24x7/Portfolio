import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

import MouseGlow from "./components/MouseGlow";

function App() {
  return (
    <div className="bg-slate-950 text-white">
      <MouseGlow />
      <Navbar />

      <main>
        <Home />
      </main>

      <Footer />
    </div>
  );
}

export default App;