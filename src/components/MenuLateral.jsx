import { NavLink } from "react-router-dom";

export default function MenuLateral() {
  return (
    <aside className="menu-lateral">
      <h2>Gestão Escolar</h2>

      <nav>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/alunos">Alunos</NavLink>
        <NavLink to="/professores">Professores</NavLink>
        <NavLink to="/turmas">Turmas</NavLink>
        <NavLink to="/matriculas">Matrículas</NavLink>
      </nav>
    </aside>
  );
}