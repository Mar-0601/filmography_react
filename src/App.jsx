import {useState, useEffect} from 'react'
import './App.css'

function App() {
  const [peliculas, setPeliculas] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [anyo, setAnyo] = useState("");
  const [generosSeleccionados, setGenerosSeleccionados] = useState([]);
  const [generos, setGeneros] = useState([]);
  const [nuevoGenero, setNuevoGenero] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [poster, setPoster] = useState("");
  const [busqueda, setBusqueda] = useState("")

  useEffect(() => {

  fetch("http://localhost:3000/peliculas")
    .then((respuesta) => {
      return respuesta.json();
    })
    .then((datos) => {
      setPeliculas(datos);
    });
  fetch("http://localhost:3000/generos")
    .then((respuesta) => {
      return respuesta.json();
    })
    .then((datos) => {
      setGeneros(datos);
    })

}, []);

function crearPelicula(e) {
  e.preventDefault();

  if (idEditar === null) {
    const nuevaPelicula = {
    title: titulo,
    year: Number(anyo),
    genre: generosSeleccionados,
    poster: poster
  };

  fetch("http://localhost:3000/peliculas", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(nuevaPelicula)
})
.then((respuesta) => respuesta.json())
.then((peliculaGuardada) => {
  setPeliculas([...peliculas, peliculaGuardada]);

setTitulo("");
setAnyo("");
setGenerosSeleccionados([]);
setPoster("");
})

} else {
  const peliculaEditada = {
    title: titulo,
    year: Number(anyo),
    genre: generosSeleccionados,
    poster: poster
  };
  fetch("http://localhost:3000/peliculas/" + idEditar, {
  method: "PUT",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(peliculaEditada)
})
.then((respuesta) => respuesta.json())
.then((peliculaActualizada) => {
  setPeliculas(peliculas.map((pelicula) =>
    pelicula.id === idEditar ? peliculaActualizada : pelicula
  ));
  setTitulo("");
  setAnyo("");
  setGenero("");
  setPoster("");
  setIdEditar(null);
});
}
}



function borrarPelicula(id) {

  fetch("http://localhost:3000/peliculas/" + id, {
    method: "DELETE"
  })
  .then(() => {
    setPeliculas(peliculas.filter((pelicula) => {
    return pelicula.id !== id;
    }))
  });

}

function crearGenero(e) {
  e.preventDefault();
  if(nuevoGenero.trim === ""){
    return;
  }
  fetch("http://localhost:3000/generos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name: nuevoGenero })
  })
  .then((respuesta) => respuesta.json())
  .then((generoGuardado) => {
    setGeneros([...generos, generoGuardado]);
    setNuevoGenero("");
  })
}

function borrarGenero(id){
  fetch("http://localhost:3000/generos/" + id, {
    method: "DELETE"
  })
  .then(() => {
    setGeneros(generos.filter((genero) => {
    return genero.id !== id;
    }))
  });
}

function seleccionarGenero(genero) {
  if(generosSeleccionados.includes(genero)){
    setGenerosSeleccionados(generosSeleccionados.filter((g) => g !== genero))
  }else{
    setGenerosSeleccionados([...generosSeleccionados, genero])
  }
}

function editarPelicula(pelicula) {

  setIdEditar(pelicula.id);
  setTitulo(pelicula.title);
  setAnyo(pelicula.year);
  setGenero(pelicula.genre);
  setPoster(pelicula.poster)

} 

const peliculasFiltradas = peliculas.filter((pelicula) => 
  pelicula.title.toLowerCase().includes(busqueda.toLowerCase())
);

  return (
    <div className="app">
      <h1 className="titulo-principal">Gestión de películas</h1>
      <p className="subtitulo">Mi aplicación de películas con React</p>

      <form onSubmit={crearPelicula} className="formulario">
       <input className="campo"
         type="text"
         placeholder="Título"
         value={titulo}
         onChange={(e) => setTitulo(e.target.value)}
       />

       <input className="campo"
         type="number"
         placeholder="Año"
         value={anyo}
         onChange={(e) => setAnyo(e.target.value)}
       />

       <div className="generos">
         {generos.map((g) => (
           <button
             type="button"
             key={g.id}
             className={generosSeleccionados.includes(g.name) ? "seleccionado" : ""}
             onClick={() => seleccionarGenero(g.name)}
            >
           {g.name}
           </button>
         ))}
       </div>

       <input className="campo"
         type="text"
         placeholder="URL de la portada"
         value={poster}
         onChange={(e) => setPoster(e.target.value)}
       />

       <input className="campo"
          type="text"
          placeholder="Buscar película"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
       />    

       <button type="submit" className="boton-crear"> {idEditar === null ? "Crear película" : "Guardar cambios"} </button>
     </form>

     <h1 className="titulo-principal">Géneros disponibles</h1>
     
      <div className="generosDisponibles">
  {generos.map((g) => (
    <div className="generoItem" key={g.id}>
      <span>{g.name}</span>
      <button
        type="button"
        onClick={() => borrarGenero(g.id)}
      >
        Eliminar
      </button>
    </div>
  ))}
</div>
     

    <div className="galeria">
      
      {peliculasFiltradas.length === 0 
      ? <p className="mensaje=">No se han encontrado películas</p>
      : peliculasFiltradas.map((pelicula) => (
       (<div key={pelicula.id} className="tarjeta">
          <h1 className="titulo-pelicula">{pelicula.title}</h1>
          <p className="info-pelicula">{pelicula.year}</p> 
          <p className="info-pelicula">
            {Array.isArray(pelicula.genre)
            ? pelicula.genre.join(", ")
            : pelicula.genre}
         </p>
          <img className="portada" src={pelicula.poster} alt={pelicula.title} width="150"/>
          <button onClick={() => borrarPelicula(pelicula.id)}>Borrar</button>
          <button onClick={() => editarPelicula(pelicula)}>Editar</button>
        </div>
       )))}
   </div>
      
    </div>
  )
}



export default App
