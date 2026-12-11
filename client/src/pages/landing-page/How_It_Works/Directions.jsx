import { NavLink, Outlet } from 'react-router-dom'
import { BriefcaseBusiness, Ticket } from 'lucide-react'
import '../../../styles/howItWorks.css'

function Directions() {
  return (
    <main id="how_it_works_pg">
      <header id="work_for_who">
        <span className="work_for_who__title">Explore as</span>
        <nav className="work_for_who__links" aria-label="Choose how it works view">
          <NavLink to="/how_it_works" end>
            <BriefcaseBusiness size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Organizer</span>
          </NavLink>
          <NavLink to="/how_it_works/attenders">
            <Ticket size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Attender</span>
          </NavLink>
        </nav>
      </header>
      <Outlet />
    </main>
  )
}
export default Directions