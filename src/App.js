import { BrowserRouter, Outlet, Routes, Route, Link } from "react-router-dom";

// Home component
function HomePage() {
  return (
    <div className="page-card">
      <h2>Home</h2>
      <p>Welcome to the homepage. This is a simple React Router setup.</p>
    </div>
  );
}

// About component
function AboutPage() {
  return (
    <div className="page-card">
      <h2>About</h2>
      <p>This page contains information about the system or project.</p>
    </div>
  );
}

// Contact component
function ContactPage() {
  return (
    <div className="page-card">
      <h2>Contact</h2>
      <p>You can reach us via email or social platforms.</p>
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
          <div className="logo">ITPS202 Multi Page - Khian Victory D. Calderon</div>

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