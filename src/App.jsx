import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import OurCafe from "./pages/OurCafe";
import OurCoffee from "./pages/OurCoffee";
import ProductDetails from "./pages/ProductDetails";
import OurStory from "./pages/OurStory";
import CoffeeJournal from "./pages/CoffeeJournal";
import JournalArticle from "./pages/JournalArticle";
import Contact from "./pages/Contact";
import ComingSoon from "./pages/ComingSoon";

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={<Home />} />
            <Route path="our-cafe" element={<OurCafe />} />
            <Route path="our-coffee" element={<OurCoffee />} />
            <Route path="our-coffee/:productSlug" element={<ProductDetails />} />
            <Route path="our-story" element={<OurStory />} />
            <Route path="journal" element={<CoffeeJournal />} />
            <Route path="journal/:articleSlug" element={<JournalArticle />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<ComingSoon />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
