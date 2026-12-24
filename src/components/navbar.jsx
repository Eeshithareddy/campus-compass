import './navbar.css'
import logo from '../assets/CampusCompassLogo.png'

function navbar(){
    return(
        <>
        <header className="Logo">
        <div className="Logo1">
          <img src={logo} alt="Campus Compass Logo" className="Logo-icon"/>
          <div className="LogoName">
            <h1>Campus Compass</h1>
            <p>Your Campus,Made Simpler</p>
          </div>
        </div> 
        <section className="search-section">
          <input type="text" placeholder="🔍    Search for Campus Services..." className="search-input"/>
        </section>
      </header>
      </>
    )
}

export default navbar