import { Link, NavLink } from 'react-router-dom'
import './Header.css'

// Note pour l'étudiant : Ce composant Header contient la structure de base.
// Dans le chapitre 1, vous remplacerez les balises <a> par des composants <Link> de React Router.

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-logo">Shiny</h1>
        <nav className="nav">
          <NavLink to="/" end="" className="nav-link">Dashboard</NavLink>
          <NavLink to="/projects" className="nav-link">Projets</NavLink>
          <NavLink to="/employees" className="nav-link">Équipe</NavLink>
          <NavLink to="/about" className="nav-link">À propos</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
