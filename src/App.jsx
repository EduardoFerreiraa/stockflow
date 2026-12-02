import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ProdutosPage from "./pages/ProdutosPage";
import Cadastro from "./pages/Cadastro";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/produtos" element={<ProdutosPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
