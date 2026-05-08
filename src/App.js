import { BrowserRouter, Outlet, Routes, Route, Link } from "react-router-dom";

// Home component
function HomePage() {
  return (
    <div className="page-card">
      <h2>Home</h2>
      <p>This is where your landing page would be.</p>
    </div>
  );
}

// About component
function AboutPage() {
  return (
    <div className="page-card">
      <h2>About</h2>
      <p>Details about the website here...</p>
    </div>
  );
}

// Contact component
function ContactPage() {
  return (
    <div className="page-card">
      <h2>Contact</h2>
      <p>This would have the input fields such as email, contact number and so on...</p>
    </div>
  );
}

// NotFound component
function NotFoundPage() {
  return (
    <div className="page-card">
      <h2>404</h2>
      <p>Page Not Found</p>
    </div>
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
        <div className="navbar-inner">
          <div className="logo">ITPS205 Multi Page - Khian Victory D. Calderon</div>

          <div className="navbar-buttons-wrapper">
            {NAVBAR_BUTTONS.map((item, index) => (
              <Link
                key={`${item.label}-${index}`}
                to={item.path}
                className="navbar-button"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <main className="content">
        <Outlet />
      </main>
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