import { useEffect, useRef, useState } from "react";

import { Lock, Menu, MapPin, Plus, ShoppingBag, X } from "lucide-react";
import MenuLateral from "./Menu";
import CarrinhoPedido from "./CarrinhoPedido";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "./TelaPrincipal.css";
import logoImg from "../assets/logo.png";
import Banner1 from "../assets/Banner1.png";
import Banner2 from "../assets/Banner2.png";
import Banner3 from "../assets/Banner3.png";
import Reserva from "../assets/Reserva.png";
import BQ1 from "../assets/BQ1.png";
import BQ2 from "../assets/BQ2.png";
import BQ3 from "../assets/BQ3.png";
import BQ4 from "../assets/BQ4.png";
import BQ5 from "../assets/BQ5.png";
import BQ6 from "../assets/BQ6.png";
import BQ7 from "../assets/BQ7.png";
import BG1 from "../assets/BG1.png";
import BG2 from "../assets/BG2.png";
import BG3 from "../assets/BG3.png";
import BG4 from "../assets/BG4.png";
import BG5 from "../assets/BG5.png";
import BG6 from "../assets/BG6.png";
import C1 from "../assets/C1.png";
import C2 from "../assets/C2.png";
import C3 from "../assets/C3.png";
import C4 from "../assets/C4.png";
import C5 from "../assets/C5.png";
import C6 from "../assets/C6.png";
import C7 from "../assets/C7.png";
import C8 from "../assets/C8.png";
import C9 from "../assets/C9.png";
import ACC1 from "../assets/ACC1.png";
import ACC2 from "../assets/ACC2.png";
import ACC3 from "../assets/ACC3.png";
import ACC4 from "../assets/ACC4.png";
import ACC5 from "../assets/ACC5.png";
import ACC6 from "../assets/ACC6.png";
import ACC7 from "../assets/ACC7.png";
import LogoVisa from "../assets/Logo-Visa.png";
import LogoMasterCard from "../assets/Logo-MasterCard.png";
import LogoHipercard from "../assets/Logo-Hipercard.png";
import LogoElo from "../assets/Logo-Elo.png";
import { carregarUsuarioAtivo, primeiroNome } from "../utils/auth";

const CHAVE_CARRINHO = "lumeCoffeeCarrinho";
const CHAVE_TIPO_PEDIDO = "lumeCoffeeTipoPedido";
const CHAVE_PEDIDOS = "lumeCoffeePedidos";

const carregarCarrinhoSalvo = () => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const carrinhoSalvo = localStorage.getItem(CHAVE_CARRINHO);
    return carrinhoSalvo ? JSON.parse(carrinhoSalvo) : [];
  } catch {
    return [];
  }
};

const carregarTipoPedidoSalvo = () => {
  if (typeof window === "undefined") {
    return "retirar";
  }

  return localStorage.getItem(CHAVE_TIPO_PEDIDO) || "retirar";
};

const carregarPedidosSalvos = () => {
  try {
    const pedidosSalvos = localStorage.getItem(CHAVE_PEDIDOS);
    return pedidosSalvos ? JSON.parse(pedidosSalvos) : [];
  } catch {
    return [];
  }
};

