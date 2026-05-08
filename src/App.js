import { BrowserRouter, Outlet, Routes, Route, Link } from "react-router-dom";

// Home component
function HomePage() {
  return (
    <>
      <h3>Home Page</h3>
    </>
  );
}

// About component
function AboutPage() {
  return (
    <>
      <h3>About Page</h3>
    </>
  );
}

// Contact component
function ContactPage() {
  return (
    <>
      <h3>Contact Page</h3>
    </>
  );
}

// NotFound component
function NotFoundPage() {
  return (
    <>
      <h3>Page Not Found</h3>
    </>
  );
}

// Layout wrapper
function DefaultLayout() {

  const NAVBAR_BUTTONS = [
    {
      label: "Home",
      path: "/"
    },
    {
      label: "About",
      path: "/about"
    },
    {
      label: "Contact",
      path: "/contact"
    }
  ];

  return (
    <>
      <nav className="navbar">
        <div className="navbar-buttons-wrapper">
          {NAVBAR_BUTTONS.map((item, index) => (
            <Link
              key={`${item.label}-${index}`}
              to={item.path}
              className="navbar-button"
            >{item.label}</Link>
          ))}
        </div>
      </nav>

      <div className="content">
        
        <div>

          <p className="text-center">ITPS205 Finals Hands On Quiz 3</p>
          <p className="text-center">by Khian Victory D. Calderon</p>
          <p className="text-center">BSIT - 2A</p>

          <hr/>

          <div className="text-center">
            <Outlet/>
          </div>

        </div>

      </div>
    </>
  );
}

// -----------------------------

export default function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DefaultLayout/>}>
          <Route index element={<HomePage/>}></Route>
          <Route path="/about" element={<AboutPage/>}></Route>
          <Route path="/contact" element={<ContactPage/>}></Route>
          <Route path="*" element={<NotFoundPage/>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}