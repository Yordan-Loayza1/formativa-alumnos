import React, { useEffect, useState } from 'react';
import api from '../services/api';

const CompleteTarea = () => {
  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    const fetchTareas = async () => {
      // Aqui se obtienen las tareas desde el servidor
      try {
        const response= await api.get('tareas/');   //1
        setTareas(response.data);                   
      } catch (error) {
        console.error(error)
      }
    };
    fetchTareas();
  }, []);

  const toggleEstado = async (id, estadoActual) => {
    try {
      // Aqui se envia la solicitud al servidor para actualizar el estado de la tarea
      await api.patch(`tareas/${id}/`,{estado: !estadoActual,});  //2 lineas

      setTareas((prevTareas) =>
        prevTareas.map((tarea) =>
          tarea.id === id ? { ...tarea, estado: !estadoActual } : tarea
        )
      );
    } catch (error) {
      console.error(error);
      alert('Error al actualizar el estado de la tarea');
    }
  };

  return (
    <div>
      <h3 className="mb-4">Completar Tareas</h3>
      <ul className="list-group">
        {tareas.map((tarea) => (
          <li
            key={tarea.id}
            className={`list-group-item d-flex justify-content-between align-items-center ${
              tarea.estado ? 'text-decoration-line-through' : ''
            }`}
          >
            {tarea.nombre}
            <button
              className="btn btn-sm btn-secondary"
              onClick={() => toggleEstado(tarea.id, tarea.estado)}
            >
              {tarea.estado ? 'Marcar como Pendiente' : 'Completar'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CompleteTarea;
