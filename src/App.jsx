import './App.css'
import HotelRouter from './routers/hotelRoute'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

function App() {

  return (
    <>
          <Router>
              <Routes>
                  <Route path="/hotels" element={<HotelRouter />} />
              </Routes>
          </Router>
    </>
  )
}

export default App
