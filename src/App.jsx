import { BrowserRouter, Routes, Route} from "react-router";
import Landind from "./pages/Landind";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Landind />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App