import { createContext } from "react";
import useFetch from "../hooks/useFetch";

export const AppContext = createContext(); //creamos el contexto. Crea el contexto que permitirá compartir información entre componentes

export function AppProvider({children}) { //creamos el provider. Es el componente que porporciona los datos. Children son los componentes que colocaremos dentro del Provider.
    const { data: peliculas, setData: setPeliculas} = useFetch("http://localhost:3000/peliculas"); //utilizamos nuestro Custom Hook. data:peliculas significa que recogemos los datos de la API y los guardamos en la variable peliculas.
    const { data: generos, setData: setGeneros} = useFetch("http://localhost:3000/generos");

    return (
        <AppContext.Provider value = {{ 
            peliculas,
            setPeliculas,
            generos,
            setGeneros
        }}>
            {children}
        </AppContext.Provider>
    )
    //compartimos los estados
}