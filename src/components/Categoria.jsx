import useQuisco from "../hooks/useQuiosco";
export const Categoria = ({ categoria }) => {
  const { handleClickCategoria, categoriaActual } = useQuisco();
  const { icono, id, nombre } = categoria;

  return (
    <div
      className={`${
        categoriaActual.id === id ? "bg-amber-400" : "bg-white"
      } flex items-center gap-4 border  p-3 hover:bg-amber-400 cursor-pointer`}
    >
      <button
        className="flex text-lg font-bold cursor-pointer truncate w-full text-justify "
        type="button"
        onClick={() => handleClickCategoria(id)}
      >
        <img
          className="w-12"
          src={`/img/icono_${icono}.svg`}
          alt="Imagen-icono"
        />
        <p className="px-2">{nombre}</p>
      </button>
    </div>
  );
};
