import React, { useState } from "react";
import { AlertCircle, ArrowLeft, CheckCircle, Grid, Lock, Mail, Smartphone, User, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

import logoImg from "../assets/logo.png";
import curvaTelaInicial from "../assets/curvaTelaInicial.png";
import {
  autenticarUsuario,
  cadastrarUsuario,
  carregarUsuarios,
  redefinirSenhaPorEmail,
} from "../utils/auth";

export default function Autenticacao() {
  const navigate = useNavigate();
  const [telaAtiva, setTelaAtiva] = useState("inicial");
  const [tipoLogin, setTipoLogin] = useState("email");

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [celular, setCelular] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [codigo, setCodigo] = useState("");
  const [aviso, setAviso] = useState(null);

  const limparSenhas = () => {
    setSenha("");
    setConfirmarSenha("");
    setCodigo("");
  };

  const mostrarAviso = (mensagem, tipo = "erro", aoFechar = null) => {
    setAviso({ mensagem, tipo, aoFechar });
  };

  const fecharAviso = () => {
    const acaoDepoisDeFechar = aviso?.aoFechar;
    setAviso(null);

    if (acaoDepoisDeFechar) {
      acaoDepoisDeFechar();
    }
  };

  const manipularCadastro = (event) => {
    event.preventDefault();

    if (senha !== confirmarSenha) {
      mostrarAviso("As senhas nao coincidem.");
      return;
    }

    const resultado = cadastrarUsuario({ nome, email, celular, senha });

    if (!resultado.sucesso) {
      mostrarAviso(resultado.mensagem);
      return;
    }

    mostrarAviso("Conta criada com sucesso!", "sucesso", () => {
      limparSenhas();
      navigate("/cardapio");
    });
  };

  const manipularLogin = (event) => {
    event.preventDefault();
    const resultado = autenticarUsuario({ tipoLogin, email, celular, senha });

    if (!resultado.sucesso) {
      mostrarAviso(resultado.mensagem);
      return;
    }

    limparSenhas();
    navigate("/cardapio");
  };

  const enviarEmailRecuperacao = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      mostrarAviso("Digite seu e-mail.");
      return;
    }

    const emailNormalizado = email.trim().toLowerCase();
    const emailExiste = carregarUsuarios().some(
      (usuario) => usuario.email.toLowerCase() === emailNormalizado
    );

    if (!emailExiste) {
      mostrarAviso("E-mail nao cadastrado.");
      return;
    }

    limparSenhas();
    setTelaAtiva("esqueci_codigo");
  };

  const verificarCodigo = (event) => {
    event.preventDefault();

    if (codigo === "12345") {
      setTelaAtiva("alterar_senha");
      return;
    }

    mostrarAviso("Codigo invalido.");
  };

  const finalizarNovaSenha = (event) => {
    event.preventDefault();

    if (senha !== confirmarSenha) {
      mostrarAviso("As senhas nao coincidem.");
      return;
    }

    const resultado = redefinirSenhaPorEmail({ email, novaSenha: senha });

    if (!resultado.sucesso) {
      mostrarAviso(resultado.mensagem);
      return;
    }

    mostrarAviso("Senha alterada com sucesso!", "sucesso", () => {
      limparSenhas();
      setTelaAtiva("login");
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.phone}>
        {aviso && (
          <div style={styles.avisoOverlay} onClick={fecharAviso}>
            <div style={styles.avisoCard} onClick={(event) => event.stopPropagation()}>
              <button style={styles.avisoFechar} onClick={fecharAviso} aria-label="Fechar aviso">
                <X size={18} />
              </button>
              <div
                style={{
                  ...styles.avisoIcone,
                  background: aviso.tipo === "sucesso" ? "#5A2500" : "#8A3B14",
                }}
              >
                {aviso.tipo === "sucesso" ? (
                  <CheckCircle size={28} />
                ) : (
                  <AlertCircle size={28} />
                )}
              </div>
              <span style={styles.avisoLegenda}>
                {aviso.tipo === "sucesso" ? "Tudo certo" : "Atenção"}
              </span>
              <h2 style={styles.avisoTitulo}>
                {aviso.tipo === "sucesso" ? "Pronto!" : "Ops!"}
              </h2>
              <p style={styles.avisoTexto}>{aviso.mensagem}</p>
              <button style={styles.avisoBotao} onClick={fecharAviso}>
                Entendi
              </button>
            </div>
          </div>
        )}

        {telaAtiva === "inicial" && (
          <div style={styles.homeContainer}>
            <img src={curvaTelaInicial} alt="" style={styles.curvaImagem} />
            <div style={styles.logoContainer}>
              <img src={logoImg} alt="Logo" style={styles.logoImagemReal} />
            </div>
            <h1 style={styles.title}>
              Bem-vindo a<br />
              Luma Coffee.
            </h1>
            <button style={styles.mainButton} onClick={() => setTelaAtiva("login")}>
              Entrar
            </button>
            <span style={styles.menuLink} onClick={() => navigate("/cardapio")}>
              Ver cardapio
            </span>
          </div>
        )}

        {telaAtiva === "login" && (
          <div style={styles.formScreen}>
            <div style={styles.topBlock}>
              <div style={styles.header}>
                <button style={styles.backButton} onClick={() => setTelaAtiva("inicial")}>
                  <ArrowLeft size={20} color="white" />
                </button>
                <span style={styles.headerText}>JA TENHO UMA CONTA</span>
              </div>
              <div style={styles.welcomeArea}>
                <h2 style={styles.welcomeTitle}>BEM-VINDO DE VOLTA</h2>
                <p style={styles.welcomeText}>
                  Entre em sua conta
                  <br />
                  para fazer o seu pedido.
                </p>
              </div>
            </div>

            <div style={styles.formArea}>
              <div style={styles.tabs}>
                <div
                  style={tipoLogin === "email" ? styles.activeTab : styles.tab}
                  onClick={() => setTipoLogin("email")}
                >
                  <Mail size={16} /> E-MAIL
                </div>
                <div
                  style={tipoLogin === "celular" ? styles.activeTab : styles.tab}
                  onClick={() => setTipoLogin("celular")}
                >
                  <Smartphone size={16} /> CELULAR
                </div>
              </div>

              <form onSubmit={manipularLogin} style={styles.form}>
                {tipoLogin === "email" ? (
                  <div style={styles.inputContainer}>
                    <Mail size={16} color="#6B3200" />
                    <input
                      type="email"
                      required
                      placeholder="E-mail"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      style={styles.input}
                    />
                  </div>
                ) : (
                  <div style={styles.inputContainer}>
                    <Smartphone size={16} color="#6B3200" />
                    <input
                      type="text"
                      required
                      placeholder="Celular"
                      value={celular}
                      onChange={(event) => setCelular(event.target.value)}
                      style={styles.input}
                    />
                  </div>
                )}

                <div style={styles.inputContainer}>
                  <Lock size={16} color="#6B3200" />
                  <input
                    type="password"
                    required
                    placeholder="Senha"
                    value={senha}
                    onChange={(event) => setSenha(event.target.value)}
                    style={styles.input}
                  />
                </div>

                <div
                  style={styles.forgotPassword}
                  onClick={() => {
                    limparSenhas();
                    setTelaAtiva("esqueci_email");
                  }}
                >
                  Esqueci a senha
                </div>
                <button type="submit" style={styles.bottomButtonForm}>
                  Entrar
                </button>
              </form>
            </div>
          </div>
        )}

        {telaAtiva === "esqueci_email" && (
          <div style={styles.formScreen}>
            <div style={styles.topBlock}>
              <div style={styles.header}>
                <button style={styles.backButton} onClick={() => setTelaAtiva("login")}>
                  <ArrowLeft size={20} color="white" />
                </button>
                <span style={styles.headerText}>RECUPERAR SENHA</span>
              </div>
            </div>
            <div style={styles.formAreaRecuperar}>
              <p style={styles.instrucao}>
                Digite o e-mail usado durante o cadastro para recuperar sua senha.
              </p>
              <form onSubmit={enviarEmailRecuperacao} style={styles.form}>
                <div style={styles.inputContainer}>
                  <Mail size={16} color="#6B3200" />
                  <input
                    type="email"
                    required
                    placeholder="E-mail"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    style={styles.input}
                  />
                </div>
                <button type="submit" style={styles.bottomButtonForm}>
                  Recuperar senha
                </button>
              </form>
            </div>
          </div>
        )}

        {telaAtiva === "esqueci_codigo" && (
          <div style={styles.formScreen}>
            <div style={styles.topBlock}>
              <div style={styles.header}>
                <button style={styles.backButton} onClick={() => setTelaAtiva("esqueci_email")}>
                  <ArrowLeft size={20} color="white" />
                </button>
                <span style={styles.headerText}>RECUPERAR SENHA</span>
              </div>
            </div>
            <div style={styles.formAreaRecuperar}>
              <p style={styles.instrucaoDestaque}>Codigo de verificacao</p>
              <p style={styles.instrucao}>Digite o codigo de verificacao para continuar.</p>
              <form onSubmit={verificarCodigo} style={styles.form}>
                <div style={styles.inputContainer}>
                  <Grid size={16} color="#6B3200" />
                  <input
                    type="text"
                    required
                    placeholder="Codigo"
                    value={codigo}
                    onChange={(event) => setCodigo(event.target.value)}
                    style={styles.input}
                  />
                </div>
                <button type="submit" style={styles.bottomButtonForm}>
                  Verificar
                </button>
              </form>
            </div>
          </div>
        )}

        {telaAtiva === "alterar_senha" && (
          <div style={styles.formScreen}>
            <div style={styles.topBlock}>
              <div style={styles.header}>
                <button style={styles.backButton} onClick={() => setTelaAtiva("esqueci_codigo")}>
                  <ArrowLeft size={20} color="white" />
                </button>
                <span style={styles.headerText}>RECUPERAR SENHA</span>
              </div>
            </div>
            <div style={styles.formAreaRecuperar}>
              <p style={styles.instrucaoDestaqueNoMargin}>Alterar sua senha</p>
              <form onSubmit={finalizarNovaSenha} style={{ ...styles.form, marginTop: "20px" }}>
                <div style={styles.inputContainer}>
                  <Lock size={16} color="#6B3200" />
                  <input
                    type="password"
                    required
                    placeholder="Senha"
                    value={senha}
                    onChange={(event) => setSenha(event.target.value)}
                    style={styles.input}
                  />
                </div>
                <div style={styles.inputContainer}>
                  <Lock size={16} color="#6B3200" />
                  <input
                    type="password"
                    required
                    placeholder="Confirmar senha"
                    value={confirmarSenha}
                    onChange={(event) => setConfirmarSenha(event.target.value)}
                    style={styles.input}
                  />
                </div>
                <button type="submit" style={styles.bottomButtonForm}>
                  Confirmar
                </button>
              </form>
            </div>
          </div>
        )}

        {telaAtiva === "cadastro" && (
          <div style={styles.formScreen}>
            <div style={styles.registerHeader}>
              <button style={styles.backButton} onClick={() => setTelaAtiva("inicial")}>
                <ArrowLeft size={20} color="white" />
              </button>
              <span style={styles.registerTitle}>CADASTRO</span>
            </div>
            <div style={styles.registerFormArea}>
              <form onSubmit={manipularCadastro} style={styles.form}>
                <div style={styles.inputContainer}>
                  <User size={16} color="#6B3200" />
                  <input
                    type="text"
                    required
                    placeholder="Nome completo"
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                    style={styles.input}
                  />
                </div>
                <div style={styles.inputContainer}>
                  <Mail size={16} color="#6B3200" />
                  <input
                    type="email"
                    required
                    placeholder="E-mail"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    style={styles.input}
                  />
                </div>
                <div style={styles.inputContainer}>
                  <Smartphone size={16} color="#6B3200" />
                  <input
                    type="text"
                    required
                    placeholder="Celular"
                    value={celular}
                    onChange={(event) => setCelular(event.target.value)}
                    style={styles.input}
                  />
                </div>
                <div style={styles.inputContainer}>
                  <Lock size={16} color="#6B3200" />
                  <input
                    type="password"
                    required
                    placeholder="Senha"
                    value={senha}
                    onChange={(event) => setSenha(event.target.value)}
                    style={styles.input}
                  />
                </div>
                <div style={styles.inputContainer}>
                  <Lock size={16} color="#6B3200" />
                  <input
                    type="password"
                    required
                    placeholder="Confirmar senha"
                    value={confirmarSenha}
                    onChange={(event) => setConfirmarSenha(event.target.value)}
                    style={styles.input}
                  />
                </div>
                <button type="submit" style={styles.bottomButtonForm}>
                  Criar conta
                </button>
              </form>
            </div>
          </div>
        )}

        {(telaAtiva === "inicial" || telaAtiva === "login") && (
          <div style={styles.containerLinkCadastro}>
            <p style={styles.textoCadastroRodape}>
              NAO POSSUI CADASTRO?
              <span onClick={() => setTelaAtiva("cadastro")} style={styles.linkCadastroClick}>
                CRIAR CONTA
              </span>
            </p>
          </div>
        )}
        {telaAtiva === "cadastro" && (
          <div style={styles.containerLinkCadastro}>
            <p style={styles.textoCadastroRodape}>
              JA POSSUI UMA CONTA?
              <span onClick={() => setTelaAtiva("login")} style={styles.linkCadastroClick}>
                FAZER LOGIN
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { width: "100vw", height: "100vh", background: "#2a2a2a", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: "'Poppins', sans-serif", position: "absolute", top: 0, left: 0 },
  phone: { width: "min(360px, 100vw)", height: "min(740px, 100vh)", background: "#FFF9E6", position: "relative", overflow: "hidden" },
  homeContainer: { width: "100%", height: "100%", background: "#FFF9E6", display: "flex", flexDirection: "column", alignItems: "center", position: "relative" },
  curvaImagem: { position: "absolute", left: 0, top: 0, width: "55%", height: "100%", objectFit: "cover", zIndex: 1 },
  logoContainer: { marginTop: 90, zIndex: 2 },
  logoImagemReal: { width: 82, height: 82, objectFit: "contain" },
  title: { zIndex: 2, marginTop: 55, color: "#4A2912", fontSize: 40, lineHeight: 1.2, width: 260, textAlign: "left", fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "normal" },
  mainButton: { marginTop: 80, width: 290, height: 48, border: "none", borderRadius: 8, background: "#4A2912", color: "white", fontSize: 18, cursor: "pointer", fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "normal", zIndex: 3 },
  menuLink: { marginTop: 38, textDecoration: "underline", color: "#4A2912", fontSize: 18, fontFamily: "'Cormorant Garamond', Georgia, serif", cursor: "pointer", zIndex: 2 },
  formScreen: { width: "100%", height: "100%", background: "#FFF9E6", overflowY: "auto", scrollbarWidth: "none", msOverflowStyle: "none", paddingBottom: 58, boxSizing: "border-box" },
  topBlock: { height: 260, padding: 24, boxSizing: "border-box" },
  header: { display: "flex", alignItems: "center", position: "relative", height: 42 },
  backButton: { width: 42, height: 42, borderRadius: "50%", border: "none", background: "#4A2912", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 },
  headerText: { position: "absolute", left: "50%", transform: "translateX(-50%)", fontSize: 14, fontWeight: 700, color: "#4A2912", whiteSpace: "nowrap" },
  welcomeArea: { marginTop: 35 },
  welcomeTitle: { color: "#A1824A", fontSize: 16, marginBottom: 10, fontWeight: 700 },
  welcomeText: { color: "#4A2912", fontSize: 20, lineHeight: 1.4, fontWeight: 700 },
  formArea: { padding: 24, backgroundColor: "#FFFFFF", borderTopLeftRadius: "24px", borderTopRightRadius: "24px", height: "100%" },
  tabs: { display: "flex", justifyContent: "space-around", borderBottom: "1px solid #EADCB9", paddingBottom: 12, marginBottom: 25 },
  activeTab: { display: "flex", alignItems: "center", gap: 8, fontWeight: 700, color: "#4A2912", borderBottom: "2px solid #4A2912", paddingBottom: 12, marginBottom: -13, cursor: "pointer" },
  tab: { display: "flex", alignItems: "center", gap: 8, fontWeight: 700, color: "#4A2912", opacity: 0.4, cursor: "pointer" },
  form: { display: "flex", flexDirection: "column", gap: 18 },
  inputContainer: { height: 52, background: "#F1EDE4", borderRadius: 12, display: "flex", alignItems: "center", paddingLeft: 20, gap: 12 },
  input: { border: "none", background: "transparent", outline: "none", width: "100%", fontSize: 15, color: "#4A2912" },
  forgotPassword: { textAlign: "right", color: "#4A2912", textDecoration: "underline", fontSize: 12, cursor: "pointer", fontWeight: "bold", marginTop: -4 },
  bottomButtonForm: { marginTop: 10, height: 52, border: "none", borderRadius: 8, background: "#4A2912", color: "white", fontSize: 20, cursor: "pointer", fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "normal" },
  registerHeader: { height: 90, padding: "0 24px", boxSizing: "border-box", position: "relative", display: "flex", alignItems: "center" },
  registerTitle: { position: "absolute", left: "50%", transform: "translateX(-50%)", fontSize: 15, fontWeight: 700, color: "#4A2912" },
  registerFormArea: { padding: 24, backgroundColor: "#FFFFFF", borderTopLeftRadius: "24px", borderTopRightRadius: "24px", height: "100%" },
  containerLinkCadastro: { position: "absolute", left: 0, right: 0, bottom: 18, zIndex: 5, display: "flex", justifyContent: "center", padding: "0 18px", boxSizing: "border-box", pointerEvents: "none" },
  textoCadastroRodape: { fontSize: "11px", color: "#4A2912", fontWeight: "bold", margin: 0, textAlign: "center", lineHeight: 1.35, maxWidth: "100%" },
  linkCadastroClick: { textDecoration: "underline", cursor: "pointer", marginLeft: "4px", pointerEvents: "auto", whiteSpace: "nowrap" },
  formAreaRecuperar: { padding: "30px 24px", backgroundColor: "#FFFFFF", borderTopLeftRadius: "24px", borderTopRightRadius: "24px", height: "100%" },
  instrucao: { color: "#4A2912", fontSize: "16px", fontWeight: "bold", textAlign: "left", lineHeight: "1.4", marginBottom: "30px" },
  instrucaoDestaque: { color: "#4A2912", fontSize: "20px", fontWeight: "bold", textAlign: "left", marginBottom: "10px" },
  instrucaoDestaqueNoMargin: { color: "#4A2912", fontSize: "20px", fontWeight: "bold", textAlign: "left" },
  avisoOverlay: { position: "absolute", inset: 0, zIndex: 20, background: "rgba(0, 0, 0, 0.52)", display: "flex", alignItems: "center", justifyContent: "center", padding: "22px", boxSizing: "border-box" },
  avisoCard: { width: "100%", background: "#FFF9E6", borderRadius: 8, padding: "28px 22px 22px", boxSizing: "border-box", color: "#4A2912", position: "relative", boxShadow: "0 18px 42px rgba(0, 0, 0, 0.3)", textAlign: "center" },
  avisoFechar: { position: "absolute", top: 12, right: 12, width: 34, height: 34, border: "none", borderRadius: "50%", background: "#F1EDE4", color: "#5A2500", display: "flex", alignItems: "center", justifyContent: "center", padding: 0, cursor: "pointer" },
  avisoIcone: { width: 58, height: 58, borderRadius: "50%", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" },
  avisoLegenda: { display: "block", color: "#A1824A", fontSize: 12, fontWeight: 800, textTransform: "uppercase", marginBottom: 8 },
  avisoTitulo: { margin: 0, color: "#4A2912", fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 28, fontWeight: 600, lineHeight: 1.15 },
  avisoTexto: { margin: "14px 0 22px", fontSize: 14, lineHeight: 1.5, color: "#5A3A25" },
  avisoBotao: { width: "100%", minHeight: 50, border: "none", borderRadius: 8, background: "#4A2912", color: "#FFFFFF", fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 20, fontWeight: 500, cursor: "pointer" },
};
