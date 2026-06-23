import { ArrowLeft, Coffee, Heart, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

import historiaHero from "../assets/H1.png";
import historiaEspaco from "../assets/H2.png";
import "./Historia.css";

const secoesHistoria = [
  {
    titulo: "Nossa História",
    texto: [
      "Acreditamos que o café é muito mais do que uma bebida. Ele está presente em encontros, conversas, ideias e momentos que merecem ser lembrados.",
      "Foi desse pensamento que nasceu a Luma Coffee: o desejo de criar um espaço acolhedor, onde a qualidade dos ingredientes se encontrasse com experiências simples, mas especiais.",
      "Em cada detalhe, buscamos unir o conforto dos cafés de bairro à paixão pelos cafés especiais, criando um ambiente que convida as pessoas a desacelerar, apreciar o momento e aproveitar cada xícara.",
    ],
  },
  {
    titulo: "Como Tudo Começou",
    texto: [
      "A Luma Coffee surgiu da vontade de transformar a pausa para o café em uma experiência completa.",
      "Inspirados pela cultura das cafeterias artesanais e pela valorização dos pequenos momentos do dia, idealizamos um espaço onde sabor, conforto e conexão estivessem presentes em cada detalhe.",
      "Desde o início, nosso propósito foi simples: oferecer produtos de qualidade em um ambiente pensado para fazer as pessoas se sentirem bem-vindas.",
    ],
  },
  {
    titulo: "Nosso Espaço",
    texto: [
      "Acreditamos que um bom café merece um ambiente à altura.",
      "Por isso, cada elemento da Luma Coffee foi pensado para transmitir aconchego, tranquilidade e autenticidade. A iluminação suave, os materiais naturais e os espaços acolhedores foram escolhidos para criar uma atmosfera que convida à permanência.",
      "Aqui, cada visita pode ser uma reunião de trabalho, uma conversa entre amigos ou apenas um momento de pausa na rotina.",
    ],
  },
  {
    titulo: "Café com Propósito",
    texto: [
      "Selecionamos cuidadosamente nossos grãos para garantir bebidas equilibradas, aromáticas e preparadas com atenção aos detalhes.",
      "Valorizamos processos artesanais, ingredientes de qualidade e o respeito ao tempo necessário para que cada preparo entregue sua melhor experiência.",
      "Para nós, um café especial não está apenas na origem dos grãos, mas também no cuidado presente em cada etapa.",
    ],
  },
  {
    titulo: "Confeitaria Artesanal",
    texto: [
      "Acompanhar um bom café com algo feito com carinho faz parte da experiência.",
      "Nossa confeitaria foi pensada para oferecer sabores que despertam memórias e transformam pequenos momentos em ocasiões especiais.",
      "Cada receita é preparada buscando equilíbrio entre tradição, qualidade e aquele toque acolhedor que faz toda diferença.",
    ],
  },
  {
    titulo: "O Que Buscamos",
    texto: [
      "Buscamos criar experiências que aproximam pessoas.",
      "Valorizamos a qualidade, a hospitalidade e a simplicidade. Acreditamos que grandes momentos podem nascer de uma conversa, de uma pausa inesperada ou de uma xícara compartilhada.",
      "Mais do que servir café, queremos fazer parte das histórias que acontecem ao redor dele.",
    ],
  },
];

const destaques = [
  { icone: Coffee, texto: "Cafés especiais" },
  { icone: Home, texto: "Ambiente acolhedor" },
  { icone: Heart, texto: "Receitas artesanais" },
];

export default function Historia() {
  const navigate = useNavigate();

  return (
    <div className="historiaPage">
      <div className="historiaContainer">
        <header className="historiaHero">
          <button
            className="historiaVoltar"
            onClick={() => navigate("/cardapio")}
            aria-label="Voltar"
          >
            <ArrowLeft size={20} />
          </button>

          <img src={historiaHero} alt="Ambiente da Luma Coffee" className="historiaHeroImagem" />
          <div className="historiaHeroOverlay" />

          <div className="historiaHeroConteudo">
            <span>Institucional</span>
            <h1>Nossa História</h1>
            <p>Um espaço criado para transformar pausas simples em momentos especiais.</p>
          </div>
        </header>

        <main className="historiaConteudo">
          <section className="historiaDestaques">
            {destaques.map(({ icone: Icone, texto }) => (
              <div className="historiaDestaque" key={texto}>
                <Icone size={18} />
                <span>{texto}</span>
              </div>
            ))}
          </section>

          {secoesHistoria.map((secao, index) => (
            <section
              className={index === 0 ? "historiaSecao historiaSecaoPrincipal" : "historiaSecao"}
              key={secao.titulo}
            >
              <span className="historiaNumero">{String(index + 1).padStart(2, "0")}</span>
              <h2>{secao.titulo}</h2>
              {secao.texto.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </section>
          ))}

          <section className="historiaImagemFinal">
            <img src={historiaEspaco} alt="Detalhes acolhedores da Luma Coffee" />
            <div>
              <span>Luma Coffee</span>
              <strong>Feito para ficar um pouco mais.</strong>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
