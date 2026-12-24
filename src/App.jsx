import './App.css'
import logo from './assets/CampusCompassLogo.png'

function App() {
  return (
    <>
    <div className="app">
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


    <main className="main-content">
      <div className="service-title">
        <h2 className="popular">Popular Services</h2>
        <button className="view">View All➝</button>
      </div>
      <div className="service-btns">
        <button className="ser-btn">
          <span className="ser-logo">📚</span>
          <p>Bonafide Certificates</p>
          <p>❯</p>
        </button>
        <button className="ser-btn">
          <span className="ser-logo">₹</span>
          <p>Fee Payment</p>
          <p>❯</p>
        </button>
        <button className="ser-btn">
          <span className="ser-logo">🎓</span>
          <p>Scholarship Applications</p>
          <p>❯</p>
        </button>
      </div>


      <div className="Category-title">Browse by Category</div>
      <div className="Category-btns">
        <button className="cat-btn">
          <span className="cat-logo">🎓</span>
          <p className="cat-name">Certificates and Grades</p>
        </button>
        <button className="cat-btn">
          <span className="cat-logo">💳</span>
          <p className="cat-name">ID Card and Replacement</p>
        </button>
        <button className="cat-btn">
          <span className="cat-logo">₹</span>
          <p className="cat-name">Fees and Scholarships</p>
        </button>
        <button className="cat-btn">
          <span className="cat-logo">🏫</span>
          <p className="cat-name">Hostel and complaints</p>
        </button>
      </div>     
    </main>


    <footer className="bottom">
      <div className="nav-item-active">
        <span>⌂</span>
        <p>Home</p>
      </div>
      <div className="nav-item">
        <span> ⊞</span>
        <p>View All</p>
      </div>
      <div className="nav-item">
        <span>☐≣</span>
        <p>Checklist</p>
      </div>
    </footer>
    </div>
    </>
  )
}

export default App
name