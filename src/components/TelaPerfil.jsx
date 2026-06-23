import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Camera,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
} from "lucide-react";

import logo from "../assets/logo.png";
import "./TelaPerfil.css";
import {
  alterarSenhaUsuario,
  atualizarUsuario,
  carregarUsuarioAtivo,
} from "../utils/auth";

const perfilPadrao = {
  nome: "Convidado",
  email: "usuario@email.com",
  telefone: "(21) 99999-9999",
  endereco: "Rua Ibituruna, 108 - Tijuca, RJ",
  foto: "",
};

const carregarPerfil = () => {
  const usuarioAtivo = carregarUsuarioAtivo();
  return usuarioAtivo
    ? {
        ...perfilPadrao,
        ...usuarioAtivo,
        telefone: usuarioAtivo.telefone || usuarioAtivo.celular || perfilPadrao.telefone,
      }
    : perfilPadrao;
};

export default function TelaPerfil() {
  const navigate = useNavigate();
  const [perfil, setPerfil] = useState(carregarPerfil);
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [tipoMensagem, setTipoMensagem] = useState("sucesso");

  useEffect(() => {
    if (!carregarUsuarioAtivo()) {
      navigate("/autenticacao");
    }
  }, [navigate]);

  const atualizarCampo = (campo, valor) => {
    setPerfil((perfilAtual) => ({
      ...perfilAtual,
      [campo]: valor,
    }));
  };

  const trocarFoto = (event) => {
    const arquivo = event.target.files?.[0];

    if (!arquivo) {
      return;
    }

    const leitor = new FileReader();
    leitor.onload = () => {
      atualizarCampo("foto", leitor.result);
      setMensagem("Foto atualizada.");
      setTipoMensagem("sucesso");
    };
    leitor.readAsDataURL(arquivo);
  };

  const salvarPerfil = (event) => {
    event.preventDefault();
    const resultado = atualizarUsuario({
      nome: perfil.nome,
      email: perfil.email,
      telefone: perfil.telefone,
      celular: perfil.telefone,
      endereco: perfil.endereco,
      foto: perfil.foto,
    });

    if (!resultado.sucesso) {
      setMensagem(resultado.mensagem);
      setTipoMensagem("erro");
      return;
    }

    setPerfil({ ...perfilPadrao, ...resultado.usuario });
    setMensagem("Perfil salvo com sucesso.");
    setTipoMensagem("sucesso");
  };

  const alterarSenha = (event) => {
    event.preventDefault();

    if (!senhaAtual || !novaSenha || !confirmarSenha) {
      setMensagem("Preencha todos os campos de senha.");
      setTipoMensagem("erro");
      return;
    }

    if (novaSenha !== confirmarSenha) {
      setMensagem("A nova senha e a confirmacao precisam ser iguais.");
      setTipoMensagem("erro");
      return;
    }

    const resultado = alterarSenhaUsuario({ senhaAtual, novaSenha });

    if (!resultado.sucesso) {
      setMensagem(resultado.mensagem);
      setTipoMensagem("erro");
      return;
    }

    setSenhaAtual("");
    setNovaSenha("");
    setConfirmarSenha("");
    setMensagem(resultado.mensagem);
    setTipoMensagem("sucesso");
  };

  return (
    <div className="perfilPage">
      <div className="perfilContainer">
        <header className="perfilTopo">
          <button
            className="perfilVoltar"
            onClick={() => navigate("/cardapio")}
            aria-label="Voltar"
          >
            <ArrowLeft size={20} />
          </button>

          <img src={logo} alt="Luma Coffee" className="perfilLogo" />

          <div className="perfilResumo">
            <div className="perfilFotoBox">
              <img
                src={perfil.foto || logo}
                alt="Foto de perfil"
                className="perfilFoto"
              />

              <label className="perfilFotoBotao" aria-label="Trocar foto">
                <Camera size={16} />
                <input type="file" accept="image/*" onChange={trocarFoto} />
              </label>
            </div>

            <div>
              <p className="perfilBoasVindas">Minha conta</p>
              <h1>{perfil.nome || "Convidado"}</h1>
              <span>{perfil.email}</span>
            </div>
          </div>
        </header>

        {mensagem && (
          <p className={`perfilMensagem perfilMensagem-${tipoMensagem}`}>
            {mensagem}
          </p>
        )}

        <main className="perfilConteudo">
          <section className="perfilSecao">
            <div className="perfilSecaoTitulo">
              <User size={18} />
              <h2>Dados pessoais</h2>
            </div>

            <form className="perfilForm" onSubmit={salvarPerfil}>
              <label className="perfilCampo">
                <span>Nome</span>
                <div>
                  <User size={16} />
                  <input
                    type="text"
                    value={perfil.nome}
                    onChange={(event) => atualizarCampo("nome", event.target.value)}
                  />
                </div>
              </label>

              <label className="perfilCampo">
                <span>E-mail</span>
                <div>
                  <Mail size={16} />
                  <input
                    type="email"
                    value={perfil.email}
                    onChange={(event) => atualizarCampo("email", event.target.value)}
                  />
                </div>
              </label>

              <label className="perfilCampo">
                <span>Telefone</span>
                <div>
                  <Phone size={16} />
                  <input
                    type="text"
                    value={perfil.telefone}
                    onChange={(event) => atualizarCampo("telefone", event.target.value)}
                  />
                </div>
              </label>

              <label className="perfilCampo">
                <span>Endereco</span>
                <div>
                  <MapPin size={16} />
                  <input
                    type="text"
                    value={perfil.endereco}
                    onChange={(event) => atualizarCampo("endereco", event.target.value)}
                  />
                </div>
              </label>

              <button className="perfilBotaoPrincipal" type="submit">
                Salvar alteracoes
              </button>
            </form>
          </section>

          <section className="perfilSecao">
            <div className="perfilSecaoTitulo">
              <Lock size={18} />
              <h2>Seguranca</h2>
            </div>

            <form className="perfilForm" onSubmit={alterarSenha}>
              <label className="perfilCampo">
                <span>Senha atual</span>
                <div>
                  <Lock size={16} />
                  <input
                    type="password"
                    value={senhaAtual}
                    onChange={(event) => setSenhaAtual(event.target.value)}
                  />
                </div>
              </label>

              <label className="perfilCampo">
                <span>Nova senha</span>
                <div>
                  <Lock size={16} />
                  <input
                    type="password"
                    value={novaSenha}
                    onChange={(event) => setNovaSenha(event.target.value)}
                  />
                </div>
              </label>

              <label className="perfilCampo">
                <span>Confirmar senha</span>
                <div>
                  <Lock size={16} />
                  <input
                    type="password"
                    value={confirmarSenha}
                    onChange={(event) => setConfirmarSenha(event.target.value)}
                  />
                </div>
              </label>

              <button className="perfilBotaoSecundario" type="submit">
                Alterar senha
              </button>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
}
