import logo from "../../assets/my_logo.png"
import { Link, Outlet } from "react-router-dom"
function Home() {
  return (
      <main id="lnd_pge">
          <aside id="lnd_pg_header">
              
              <img src={logo} alt="Logo" />

            <nav>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/events">Events</Link></li>
                <li><Link to="/about">About</Link></li>
              </ul>
              </nav>
              
              <div id="lnd_pg_header_btns">
                  <button className="lnd_pg_btn">Join the Waitlist</button>
              </div>

          </aside>
          <Outlet />
    </main>
  )
}

export default Home