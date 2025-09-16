import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./view/components/Layout";
import Home from "./view/pages/Home";
import Gallery from "./view/pages/Gallery";
import About from "./view/pages/About";
import Contact from "./view/pages/Contact";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
