import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/DashBoard';
import CreateTrip from './pages/CreateTrip';
import TripDetails from './pages/TripDetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/create-trip' element={<CreateTrip />} />
        <Route path='/trip/:id' element={<TripDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;