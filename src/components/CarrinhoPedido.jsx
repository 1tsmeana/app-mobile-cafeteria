import { CheckCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import "./CarrinhoPedido.css";

const precoParaNumero = (preco) => Number(String(preco).replace(",", "."));

const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

export default function CarrinhoPedido({
  aberto,
  modo,
  produtoSelecionado,
  quantidade,
  itens,
  totalItens,
  totalPedido,
  tipoPedido,
  pedidoFinalizado,
  alterarQuantidade,
  adicionarProduto,
  fechar,
  abrirCarrinho,
  aumentarItem,
  diminuirItem,
  removerItem,
  finalizarPedido,
  novoPedido,
}) {
  if (!aberto) {
    return null;
  }

  const estaSelecionandoProduto = modo === "produto" && produtoSelecionado;
  const carrinhoVazio = itens.length === 0;
  const pedidoNaLoja = tipoPedido === "naLoja";
  const tituloAtendimento = pedidoNaLoja ? "Consumir na loja" : "Retirada";
  const descricaoAtendimento = pedidoNaLoja
    ? "Pedido para consumir na loja. Pagamento no balcao."
    : "Pedido para retirada. Pagamento no balcao.";

  return (
    <div className="carrinhoOverlay" onClick={fechar}>
      <div className="carrinhoPainel" onClick={(event) => event.stopPropagation()}>
        <div className="carrinhoTopo">
          <div>
            <span className="carrinhoLegenda">
              {estaSelecionandoProduto ? "Adicionar ao pedido" : "Seu pedido"}
            </span>
            <h2 className="carrinhoTitulo">
              {estaSelecionandoProduto ? produtoSelecionado.nome : "Carrinho"}
            </h2>
          </div>

          <button className="carrinhoIconButton" onClick={fechar} aria-label="Fechar">
            <X size={18} />
          </button>
        </div>

        {pedidoFinalizado ? (
          <div className="pedidoConfirmado">
            <CheckCircle size={48} />
            <h3>Pedido enviado!</h3>
            <p>
              {descricaoAtendimento}
            </p>
            <button className="carrinhoBotaoPrimario" onClick={novoPedido}>
              Fazer novo pedido
            </button>
          </div>
        ) : estaSelecionandoProduto ? (
          <>
            <div className="produtoSelecionado">
              <img
                src={produtoSelecionado.imagem}
                alt={produtoSelecionado.nome}
                className="produtoSelecionadoImagem"
              />
              <div>
                <p className="produtoSelecionadoNome">{produtoSelecionado.nome}</p>
                {produtoSelecionado.descricao && (
                  <p className="produtoSelecionadoDescricao">
                    {produtoSelecionado.descricao}
                  </p>
                )}
                <strong className="produtoSelecionadoPreco">
                  {formatarPreco(precoParaNumero(produtoSelecionado.preco))}
                </strong>
              </div>
            </div>

            <div className="quantidadeBox">
              <span>Quantidade</span>
              <div className="quantidadeControle">
                <button
                  className="quantidadeBotao"
                  onClick={() => alterarQuantidade(Math.max(1, quantidade - 1))}
                  aria-label="Diminuir quantidade"
                >
                  <Minus size={16} />
                </button>
                <strong>{quantidade}</strong>
                <button
                  className="quantidadeBotao"
                  onClick={() => alterarQuantidade(quantidade + 1)}
                  aria-label="Aumentar quantidade"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="carrinhoResumoLinha">
              <span>Subtotal</span>
              <strong>
                {formatarPreco(precoParaNumero(produtoSelecionado.preco) * quantidade)}
              </strong>
            </div>

            <button className="carrinhoBotaoPrimario" onClick={adicionarProduto}>
              Adicionar ao carrinho
            </button>

            {totalItens > 0 && (
              <button className="carrinhoBotaoSecundario" onClick={abrirCarrinho}>
                Ver carrinho ({totalItens})
              </button>
            )}
          </>
        ) : (
          <>
            {carrinhoVazio ? (
              <div className="carrinhoVazio">
                <ShoppingBag size={42} />
                <h3>Seu carrinho esta vazio</h3>
                <p>Escolha seus cafes, acompanhamentos ou acessorios no cardapio.</p>
              </div>
            ) : (
              <>
                <div className="listaCarrinho">
                  {itens.map((item) => (
                    <div className="itemCarrinho" key={item.id}>
                      <img src={item.imagem} alt={item.nome} className="itemImagem" />

                      <div className="itemInfo">
                        <p className="itemNome">{item.nome}</p>
                        <strong className="itemPreco">
                          {formatarPreco(precoParaNumero(item.preco) * item.quantidade)}
                        </strong>
                      </div>

                      <div className="itemAcoes">
                        <div className="itemQuantidade">
                          <button
                            onClick={() => diminuirItem(item.id)}
                            aria-label="Diminuir item"
                          >
                            <Minus size={13} />
                          </button>
                          <span>{item.quantidade}</span>
                          <button
                            onClick={() => aumentarItem(item.id)}
                            aria-label="Aumentar item"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <button
                          className="removerItem"
                          onClick={() => removerItem(item.id)}
                          aria-label="Remover item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="retiradaBox">
                  <strong>{tituloAtendimento}</strong>
                  <span>{descricaoAtendimento}</span>
                </div>

                <div className="carrinhoTotal">
                  <span>Total</span>
                  <strong>{formatarPreco(totalPedido)}</strong>
                </div>

                <button className="carrinhoBotaoPrimario" onClick={finalizarPedido}>
                  Finalizar pedido
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
