import { createContext, useState } from "react";
import { categorias as categoriasDB } from "../data/categorias";

const QuiscoContext = createContext();

const Quioscoprovider = ({ children }) => {
  const [categorias, setCategorias] = useState(categoriasDB);
  const [categoriaActual, setCategoriaActual] = useState(categorias[0]);

  const handleClickCategoria =id=>{
    const categoria = categorias.filter(cat =>cat.id===id)[0]
    setCategoriaActual(categoria)    

  }

  return (
    <QuiscoContext.Provider
      value={{
        categorias,
        categoriaActual,
        handleClickCategoria
      }}
    >
      {children}
    </QuiscoContext.Provider>
  );
};

export { Quioscoprovider };

export default QuiscoContext;
