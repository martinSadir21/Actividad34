
// TODO: Importar BrowserRouter, Routes, Route, etc.
// TODO: Importar los componentes de pages/
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Receta from './pages/Receta';
import Contacto from './pages/Contacto';

function Layout() {
  return (
    <div className="App">
      {/* Agregar la Navbar como componente persistente] */}
      <Navbar />

      <main style={{ padding: 16 }}>
        {/* Implementar rutas anidadas]: aquí se montan las hijas */}
        <Outlet />
      </main>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <h1>🍽️ Recetario Digital</h1>
      <p>Implementar React Router aquí</p>
      <p><em>Nota: Los componentes están organizados en la carpeta pages/</em></p>
      
    <Routes>
      <Route path="/" element={<Layout />}>
      <Route index element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<Home />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="/receta/:id" element={<Receta />} />
    </Route>
</Routes>
    </div>
  );
}

export default App;
