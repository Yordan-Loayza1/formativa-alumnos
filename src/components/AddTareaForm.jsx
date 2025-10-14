import React, { useState } from 'react';
import api from '../services/api';

const AddTareaForm = () => {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Aqui se envia la solicitud al servidor para agregar una tarea
      await api.post('tareas/', {nombre, descripcion})      // 1 sola linea
      
      alert('Tarea agregada exitosamente');
      setNombre('');
      setDescripcion('');
    } catch (error) {
      console.error(error);
      alert('Error al agregar tarea');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4">
      <h3 className="mb-4">Agregar Tarea</h3>
      <div className="mb-3">
        <label htmlFor="nombre" className="form-label">Nombre</label>
        <input
          type="text"
          id="nombre"
          className="form-control"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="descripcion" className="form-label">Descripción</label>
        <textarea
          id="descripcion"
          className="form-control"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">Agregar</button>
    </form>
  );
};

export default AddTareaForm;
