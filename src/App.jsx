import ScrollToTop from './scrollToTop';
import RoleRequestsRouter from './components/admin/roleRequestsPage';
import HotelsRouter from './routers/hotelsRoute'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginRouter from './routers/loginRoute';
import SignupRouter from './routers/signupRoute';
import MainPageRouter from './routers/mainPageRouter';
import ContactRouter from './routers/contactRouter';
import ToursRouter from './routers/toursRoute';
import FAQPageRouter from './routers/faqRouter';
import TermsRouter from './routers/termsRouter';
import PrivacyPilicyRouter from './routers/privacyPolicyRouter';
import ProfileRouter from './routers/profileRouter';
import HotelDetailsRouter from "./routers/hotelDetailsRoute";
import TourDetailsRouter from './routers/tourDetailsRouter';

function App() {

  return (
    <>
          <Router>
            <ScrollToTop/>
              <Routes>
                  <Route path="/profile" element={<ProfileRouter />} />
                  <Route path="/tours" element={<ToursRouter />} />
                  <Route path="/hotels" element={<HotelsRouter />} />
                  <Route path="/admin/role-requests" element={<RoleRequestsRouter />} />
                  <Route path="/login" element={<LoginRouter />} />
                  <Route path="/signup" element={<SignupRouter />} />
                  <Route path="/" element={<MainPageRouter />} />
                  <Route path="/contact" element={<ContactRouter />} />
                  <Route path="/faq" element={<FAQPageRouter />} />
                  <Route path="/terms" element={<TermsRouter />} />
                  <Route path="/privacy-policy" element={<PrivacyPilicyRouter />} />
                  <Route path="/hotels/:id" element={<HotelDetailsRouter />} />
                  <Route path="/tours/:id" element={<TourDetailsRouter />} />
              </Routes>
          </Router>
    </>
  )
}

export default App