export default function TelaPrincipal() {

  const navigate = useNavigate();
  const [abaAtiva, setAbaAtiva] = useState(carregarTipoPedidoSalvo);
  const [menuAberto, setMenuAberto] = useState(false);
  const [mostrarModalSair, setMostrarModalSair] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [quantidadeSelecionada, setQuantidadeSelecionada] = useState(1);
  const [itensCarrinho, setItensCarrinho] = useState(carregarCarrinhoSalvo);
  const [usuarioAtivo, setUsuarioAtivo] = useState(carregarUsuarioAtivo);
  const [avisoLoginAberto, setAvisoLoginAberto] = useState(false);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [modoCarrinho, setModoCarrinho] = useState("carrinho");
  const [pedidoFinalizado, setPedidoFinalizado] = useState(false);

 useEffect(() => {
    if (menuAberto) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuAberto]);

  useEffect(() => {
    if (itensCarrinho.length > 0) {
      localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itensCarrinho));
      return;
    }

    localStorage.removeItem(CHAVE_CARRINHO);
  }, [itensCarrinho]);

  useEffect(() => {
    localStorage.setItem(CHAVE_TIPO_PEDIDO, abaAtiva);
  }, [abaAtiva]);

  useEffect(() => {
    const atualizarCarrinhoEntreJanelas = (event) => {
      if (event.key === CHAVE_CARRINHO) {
        setItensCarrinho(event.newValue ? JSON.parse(event.newValue) : []);
      }

      if (event.key === "lumeCoffeeUsuarioAtivo") {
        setUsuarioAtivo(event.newValue ? JSON.parse(event.newValue) : null);
      }
    };

    window.addEventListener("storage", atualizarCarrinhoEntreJanelas);

    return () => {
      window.removeEventListener("storage", atualizarCarrinhoEntreJanelas);
    };
  }, []);

  const bebidasQuentesRef = useRef(null);
  const bebidasGeladasRef = useRef(null);
  const acompanharRef = useRef(null);
  const acessoriosRef = useRef(null);

  const scrollParaSecao = (ref) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const precoParaNumero = (preco) => Number(String(preco).replace(",", "."));

  const formatarPreco = (valor) =>
    valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  const abrirProduto = (produto, categoria, index) => {
    if (!usuarioAtivo) {
      exigirLogin();
      return;
    }

    setProdutoSelecionado({
      ...produto,
      id: `${categoria}-${index}`,
    });
    setQuantidadeSelecionada(1);
    setModoCarrinho("produto");
    setPedidoFinalizado(false);
    setCarrinhoAberto(true);
  };

  const adicionarProdutoAoCarrinho = () => {
    if (!usuarioAtivo) {
      exigirLogin();
      return;
    }

    if (!produtoSelecionado) {
      return;
    }

    setItensCarrinho((itensAtuais) => {
      const itemExistente = itensAtuais.find(
        (item) => item.id === produtoSelecionado.id
      );

      if (itemExistente) {
        return itensAtuais.map((item) =>
          item.id === produtoSelecionado.id
            ? { ...item, quantidade: item.quantidade + quantidadeSelecionada }
            : item
        );
      }

      return [
        ...itensAtuais,
        { ...produtoSelecionado, quantidade: quantidadeSelecionada },
      ];
    });

    setModoCarrinho("carrinho");
    setProdutoSelecionado(null);
  };

  const abrirCarrinho = () => {
    if (!usuarioAtivo) {
      exigirLogin();
      return;
    }

    setModoCarrinho("carrinho");
    setPedidoFinalizado(false);
    setCarrinhoAberto(true);
  };

  const fecharCarrinho = () => {
    setCarrinhoAberto(false);
    setProdutoSelecionado(null);
  };

  const aumentarItem = (id) => {
    setItensCarrinho((itensAtuais) =>
      itensAtuais.map((item) =>
        item.id === id ? { ...item, quantidade: item.quantidade + 1 } : item
      )
    );
  };

  const diminuirItem = (id) => {
    setItensCarrinho((itensAtuais) =>
      itensAtuais
        .map((item) =>
          item.id === id
            ? { ...item, quantidade: Math.max(0, item.quantidade - 1) }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  };

  const removerItem = (id) => {
    setItensCarrinho((itensAtuais) =>
      itensAtuais.filter((item) => item.id !== id)
    );
  };

  const totalItens = itensCarrinho.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  const totalPedido = itensCarrinho.reduce(
    (total, item) => total + precoParaNumero(item.preco) * item.quantidade,
    0
  );

  const finalizarPedido = () => {
    if (!usuarioAtivo) {
      exigirLogin();
      return;
    }

    if (itensCarrinho.length === 0) {
      return;
    }

    const novoPedidoFinalizado = {
      id: Date.now(),
      data: new Date().toISOString(),
      tipo: abaAtiva,
      status: "Aguardando pagamento",
      itens: itensCarrinho,
      totalItens,
      total: totalPedido,
    };

    const pedidosAtuais = carregarPedidosSalvos();
    localStorage.setItem(
      CHAVE_PEDIDOS,
      JSON.stringify([novoPedidoFinalizado, ...pedidosAtuais])
    );

    setPedidoFinalizado(true);
    setItensCarrinho([]);
  };

  const novoPedido = () => {
    setPedidoFinalizado(false);
    fecharCarrinho();
  };

  const exigirLogin = () => {
    setMenuAberto(false);
    setCarrinhoAberto(false);
    setAvisoLoginAberto(true);
  };

return (
  <div className="page">

    <div className="container">

      {menuAberto && (
        <MenuLateral
          fecharMenu={() => setMenuAberto(false)}
          abrirModalSair={() => setMostrarModalSair(true)}
          usuario={usuarioAtivo}
          exigirLogin={exigirLogin}
        />
      )}

      {avisoLoginAberto && (
        <div className="avisoLoginOverlay" onClick={() => setAvisoLoginAberto(false)}>
          <div className="avisoLoginCard" onClick={(event) => event.stopPropagation()}>
            <button
              className="avisoLoginFechar"
              onClick={() => setAvisoLoginAberto(false)}
              aria-label="Fechar aviso"
            >
              <X size={18} />
            </button>

            <div className="avisoLoginIcone">
              <Lock size={24} />
            </div>

            <span className="avisoLoginLegenda">Conta necessaria</span>
            <h2>Entre para continuar</h2>
            <p>
              Para reservar mesa, ver seus pedidos ou adicionar itens ao carrinho,
              faca login ou crie sua conta na Luma Coffee.
            </p>

            <button
              className="avisoLoginBotao"
              onClick={() => {
                setAvisoLoginAberto(false);
                navigate("/autenticacao");
              }}
            >
              Entrar ou criar conta
            </button>
          </div>
        </div>
      )}

      <CarrinhoPedido
        aberto={carrinhoAberto}
        modo={modoCarrinho}
        produtoSelecionado={produtoSelecionado}
        quantidade={quantidadeSelecionada}
        itens={itensCarrinho}
        totalItens={totalItens}
        totalPedido={totalPedido}
        tipoPedido={abaAtiva}
        pedidoFinalizado={pedidoFinalizado}
        alterarQuantidade={setQuantidadeSelecionada}
        adicionarProduto={adicionarProdutoAoCarrinho}
        fechar={fecharCarrinho}
        abrirCarrinho={abrirCarrinho}
        aumentarItem={aumentarItem}
        diminuirItem={diminuirItem}
        removerItem={removerItem}
        finalizarPedido={finalizarPedido}
        novoPedido={novoPedido}
      />

      {/* CABEÇALHO */}
      <div className="header">

  <Menu
  size={22}
  color="white"
  className="menuIcon"
  onClick={() => setMenuAberto(true)}
  style={{ cursor: "pointer" }}
  />

 

  <img src={logoImg} alt="Luma Coffee" className="logo" />

         <div className="BemVindoBox">
  <p className="BemVindo">Bem-vindo</p>
  <strong className="userName">{primeiroNome(usuarioAtivo?.nome)}</strong>

</div>
          <div className="tabs">
            <span
              className={abaAtiva === "retirar" ? "ativaTab" : "tab"}
              onClick={() => setAbaAtiva("retirar")}
            >
              RETIRAR
            </span>

            <span
              className={abaAtiva === "naLoja" ? "ativaTab" : "tab"}
              onClick={() => setAbaAtiva("naLoja")}
            >
              NA LOJA
            </span>
          </div>

          <div className="endereBox">
            <MapPin size={16} color="white" />
            <span>Rua Ibituruna, 108 - Tijuca, Rio de Janeiro - RJ</span>
          </div>
        </div>

        {/* BANNER */}
        <div className="bannerContainer">
          {abaAtiva === "retirar" ? (
            <Swiper
              modules={[Autoplay, Pagination]}
              slidesPerView={1}
              loop={true}
              pagination={{
                clickable: true,
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
            >
              <SwiperSlide>
                <img
                  src={Banner1}
                  alt="Banner 1"
                  className="bannerImagem"
                />
              </SwiperSlide>

              <SwiperSlide>
                <img
                  src={Banner2}
                  alt="Banner 2"
                  className="bannerImagem"
                />
              </SwiperSlide>

              <SwiperSlide>
                <img
                  src={Banner3}
                  alt="Banner 3"
                  className="bannerImagem"
                />
              </SwiperSlide>
            </Swiper>
          ) : (
            <div className="reservaWrapper">
            <img
              src={Reserva}
              alt="Reserva"
              className="bannerReserva"
            />

            <button
              className="botaoReservaInvisivel"
              onClick={() => {
                if (!usuarioAtivo) {
                  exigirLogin();
                  return;
                }

                navigate("/reserva");
              }}
            />
          </div>
          )}
        </div>

        {/* CATEGORIAS */}
        <div className="categoriasBox">
        <div className="categoriasScroll">
            <span
              className="categoriaAtiva"
              onClick={() => scrollParaSecao(bebidasQuentesRef)}
            >
              BEBIDAS QUENTES
            </span>
            <span
              className="categoria"
              onClick={() => scrollParaSecao(bebidasGeladasRef)}
            >
              BEBIDAS GELADAS
            </span>
            <span
              className="categoria"
              onClick={() => scrollParaSecao(acompanharRef)}
            >
              PARA ACOMPANHAR
            </span>
            <span
              className="categoria"
              onClick={() => scrollParaSecao(acessoriosRef)}
            >
              ACESSÓRIOS
            </span>
        </div>
        </div>
        <div className="produtosContainer">
  <h3 ref={bebidasQuentesRef} className="tituloCategoria">
    BEBIDAS QUENTES
  </h3>

  {bebidasQuentes.map((item, index) => (
    <div key={index} className="cardProduto">
      <img
        src={item.imagem}
        alt={item.nome}
        className="imagemProduto"
      />

      <div className="infoProduto">
        <p className="nomeProduto">
          {item.nome} | {item.descricao}
        </p>

        <p className="precoProduto">
          R$ {item.preco}
        </p>
      </div>

      <button
        className="botaoMais"
        onClick={() => abrirProduto(item, "bebidas-quentes", index)}
        aria-label={`Adicionar ${item.nome}`}
      >
        <Plus size={14} strokeWidth={3} />
    </button>
    </div>
  ))}

  <h3 ref={bebidasGeladasRef} className="tituloCategoria">
  BEBIDAS GELADAS
</h3>

{bebidasGeladas.map((item, index) => (
  <div key={index} className="cardProduto">
    <img
      src={item.imagem}
      alt={item.nome}
      className="imagemProduto"
    />

    <div className="infoProduto">
      <p className="nomeProduto">
        {item.nome} | {item.descricao}
      </p>

      <p className="precoProduto">
        R$ {item.preco}
      </p>
    </div>

    <button
      className="botaoMais"
      onClick={() => abrirProduto(item, "bebidas-geladas", index)}
      aria-label={`Adicionar ${item.nome}`}
    >
      <Plus size={14} strokeWidth={3} />
    </button>
  </div>
))}

<h3 ref={acompanharRef} className="tituloCategoria">
  PARA ACOMPANHAR
</h3>

{acompanhamentos.map((item, index) => (
  <div key={index} className="cardProduto">
    <img
      src={item.imagem}
      alt={item.nome}
      className="imagemProduto"
    />

    <div className="infoProduto">
      <p className="nomeProduto">
        {item.nome}
      </p>

      <p className="precoProduto">
        R$ {item.preco}
      </p>
    </div>

    <button
      className="botaoMais"
      onClick={() => abrirProduto(item, "acompanhamentos", index)}
      aria-label={`Adicionar ${item.nome}`}
    >
      <Plus size={14} strokeWidth={3} />
    </button>
  </div>
))}

<h3 ref={acessoriosRef} className="tituloCategoria">
  ACESSÓRIOS
</h3>

{acessorios.map((item, index) => (
  <div key={index} className="cardProduto">
    <img
      src={item.imagem}
      alt={item.nome}
      className="imagemProduto"
    />

    <div className="infoProduto">
      <p className="nomeProduto">
        {item.nome}
      </p>

      <p className="precoProduto">
        R$ {item.preco}
      </p>
    </div>

    <button
      className="botaoMais"
      onClick={() => abrirProduto(item, "acessorios", index)}
      aria-label={`Adicionar ${item.nome}`}
    >
      <Plus size={14} strokeWidth={3} />
    </button>
  </div>
))}

</div>
{totalItens > 0 && !carrinhoAberto && (
  <button className="resumoCarrinho" onClick={abrirCarrinho}>
    <span className="resumoCarrinhoIcone">
      <ShoppingBag size={18} />
      <strong>{totalItens}</strong>
    </span>
    <span>Ver carrinho</span>
    <strong>{formatarPreco(totalPedido)}</strong>
  </button>
)}
<footer className="footer">
  <img src={logoImg} alt="Luma Coffee" className="footerLogo" />

  <div className="footerInfo">
    <div>
      <h4 className="footerSubtitulo">Institucional</h4>
      <button className="footerLink" onClick={() => navigate("/historia")}>
        História
      </button>
    </div>

    <div>
      <h4 className="footerSubtitulo">Contato</h4>
      <button className="footerLink" onClick={() => navigate("/contato")}>
        Fale conosco
      </button>
    </div>
  </div>

  <div className="footerLinha"></div>

  <p className="compraSegura">Compre seguro</p>

  <div className="pagamentos">
  <img src={LogoVisa} alt="Visa" className="logoPagamento" />
  <img src={LogoMasterCard} alt="MasterCard" className="logoPagamento" />
  <img src={LogoHipercard} alt="Hipercard" className="logoPagamento" />
  <img src={LogoElo} alt="Elo" className="logoPagamento" />
</div>

  <div className="footerLinha"></div>

  <p className="direitos">© todos os direitos reservados</p>
</footer>

      </div>
    </div>
  );
}

const bebidasQuentes = [
  {
    imagem: BQ1,
    nome: "Expresso",
    descricao: "Café 60ml",
    preco: "8,90",
  },
  {
    imagem: BQ2,
    nome: "Duplo Expresso",
    descricao: "Café 120ml",
    preco: "13,90",
  },
  {
    imagem: BQ3,
    nome: "Latte",
    descricao: "Café com leite 250ml",
    preco: "15,90",
  },
  {
    imagem: BQ4,
    nome: "Cappuccino",
    descricao: "Café cremoso 250ml",
    preco: "15,90",
  },
  {
    imagem: BQ5,
    nome: "Mocha",
    descricao: "Café com chocolate 250ml",
    preco: "17,90",
  },
  {
    imagem: BQ6,
    nome: "Chocolate Quente",
    descricao: "Cremoso 250ml",
    preco: "15,90",
  },
  {
    imagem: BQ7,
    nome: "Chai Latte",
    descricao: "Especiarias 250ml",
    preco: "17,90",
  },
];

const bebidasGeladas = [
  {
    imagem: BG1,
    nome: "Iced Latte",
    descricao: "Café gelado 300ml",
    preco: "15,90",
  },
  {
    imagem: BG2,
    nome: "Iced Caramel Latte",
    descricao: "Café gelado 300ml",
    preco: "17,90",
  },
  {
    imagem: BG3,
    nome: "Cold Brew",
    descricao: "Café extraído a frio 300ml",
    preco: "16,90",
  },
  {
    imagem: BG4,
    nome: "Frappé de Café",
    descricao: "Bebida cremosa 400ml",
    preco: "19,90",
  },
  {
    imagem: BG5,
    nome: "Chá Gelado de Pêssego",
    descricao: "Refrescante 300ml",
    preco: "13,90",
  },
  {
    imagem: BG6,
    nome: "Matcha Latte Gelado",
    descricao: "Chá verde 300ml",
    preco: "18,90",
  },
  
];
const acompanhamentos = [
  {
    imagem: C1,
    nome: "Croissant tradicional",
    descricao: "",
    preco: "10,90",
  },
  {
    imagem: C2,
    nome: "Pão de queijo",
    descricao: "",
    preco: "6,90",
  },
  {
    imagem: C3,
    nome: "Toast caprese",
    descricao: "",
    preco: "24,90",
  },
  {
    imagem: C4,
    nome: "Empada de frango",
    descricao: "",
    preco: "9,90",
  },
  {
    imagem: C5,
    nome: "Brownie de chocolate",
    descricao: "",
    preco: "10,90",
  },
  {
    imagem: C6,
    nome: "Cookie",
    descricao: "",
    preco: "7,90",
  },
  {
    imagem: C7,
    nome: "Muffin de blueberry",
    descricao: "",
    preco: "18,90",
  },
  {
    imagem: C8,
    nome: "Cinnamon roll",
    descricao: "",
    preco: "18,90",
  },
  {
    imagem: C9,
    nome: "Cheesecake de frutas vermelhas",
    descricao: "",
    preco: "22,90",
  },
];

const acessorios = [
  {
    imagem: ACC1,
    nome: "Colar Aurora em Camadas",
    preco: "34,90",
  },
  {
    imagem: ACC2,
    nome: "Pulseira Elo Brilhante",
    preco: "24,90",
  },
  {
    imagem: ACC3,
    nome: "Kit Anéis Bella Gold",
    preco: "29,90",
  },
  {
    imagem: ACC4,
    nome: "Pulseira Ônix Gold",
    preco: "27,90",
  },
  {
    imagem: ACC5,
    nome: "Colar Solaris Duplo",
    preco: "32,90",
  },
  {
    imagem: ACC6,
    nome: "Colar Celeste",
    preco: "29,90",
  },
  {
    imagem: ACC7,
    nome: "Mix de Anéis Rosé",
    preco: "27,90",
  },
];
