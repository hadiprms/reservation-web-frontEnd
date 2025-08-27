import './App.css'
import RoleRequestsRouter from './components/admin/roleRequestsPage';
import HotelsRouter from './routers/hotelsRoute'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginRouter from './routers/loginRoute';
import SignupRouter from './routers/signupRoute';

function App() {

  return (
    <>
          <Router>
              <Routes>
                  <Route path="/hotels" element={<HotelsRouter />} />
                  <Route path="/admin/role-requests" element={<RoleRequestsRouter />} />
                  <Route path="/login" element={<LoginRouter />} />
                  <Route path="/signup" element={<SignupRouter />} />
              </Routes>
          </Router>
    </>
  )
}

export default App
