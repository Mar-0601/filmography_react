import {useState, useEffect} from 'react';
function useFetch(url) { //recibimos una url
    const [data, setData] = useState([]);  //guardamos un estado

    useEffect(() => { //realizamos el fetch
        fetch(url)
           .then((respuesta) => respuesta.json())
           .then((datos) => {setData(datos)})
           .catch((error) => {console.log("Error al obtener los datos", error)})
    }), [url]; // [url]: significa que el efecto volverá a ejecutarse si cambia la dirección

    return { data, setData }; //devolvemos los datos. data son los datos recibidos y setData es la función para actualizar los datos
    } export default useFetch;