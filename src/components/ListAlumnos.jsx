import React, { useEffect, useState } from 'react';
import api from '../services/api';

const ListAlumnos = () => {
  const [alumnos, setAlumnos] = useState([]);

  useEffect(() => {
    const fetchAlumnos = async () => {
      // Aqui se obtienen los alumnos y las tareas desde el servidor
      try {
        const respuesta = await api.get('alumnos/')     //1 linea
        
        setAlumnos(respuesta.data);
      } catch (v) {
        alert('error al obtener alumnos')
      }
    };
    fetchAlumnos();
  }, []);

  return (
    <div>
      <h3 className="mb-4">Listado de Alumnos y Tareas</h3>
      <div className="row">
        {alumnos.map((alumno) => (
          <div className="col-md-4 mb-3" key={alumno.rut}>
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{alumno.nombre_completo}</h5>
                <p className="card-text"><strong>RUT:</strong> {alumno.rut}</p>
                <h6>Tareas:</h6>
                <ul>
                  {alumno.tareas.map((tarea) => (
                    <li key={tarea.id}>
                      {tarea.nombre} - {tarea.estado ? 'Completada' : 'Pendiente'}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListAlumnos;
