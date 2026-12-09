import { Route, Routes } from "react-router-dom";
import MainLayout from "@/components/layouts/MainLayout";
import Home from "@/components/pages/Home/Home";
import About from "@/components/pages/About/About";
import Services from "@/components/pages/Services/Services";
import Portfolio from "@/components/pages/Portfolio/Portfolio";
import Testimonials from "@/components/pages/Testimonials/Testimonials";
import Contact from "@/components/pages/Contact/Contact";
import ServiceDetails from "@/components/pages/Home/ServiceDetails";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="about" element={<About />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
        <Route path="/service/:slug" element={<ServiceDetails/>} />
      </Route>
    </Routes>
  );
}
