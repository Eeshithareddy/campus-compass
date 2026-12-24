import './Allservice.css'
import Navbar from '../components/navbar.jsx'
import Footer from '../components/footer.jsx'

function Allservice(){
    return(
        <>
        <Navbar />

        <main className="main-content1">
            <div className="AS-title">
                <h1>All Campus Services</h1>
                <p>Explore all the campus services provided
                   by the IIT(ISM) Dhanbad.
                </p>
            </div>
            <div className="ser-btns">
                <button className="ser-btn1">
                    <span className="ser-icon">🎓</span>
                    <div className="ser-con">
                       <h3>Bonafide Certificate</h3>
                       <p>Get a Bonafide certificate</p>
                    </div>
                </button>
                <button className="ser-btn1">
                    <span className="ser-icon">💳</span>
                    <div className="ser-con">
                    <h3>ID Card and Replacemet</h3>
                    <p>Request for new ID if lost</p>
                    </div>
                </button>
                <button className="ser-btn1">
                    <span className="ser-icon">₹</span>
                    <div className="ser-con">
                    <h3>Fee Payment</h3>
                    <p>Pay your college fees</p>
                    </div>
                </button>
                <button className="ser-btn1">
                    <span className="ser-icon">📚</span>
                    <div className="ser-con">
                    <h3>Scholarship Applications</h3>
                    <p>To apply for Scholarships</p>
                    </div>
                </button>
                <button className="ser-btn1">
                    <span className="ser-icon">🏫</span>
                    <div className="ser-con">
                    <h3>Hostel-related Complaints</h3>
                    <p>Register hostel complaints</p>
                    </div>
                </button>
                <button className="ser-btn1">
                    <span className="ser-icon"> 📊</span>
                    <div className="ser-con">
                    <h3>Grade Card</h3>
                    <p>To get the marks sheet and grade</p>
                    </div>
                </button>
            </div>




        </main>

        <Footer />
        </>
    )
}

export default Allservice 