import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./index.css";

import HomePage from "./components/home/HomePage";
import DealsSlider from "./components/deals/DealsSlider"; 
import DealDetail from "./components/deals/DealDetail";
import ServiceListing from "./components/service/ServiceListing";
import ServiceDetail from "./components/service/ServiceDetail";
import Faq from "./components/home/Faq"; 
import CareerPage from "./components/home/Career";
import TermsAndConditions from "./components/home/TermsandConditions";
import HelpAndSupport from "./components/home/HelpandSupport";
import PrivacyPolicy from "./components/home/PrivacyPolicy";
import Aboutus from "./components/home/Aboutus";
import Layout from "./components/utils/Layout";
import ScrollToTop from "./components/ScrollToTop"; 

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="deals" element={<DealsSlider />} />
          <Route path="deals/:id" element={<DealDetail />} />
          <Route path="service" element={<ServiceListing />} />
          <Route path="service/:id" element={<ServiceDetail />} />
          <Route path="faq" element={<Faq />} />
          <Route path="careers" element={<CareerPage />} />
          <Route path="tnc" element={<TermsAndConditions />} />
          <Route path="help" element={<HelpAndSupport />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="about" element={<Aboutus />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App; 