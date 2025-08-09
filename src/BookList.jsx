import libros from './data/libros.json'; // Carga los datos de libros
import { useState } from 'react'; // Hook useState para manejo de estado
import './App.css'; // Importa estilos globales

function getTemaIcon(tema) {
  try {
    return require(`./data/${tema.toLowerCase()}.png`);
  } catch {
    return null;
  }
}

function ListaLibros() {
  const categorias = libros.libros.categorias;

  const [filtroTema, setFiltroTema] = useState('Todos');
  const [filtroTitulo, setFiltroTitulo] = useState('Todos');

  // Lista de temas disponibles (incluye 'Todos')
  const temasDisponibles = ['Todos', ...categorias.map((cat) => cat.nombre)];
  const titulosDisponibles = ['Todos', ...categorias.flatMap((cat) => cat.libros.map((libro) => libro.titulo))];

  const librosFiltrados = categorias
    .filter((cat) => filtroTema === 'Todos' || cat.nombre === filtroTema)
    .flatMap((cat) =>
      cat.libros
        .filter((libro) => filtroTitulo === 'Todos' || libro.titulo === filtroTitulo)
        .map((libro) => ({ ...libro, tema: cat.nombre }))
    );

  return (
    <div>
      {/* Título de la sección */}
      <h2>Biblioteca Interactiva</h2>

      <div>
        {/* Filtro por tema */}
        <label htmlFor="filtro-tema">Filtrar por tema:</label>
        <select
          id="filtro-tema"
          value={filtroTema}
          onChange={(e) => setFiltroTema(e.target.value)}
        >
          {temasDisponibles.map((tema, i) => (
            <option key={i} value={tema}>
              {tema}
            </option>
          ))}
        </select>
      </div>

      <div>
        {/* Filtro por título */}
        <label htmlFor="filtro-titulo">Filtrar por título:</label>
        <select
          id="filtro-titulo"
          value={filtroTitulo}
          onChange={(e) => setFiltroTitulo(e.target.value)}
        >
          {titulosDisponibles.map((titulo, i) => (
            <option key={i} value={titulo}>
              {titulo}
            </option>
          ))}
        </select>
      </div>

      {/* Contenedor de tarjetas de libros */}
      <div className="lista-libros">
        {librosFiltrados.map((libro, index) => (
          <div key={index} className="card-libro">
            {/* Datos del libro */}
            <h3>{libro.titulo}</h3>
            <p>
              <strong>Autor:</strong> {libro.autor}
            </p>
            <p>
              <strong>Editorial:</strong> {libro.editorial}
            </p>
            <p>
              <strong>Edición:</strong> {libro.edicion}
            </p>
            <p>
              <strong>Nivel:</strong> {libro.nivel}
            </p>
            <p>
              <strong>Tema:</strong>{' '}
              {getTemaIcon(libro.tema) ? (
                <img
                  src={getTemaIcon(libro.tema)}
                  alt={libro.tema}
                  style={{ width: '32px', height: '32px', verticalAlign: 'middle' }}
                />
              ) : (
                libro.tema
              )}
            </p>
            <p>
              <strong>¿Por qué leerlo?</strong> {libro.porQue}
            </p>
            {/* Enlace al recurso externo */}
            <a href={libro.linkCompra} target="_blank" rel="noopener noreferrer">
              Ver recurso
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListaLibros;