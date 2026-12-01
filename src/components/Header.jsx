function Header({ titulo, descricao, aoClicarNovo, busca, aoBuscar }) {
  return (
    <header className="w-full m-auto flex justify-between items-center py-6 px-10 shrink-0">
      <div>
        <h1 className="text-[1.8em] font-semibold">{titulo}</h1>
        <p className="text-gray-500">{descricao}</p>
      </div>

      <div className="flex gap-3">
        <input
          className="w-80  border border-gray-300 py-2 px-5 rounded-lg outline-none transition-all duration-200 focus:border-gray-600 hover:bg-[#F1F5F9] hover:border-[#94A3B8]"
          type="search"
          placeholder="Buscar por nome ou SKU..."
          value={busca}
          onChange={aoBuscar}
        />
        <button
          onClick={aoClicarNovo}
          className="cursor-pointer text-white font-semibold bg-blue-600 py-2 px-5 rounded-lg transition-all duration-300 hover:bg-[#2B54D5]"
        >
          + Novo produto
        </button>
      </div>
    </header>
  );
}

export default Header;
