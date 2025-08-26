import './App.css'
import RoleRequestsRouter from './components/admin/roleRequestsPage';
import HotelsRouter from './routers/hotelsRoute'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

function App() {

  return (
    <>
          <Router>
              <Routes>
                  <Route path="/hotels" element={<HotelsRouter />} />
                  <Route path="/admin/role-requests" element={<RoleRequestsRouter />} />
              </Routes>
          </Router>
    </>
  )
}

export default App
