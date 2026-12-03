import { Link } from "react-router-dom";

function Login() {
  const inputs =
    "bg-[#FFFFFF] text-[#475569] border border-[#9AA9C3] p-3 rounded-xl outline-none transition-all duration-200 focus:border-gray-600 hover:bg-[#F1F5F9] hover:border-[#94A3B8]";

  return (
    <div className="flex items-center h-screen">
      <div className="flex relative w-1/2 h-full bg-[#0E1A2F]">
        <img
          className="w-full h-full object-contain"
          src="../src/assets/painel-login.png"
          alt="Caixas de estoque"
        />
      </div>
      <div className="absolute bottom-[10%] left-[7%] w-[30%]">
        <h1 className="text-white font-black leading-[1.15]  text-[clamp(1.25rem,1.875vw,2.25rem)]">
          Seu estoque sob controle, em um só lugar.
        </h1>
        <p className="w-[90%] text-[#849bbb] mt-5 text-[clamp(0.8125rem,0.885vw,1.0625rem)]">
          Acompanhe produtos, receba alertas de reposição e decida com base em
          dados atualizados.
        </p>
      </div>
      <div className="flex flex-col justify-center items-center relative w-1/2 h-screen px-10">
        <div className="absolute top-8 right-8 w-full px-5">
          <p className="text-right text-[#475569]">
            Não tem uma conta?{" "}
            <Link
              to="/cadastro"
              className="text-[#2F5BE8] font-bold hover:underline"
            >
              Criar conta
            </Link>
          </p>
        </div>
        <div className="w-115">
          <h1 className="font-black text-4xl text-[#0F172A]">
            Bem-vindo de volta
          </h1>
          <p className="mt-3 text-[#475569]">
            Entre na sua conta para gerenciar o estoque.
          </p>

          <form className="flex flex-col w-full mt-6 gap-1">
            <label className="text-[#334155] font-bold mt-5" htmlFor="email">
              Email
            </label>
            <input
              className={inputs}
              type="email"
              id="email"
              placeholder="voce@empresa.com"
            />

            <label className="text-[#334155] font-bold mt-5" htmlFor="senha">
              Senha
            </label>
            <input
              className={inputs}
              type="password"
              id="senha"
              placeholder="Crie uma senha"
            />

            <div className="flex justify-between items-center gap-10 mt-4">
              <div className="flex items-center gap-2">
                <input type="checkbox" />
                <p className="text-[16px]">Manter conectado</p>
              </div>

              <div>
                <p className="text-[#2F5BE8]">Esqueci a minha senha</p>
              </div>
            </div>

            <button
              className="cursor-pointer bg-[#2F5BE8] text-white p-4 mt-5 rounded-xl transition-all duration-200 font-black hover:bg-[#2447b8]"
              type="submit"
            >
              Entrar ➔
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
