import React, { useState } from 'react';
import api from '../services/api';

const AddAlumnoForm = () => {
  const [rut, setRut] = useState('');
  const [nombreCompleto, setNombreCompleto] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Aqui se envia la solicitud al servidor para agregar un alumno
        await api.post('alumnos/',{rut, nombre_completo : nombreCompleto})   // 1 sola linea

      alert('Alumno agregado exitosamente');
      setRut('');
      setNombreCompleto('');
    } catch (error) {
      console.error(error);
      alert('Error al agregar alumno');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4">
      <h3 className="mb-4">Agregar Alumno</h3>
      <div className="mb-3">
        <label htmlFor="rut" className="form-label">RUT</label>
        <input
          type="text"
          id="rut"
          className="form-control"
          placeholder="Ingrese el RUT"
          value={rut}
          onChange={(e) => setRut(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="nombreCompleto" className="form-label">Nombre Completo</label>
        <input
          type="text"
          id="nombreCompleto"
          className="form-control"
          placeholder="Ingrese el nombre completo"
          value={nombreCompleto}
          onChange={(e) => setNombreCompleto(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">Agregar</button>
    </form>
  );
};

export default AddAlumnoForm;
