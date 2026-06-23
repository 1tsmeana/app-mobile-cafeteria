const CHAVE_USUARIOS = "lumeCoffeeUsuarios";
const CHAVE_USUARIO_ATIVO = "lumeCoffeeUsuarioAtivo";
const CHAVE_PERFIL = "lumeCoffeePerfil";

const perfilPadrao = {
  nome: "Convidado",
  email: "usuario@email.com",
  telefone: "(21) 99999-9999",
  endereco: "Rua Ibituruna, 108 - Tijuca, RJ",
  foto: "",
};

export const primeiroNome = (nome) => {
  const nomeLimpo = String(nome || "").trim();
  return nomeLimpo ? nomeLimpo.split(" ")[0] : "Convidado";
};

export const carregarUsuarios = () => {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_USUARIOS)) || [];
  } catch {
    return [];
  }
};

const salvarUsuarios = (usuarios) => {
  localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(usuarios));
};

export const carregarUsuarioAtivo = () => {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_USUARIO_ATIVO));
  } catch {
    return null;
  }
};

export const usuarioEstaLogado = () => Boolean(carregarUsuarioAtivo());

export const salvarUsuarioAtivo = (usuario) => {
  const usuarioSemSenha = {
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    celular: usuario.celular || usuario.telefone || "",
    telefone: usuario.telefone || usuario.celular || perfilPadrao.telefone,
    endereco: usuario.endereco || perfilPadrao.endereco,
    foto: usuario.foto || "",
  };

  localStorage.setItem(CHAVE_USUARIO_ATIVO, JSON.stringify(usuarioSemSenha));
  localStorage.setItem(CHAVE_PERFIL, JSON.stringify({ ...perfilPadrao, ...usuarioSemSenha }));
};

export const sairDaConta = () => {
  localStorage.removeItem(CHAVE_USUARIO_ATIVO);
  localStorage.setItem(CHAVE_PERFIL, JSON.stringify(perfilPadrao));
};

export const cadastrarUsuario = ({ nome, email, celular, senha }) => {
  const usuarios = carregarUsuarios();
  const emailNormalizado = email.trim().toLowerCase();
  const celularNormalizado = celular.trim();
  const nomeNormalizado = nome.trim();

  if (!nomeNormalizado || !emailNormalizado || !celularNormalizado || !senha) {
    return { sucesso: false, mensagem: "Preencha todos os campos." };
  }

  const usuarioExistente = usuarios.find(
    (usuario) =>
      usuario.email.toLowerCase() === emailNormalizado ||
      usuario.celular === celularNormalizado
  );

  if (usuarioExistente) {
    return { sucesso: false, mensagem: "E-mail ou celular ja cadastrado." };
  }

  const novoUsuario = {
    id: Date.now(),
    nome: nomeNormalizado,
    email: emailNormalizado,
    celular: celularNormalizado,
    telefone: celularNormalizado,
    senha,
    endereco: perfilPadrao.endereco,
    foto: "",
  };

  salvarUsuarios([...usuarios, novoUsuario]);
  salvarUsuarioAtivo(novoUsuario);

  return { sucesso: true, usuario: novoUsuario };
};

export const autenticarUsuario = ({ tipoLogin, email, celular, senha }) => {
  const usuarios = carregarUsuarios();
  const termoBusca =
    tipoLogin === "email" ? email.trim().toLowerCase() : celular.trim();

  if (!termoBusca || !senha) {
    return { sucesso: false, mensagem: "Preencha login e senha." };
  }

  const usuario = usuarios.find((item) =>
    tipoLogin === "email"
      ? item.email.toLowerCase() === termoBusca
      : item.celular === termoBusca
  );

  if (!usuario) {
    return {
      sucesso: false,
      mensagem: tipoLogin === "email" ? "E-mail nao cadastrado." : "Celular nao cadastrado.",
    };
  }

  if (usuario.senha !== senha) {
    return { sucesso: false, mensagem: "Senha incorreta." };
  }

  salvarUsuarioAtivo(usuario);
  return { sucesso: true, usuario };
};

export const atualizarUsuario = (dadosAtualizados) => {
  const usuarioAtivo = carregarUsuarioAtivo();

  if (!usuarioAtivo) {
    return { sucesso: false, mensagem: "Entre na sua conta para alterar o perfil." };
  }

  const usuarios = carregarUsuarios();
  const dadosNormalizados = { ...dadosAtualizados };

  if (dadosNormalizados.nome) {
    dadosNormalizados.nome = dadosNormalizados.nome.trim();
  }

  if (dadosNormalizados.email) {
    dadosNormalizados.email = dadosNormalizados.email.trim().toLowerCase();
  }

  if (dadosNormalizados.telefone) {
    dadosNormalizados.telefone = dadosNormalizados.telefone.trim();
  }

  if (dadosNormalizados.telefone && !dadosNormalizados.celular) {
    dadosNormalizados.celular = dadosNormalizados.telefone;
  }

  if (dadosNormalizados.celular) {
    dadosNormalizados.celular = dadosNormalizados.celular.trim();
  }

  const emailEmUso = usuarios.some(
    (usuario) =>
      usuario.id !== usuarioAtivo.id &&
      dadosNormalizados.email &&
      usuario.email.toLowerCase() === dadosNormalizados.email
  );

  if (emailEmUso) {
    return { sucesso: false, mensagem: "E-mail ja cadastrado em outra conta." };
  }

  const celularEmUso = usuarios.some(
    (usuario) =>
      usuario.id !== usuarioAtivo.id &&
      dadosNormalizados.celular &&
      usuario.celular === dadosNormalizados.celular
  );

  if (celularEmUso) {
    return { sucesso: false, mensagem: "Celular ja cadastrado em outra conta." };
  }

  const usuariosAtualizados = usuarios.map((usuario) =>
    usuario.id === usuarioAtivo.id ? { ...usuario, ...dadosNormalizados } : usuario
  );
  const usuarioAtualizado = usuariosAtualizados.find(
    (usuario) => usuario.id === usuarioAtivo.id
  );

  salvarUsuarios(usuariosAtualizados);
  salvarUsuarioAtivo(usuarioAtualizado);

  return { sucesso: true, usuario: usuarioAtualizado };
};

export const alterarSenhaUsuario = ({ senhaAtual, novaSenha }) => {
  const usuarioAtivo = carregarUsuarioAtivo();

  if (!usuarioAtivo) {
    return { sucesso: false, mensagem: "Entre na sua conta para alterar a senha." };
  }

  const usuarios = carregarUsuarios();
  const usuario = usuarios.find((item) => item.id === usuarioAtivo.id);

  if (!usuario || usuario.senha !== senhaAtual) {
    return { sucesso: false, mensagem: "Senha atual incorreta." };
  }

  salvarUsuarios(
    usuarios.map((item) =>
      item.id === usuarioAtivo.id ? { ...item, senha: novaSenha } : item
    )
  );

  return { sucesso: true, mensagem: "Senha alterada com sucesso." };
};

export const redefinirSenhaPorEmail = ({ email, novaSenha }) => {
  const usuarios = carregarUsuarios();
  const emailNormalizado = email.trim().toLowerCase();
  const usuarioExiste = usuarios.some(
    (usuario) => usuario.email.toLowerCase() === emailNormalizado
  );

  if (!usuarioExiste) {
    return { sucesso: false, mensagem: "E-mail nao cadastrado." };
  }

  salvarUsuarios(
    usuarios.map((usuario) =>
      usuario.email.toLowerCase() === emailNormalizado
        ? { ...usuario, senha: novaSenha }
        : usuario
    )
  );

  return { sucesso: true };
};
