import { Routes, Route } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";
import Navbar from "./Compnonud/Navbar";
import Home from "./Compnonud/Home";
import BirthCorrection from "./Compnonud/BirthCorrection";
import icon from "./image/icon.png";
function App() {
  return (
    <Routes>
      <Route
        path="/*"
        element={
         <div className="min-h-screen grid grid-rows-[auto_1fr] bg-gradient-to-br from-slate-900 to-slate-700">

  {/* ================= HEADER ================= */}
<header className="header">
  <div className="header-container">

    {/* LEFT */}
    <div className="header-left">
      <img src={icon} alt="logo" />
    </div>

    {/* CENTER */}
    <div className="header-center">
      <p>Email : admin@sssit.info</p>
      <p>Mobile : 9866144861 / 7032703254 / 7032703253</p>
    </div>

    {/* RIGHT */}
    <div className="header-right">
      <FaLinkedinIn className="icon-linkedin" />
      <FaFacebookF className="icon-facebook" />
      <FaTwitter className="icon-twitter" />
      <FaInstagram className="icon-instagram" />
      <FaYoutube className="icon-youtube" />
    </div>

  </div>
</header>


  {/* ================= BODY ================= */}
  <div className="grid grid-cols-12">
    {/* RIGHT NAVBAR (20-25%) */}
    <aside className="col-span-3 sidebar">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg  h-full ">
        <Navbar />
      </div>
    </aside>

    {/* MAIN CONTENT (75-80%) */}
    <main className="col-span-9 main-card ">
      <div className="   min-h-[10vh]">
        <Routes>
          <Route path="home" element={<Home />} />
          <Route path="birthcor" element={<BirthCorrection />} />

        </Routes>
      </div>
    </main>

    

  </div>
</div>
        }
      />
     
    </Routes>
  );
}

export default App;