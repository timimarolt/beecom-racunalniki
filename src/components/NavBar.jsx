import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <h2>Navigacija po spletnem mestu</h2>
      <ul>
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Domov
          </NavLink>
        </li>
        <li>
          <NavLink to="/dejavnost" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Podrobnosti dejavnosti
          </NavLink>
        </li>
        <li>
          <NavLink to="/storitve" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Ponudba storitev
          </NavLink>
        </li>
        <li>
          <NavLink to="/informacije" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Praktične informacije
          </NavLink>
        </li>
        <li>
          <NavLink to="/kontakt" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Kontakt
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;