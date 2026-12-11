import { BrowserRouter, Routes, Route } from "react-router-dom";

import MenuLateral from "./components/MenuLateral";

import Dashboard from "./pages/Dashboard";
import Alunos from "./pages/Alunos";
import Professores from "./pages/Professores";
import Turmas from "./pages/Turmas";
import Matriculas from "./pages/Matriculas";

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <MenuLateral />

        <div className="area-principal">
          <header className="cabecalho">
            Sistema de Gestão Escolar
          </header>

          <main className="conteudo">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/alunos" element={<Alunos />} />
              <Route path="/professores" element={<Professores />} />
              <Route path="/turmas" element={<Turmas />} />
              <Route path="/matriculas" element={<Matriculas />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}