//import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Figuras from './pages/Figuras';
import Resenas from './pages/Resenas';

function App() {
  return (
    <Router>{/* Habilita la navegacion en el proyecto */}
      <Navbar /> {/* Agregando navbar a todas las paginas #e9a04b*/}
      <Routes>
        <Route>
          <Route path='/' element={<Home/>}/>{/* Agregando ruta home */}
          <Route path='/Productos' element={<Figuras/>}/>{/* Agregando ruta a nosotros */}
          <Route path='/Resenas' element={<Resenas/>}/>{/* Agregando ruta a Reseñas */}
        </Route>
      </Routes>
      <Footer/>
    </Router>
    
  );
}

export default App;
