import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AddTareaToAlumnoForm = () => {
  const [alumnos, setAlumnos] = useState([]);
  const [tareas, setTareas] = useState([]);
  const [selectedAlumno, setSelectedAlumno] = useState('');
  const [selectedTareas, setSelectedTareas] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      // Aqui se obtienen los alumnos y las tareas desde el servidor
      const alumnosResponse = await api.get('alumnos/');      //1
      const tareasResponse = await api.get('tareas/');        //2
      setAlumnos(alumnosResponse.data);
      setTareas(tareasResponse.data);
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Aqui se envia la solicitud al servidor para asignar las tareas al alumno
      await api.patch(`alumnos/${selectedAlumno}/`,{tareas: selectedTareas});   //3 lineas

      alert('Tareas asignadas exitosamente');
      setSelectedAlumno('');
      setSelectedTareas([]);
    } catch (error) {
      console.error(error);
      alert('Error al asignar tareas');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4">
      <h3 className="mb-4">Asignar Tareas a Alumno</h3>
      <div className="mb-3">
        <label htmlFor="alumno" className="form-label">Seleccionar Alumno</label>
        <select
          id="alumno"
          className="form-select"
          value={selectedAlumno}
          onChange={(e) => setSelectedAlumno(e.target.value)}
          required
        >
          <option value="">Seleccionar</option>
          {alumnos.map((alumno) => (
            <option key={alumno.rut} value={alumno.rut}>
              {alumno.nombre_completo}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-3">
        <label htmlFor="tareas" className="form-label">Seleccionar Tareas</label>
        <select
          id="tareas"
          className="form-select"
          multiple
          value={selectedTareas}
          onChange={(e) => setSelectedTareas(Array.from(e.target.selectedOptions, (o) => o.value))}
          required
        >
          {tareas.map((tarea) => (
            <option key={tarea.id} value={tarea.id}>
              {tarea.nombre}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn btn-primary">Asignar</button>
    </form>
  );
};

export default AddTareaToAlumnoForm;
