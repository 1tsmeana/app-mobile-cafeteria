import { useMemo, useState } from "react";
import { ArrowLeft, ChevronDown, Clock, ReceiptText, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

import logo from "../assets/logo.png";
import "./MeusPedidos.css";

const CHAVE_PEDIDOS = "lumeCoffeePedidos";

const carregarPedidos = () => {
  try {
    const pedidosSalvos = localStorage.getItem(CHAVE_PEDIDOS);
    return pedidosSalvos ? JSON.parse(pedidosSalvos) : [];
  } catch {
    return [];
  }
};

const formatarPreco = (valor) =>
  Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

const formatarData = (data) =>
  new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(data));

const tipoPedidoLabel = (tipo) =>
  tipo === "naLoja" ? "Consumir na loja" : "Retirada";

export default function MeusPedidos() {
  const navigate = useNavigate();
  const [pedidoAberto, setPedidoAberto] = useState(null);
  const pedidos = useMemo(() => carregarPedidos(), []);

  return (
    <div className="pedidosPage">
      <div className="pedidosContainer">
        <header className="pedidosTopo">
          <button
            className="pedidosVoltar"
            onClick={() => navigate("/cardapio")}
            aria-label="Voltar"
          >
            <ArrowLeft size={20} />
          </button>

          <img src={logo} alt="Luma Coffee" className="pedidosLogo" />

          <div className="pedidosTituloBox">
            <span>Historico</span>
            <h1>Meus pedidos</h1>
          </div>
        </header>

        <main className="pedidosConteudo">
          {pedidos.length === 0 ? (
            <section className="pedidosVazio">
              <ShoppingBag size={46} />
              <h2>Nenhum pedido ainda</h2>
              <p>Quando voce finalizar um pedido no carrinho, ele aparece aqui.</p>
              <button onClick={() => navigate("/cardapio")}>Ver cardapio</button>
            </section>
          ) : (
            <>
              <section className="pedidosResumo">
                <div>
                  <span>Total de pedidos</span>
                  <strong>{pedidos.length}</strong>
                </div>
                <div>
                  <span>Ultimo pedido</span>
                  <strong>{formatarPreco(pedidos[0].total)}</strong>
                </div>
              </section>

              <div className="pedidosLista">
                {pedidos.map((pedido, index) => {
                  const aberto = pedidoAberto === pedido.id;
                  const numeroPedido = String(pedidos.length - index).padStart(3, "0");

                  return (
                    <article className="pedidoCard" key={pedido.id}>
                      <button
                        className="pedidoCabecalho"
                        onClick={() => setPedidoAberto(aberto ? null : pedido.id)}
                      >
                        <div className="pedidoIcone">
                          <ReceiptText size={20} />
                        </div>

                        <div className="pedidoInfo">
                          <div className="pedidoLinhaTitulo">
                            <h2>Pedido #{numeroPedido}</h2>
                            <ChevronDown
                              size={18}
                              className={aberto ? "pedidoSeta aberta" : "pedidoSeta"}
                            />
                          </div>

                          <p>
                            {tipoPedidoLabel(pedido.tipo)} - {pedido.totalItens} item
                            {pedido.totalItens === 1 ? "" : "s"}
                          </p>
                        </div>
                      </button>

                      <div className="pedidoMeta">
                        <span className="pedidoStatus">
                          <Clock size={14} />
                          {pedido.status}
                        </span>
                        <strong>{formatarPreco(pedido.total)}</strong>
                      </div>

                      {aberto && (
                        <div className="pedidoDetalhes">
                          <div className="pedidoData">
                            <span>Finalizado em</span>
                            <strong>{formatarData(pedido.data)}</strong>
                          </div>

                          <div className="pedidoItens">
                            {pedido.itens.map((item) => (
                              <div className="pedidoItem" key={item.id}>
                                <img src={item.imagem} alt={item.nome} />
                                <div>
                                  <p>{item.nome}</p>
                                  {item.descricao && <span>{item.descricao}</span>}
                                  <strong>
                                    {item.quantidade}x - {formatarPreco(
                                      Number(String(item.preco).replace(",", ".")) *
                                        item.quantidade
                                    )}
                                  </strong>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="pedidoPagamento">
                            <span>Pagamento</span>
                            <strong>No balcao da loja</strong>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
