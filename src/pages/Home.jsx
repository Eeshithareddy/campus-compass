import './Home.css'
import Navbar from '../components/navbar.jsx'
import Footer from '../components/footer.jsx'
import { Link } from 'react-router-dom'

function Home(){
  return (
    <>
    <div className="app">

    <Navbar />

    <main className="main-content">
      <div className="service-title">
        <h2 className="popular">Popular Services</h2>
        <Link to="/services" className="view">View All ➝</Link>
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

    <Footer />
    </div>
    </>
  )
}

export default Home