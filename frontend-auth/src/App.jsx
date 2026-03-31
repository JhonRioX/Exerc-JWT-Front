import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Adm from "./pages/Adm";
import Contatos from "./pages/Contatos";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
    <div className="app-container">
      <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/adm" element={<Adm/>}/>
          <Route path="/contatos" element={<Contatos/>}/>
        </Routes>
      <Footer/>
    </div>
    </BrowserRouter>
  );
}

export default App;