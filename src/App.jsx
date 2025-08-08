import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductListing from "./components/Productlisting";
import Productlistingtwo from "./components/Productlistingtwo";

function App() {
  return (
    <Router>
      <Header />
      <ProductListing />
      <Productlistingtwo />
      <Footer />
    </Router>
  );
}

export default App;
