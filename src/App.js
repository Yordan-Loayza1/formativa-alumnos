import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AddTareaForm from './components/AddTareaForm';
import AddAlumnoForm from './components/AddAlumnoForm';
import AddTareaToAlumnoForm from './components/AddTareaToAlumnoForm';
import ListAlumnos from './components/ListAlumnos';
import CompleteTarea from './components/CompleteTarea';

const App = () => {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Gestión de Alumnos</Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className=" navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" to="/agregar-tarea">Agregar Tarea</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/agregar-alumno">Agregar Alumno</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/asignar-tareas">Asignar Tareas</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/listado-alumnos">Listado de Alumnos</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/completar-tareas">Completar Tareas</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<h1>Bienvenido a la Gestión de Alumnos y Tareas</h1>} />
          <Route path="/agregar-tarea" element={<AddTareaForm />} />
          <Route path="/agregar-alumno" element={<AddAlumnoForm />} />
          <Route path="/asignar-tareas" element={<AddTareaToAlumnoForm />} />
          <Route path="/listado-alumnos" element={<ListAlumnos />} />
          <Route path="/completar-tareas" element={<CompleteTarea />} />
          <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
