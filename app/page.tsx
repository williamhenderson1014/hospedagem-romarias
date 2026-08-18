"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ARTIGOS,
  POLOS,
  POUSADAS,
  ROMARIAS,
  type Polo,
} from "@/lib/dados";
import {
  Basilica,
  IconeCama,
  IconeCaminhante,
  IconeCheque,
  IconeMarcador,
  IconeOnibus,
  IconeRelogio,
  IconeSeta,
} from "@/components/icones";

const TAMANHOS = [
  { valor: 2, rotulo: "Um casal" },
  { valor: 8, rotulo: "Família ou grupo pequeno" },
  { valor: 40, rotulo: "Caravana de paróquia" },
];

const ORDEM_POLOS: Polo[] = ["aparecida", "guaratingueta", "cachoeira"];

type Estado = "enviado" | "confirmado";

export default function Pagina() {
  const [romariaId, setRomariaId] = useState("r1");
  const [grupo, setGrupo] = useState(2);
  const [pedidos, setPedidos] = useState<Record<string, Estado>>({});
  const [noites, setNoites] = useState(1);
  const relogios = useRef<number[]>([]);

  useEffect(() => {
    const guardados = relogios.current;
    return () => guardados.forEach((t) => window.clearTimeout(t));
  }, []);

  const romaria = ROMARIAS.find((r) => r.id === romariaId) ?? ROMARIAS[0];
  const quartosPedidos = Math.ceil(grupo / 2);

  function escolherRomaria(id: string) {
    setRomariaId(id);
    setPedidos({});
  }

  function pedir(pousadaId: string) {
    setPedidos((atual) => ({ ...atual, [pousadaId]: "enviado" }));
    const t = window.setTimeout(() => {
      setPedidos((atual) => ({ ...atual, [pousadaId]: "confirmado" }));
    }, 1500);
    relogios.current.push(t);
  }

  const casas = useMemo(() => {
    return POUSADAS.map((p) => {
      const base = p.livres[romaria.id] ?? 0;
      const confirmado = pedidos[p.id] === "confirmado";
      const livres = Math.max(0, base - (confirmado ? quartosPedidos : 0));
      const cabe = p.maiorGrupo >= grupo && base >= quartosPedidos;
      return { ...p, livres, cabe, estado: pedidos[p.id] };
    }).sort((a, b) => {
      if (a.cabe !== b.cabe) return a.cabe ? -1 : 1;
      return a.distancia[romaria.polo] - b.distancia[romaria.polo];
    });
  }, [romaria, grupo, pedidos, quartosPedidos]);

  const totalLivres = casas.reduce((soma, c) => soma + c.livres, 0);
  const casasQueCabem = casas.filter((c) => c.cabe).length;
  const ordemDoRoteiro =
    noites === 1
      ? [romaria.polo]
      : [romaria.polo, ...ORDEM_POLOS.filter((p) => p !== romaria.polo)];

  return (
    <>
      <header className="cabecalho">
        <div className="envelope cabecalhoLinha">
          <div className="marca">
            <span className="marcaNome">Rota Católica</span>
            <span className="marcaPonto" />
            <span className="marcaCauda">Vale do Paraíba</span>
          </div>
          <nav className="menu">
            <a href="#romarias">Romarias</a>
            <a href="#hospedagem">Hospedagem</a>
            <a href="#roteiro">Roteiro</a>
            <a href="#diario">Diário</a>
          </nav>
        </div>
      </header>

      <section className="abertura">
        <div className="envelope aberturaGrade">
          <div>
            <div className="etiqueta sobe" style={{ animationDelay: "0.05s" }}>
              <span />
              Hospedagem, roteiros e guias da região
            </div>
            <h1 className="aberturaTitulo sobe" style={{ animationDelay: "0.14s" }}>
              A busca começa pela <em>romaria</em>, não pela data.
            </h1>
            <p className="aberturaTexto sobe" style={{ animationDelay: "0.24s" }}>
              O calendário de quem sobe o Vale já existe e é público. Aqui ele fica na
              frente da hospedagem, para que cada casa da região apareça exatamente no
              fim de semana em que ela enche.
            </p>
            <div className="aberturaAcoes sobe" style={{ animationDelay: "0.34s" }}>
              <a className="botaoOuro" href="#romarias">
                Ver o calendário
                <IconeSeta />
              </a>
              <p className="aberturaNota">
                A disponibilidade é uma só. O que sai daqui sai do quadro do hoteleiro
                no mesmo instante.
              </p>
            </div>
          </div>
          <div className="aberturaArte">
            <Basilica className="tracoBasilica" />
          </div>
        </div>
      </section>

      <section className="secao" id="romarias">
        <div className="envelope">
          <div className="cabecaSecao">
            <div>
              <div className="contadorSecao">O ano do romeiro</div>
              <h2 className="tituloSecao">O calendário já vem com data marcada</h2>
              <p className="linhaSecao">
                Cada romaria traz um tipo de hóspede diferente, e é isso que decide
                quantas noites ele fica e que tipo de casa serve para ele. Escolha uma
                para ver o que ainda está de pé.
              </p>
            </div>
          </div>

          <div className="trilho">
            {ROMARIAS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => escolherRomaria(r.id)}
                className={`cartaoRomaria${r.id === romaria.id ? " cartaoAtivo" : ""}`}
              >
                <div className="romariaData">{r.periodo}</div>
                <div className="romariaNome">{r.nome}</div>
                <div className="romariaOrigem">{r.origem}</div>
                <div className="romariaRodape">
                  {r.id === "r2" ? <IconeCaminhante /> : <IconeOnibus />}
                  {r.chegada}
                </div>
              </button>
            ))}
          </div>

          <div className="painel">
            <div>
              <div className="painelTitulo">{romaria.nome}</div>
              <p className="painelTexto">
                {romaria.observacao} Destino da vez: {POLOS[romaria.polo].nome}, em{" "}
                {POLOS[romaria.polo].cidade}.
              </p>
            </div>
            <div className="painelNumeros">
              <div className="painelNumero">
                <strong>{romaria.noites}</strong>
                <span>{romaria.noites === 1 ? "noite" : "noites"}</span>
              </div>
              <div className="painelNumero">
                <strong>{totalLivres}</strong>
                <span>quartos livres</span>
              </div>
              <div className="painelNumero">
                <strong>{casasQueCabem}</strong>
                <span>casas servem</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="secao secaoClara" id="hospedagem">
        <div className="envelope">
          <div className="cabecaSecao">
            <div>
              <div className="contadorSecao">Hospedagem</div>
              <h2 className="tituloSecao">Quem ainda tem quarto para essas noites</h2>
              <p className="linhaSecao">
                A lista responde à romaria escolhida e ao tamanho do grupo. O pedido vai
                para o hoteleiro, ele confirma, e o quarto sai da praça na mesma hora.
              </p>
            </div>
          </div>

          <div className="filtros">
            <span className="filtroRotulo">Quem viaja:</span>
            {TAMANHOS.map((t) => (
              <button
                key={t.valor}
                type="button"
                onClick={() => setGrupo(t.valor)}
                className={`chip${grupo === t.valor ? " chipAtivo" : ""}`}
              >
                {t.rotulo}
              </button>
            ))}
          </div>

          <div className="lista">
            {casas.map((c) => {
              const proporcao = Math.round((c.livres / c.quartos) * 100);
              return (
                <article
                  key={c.id}
                  className={`hospedagem${c.cabe ? "" : " hospedagemFora"}`}
                >
                  <div>
                    <div className="hospedagemNome">{c.nome}</div>
                    <div className="hospedagemMeta">
                      <IconeMarcador />
                      {c.tipo} em {c.cidade}, a{" "}
                      {String(c.distancia[romaria.polo]).replace(".", ",")} km do{" "}
                      {POLOS[romaria.polo].nome}
                    </div>
                    <div className="hospedagemMeta">
                      <IconeRelogio />
                      {c.respondeEm}
                    </div>
                    <span className="selo">{c.selo}</span>
                  </div>

                  <div>
                    <div className="barraTopo">
                      <span>
                        <b>{c.livres}</b> de {c.quartos} quartos
                      </span>
                      <span>{proporcao}%</span>
                    </div>
                    <div className="barra">
                      <div className="barraDentro" style={{ width: `${proporcao}%` }} />
                    </div>
                    <div className="barraNota">
                      {c.cabe
                        ? `Comporta até ${c.maiorGrupo} pessoas de uma vez`
                        : c.maiorGrupo < grupo
                          ? `Não recebe grupo desse tamanho, o teto da casa é ${c.maiorGrupo}`
                          : "Não tem quartos suficientes para esse grupo nessas datas"}
                    </div>
                  </div>

                  <div className="acaoLado">
                    <div className="preco">R$ {c.diaria}</div>
                    <div className="precoNota">por quarto, por noite</div>
                    {c.estado === undefined && (
                      <button
                        type="button"
                        className="botaoPedir"
                        disabled={!c.cabe}
                        onClick={() => pedir(c.id)}
                      >
                        Pedir {quartosPedidos}{" "}
                        {quartosPedidos === 1 ? "quarto" : "quartos"}
                      </button>
                    )}
                    {c.estado === "enviado" && (
                      <div className="estadoPedido aguardando">
                        <span className="pontoPulsa" />
                        Aguardando o hoteleiro
                      </div>
                    )}
                    {c.estado === "confirmado" && (
                      <div className="estadoPedido confirmado">
                        <IconeCheque />
                        Confirmado pela casa
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {grupo === 40 && (
            <div className="avisoGrupo">
              <IconeOnibus />
              <div>
                <strong>Pedido de caravana em uma tacada</strong>
                {casasQueCabem > 0 ? (
                  <p>
                    Quando o ônibus da paróquia sobe com quarenta pessoas, o organizador
                    não reserva quarto a quarto. Ele diz o tamanho do grupo e as noites,
                    e o mesmo pedido vai para as {casasQueCabem} casas que comportam o
                    bloco inteiro. Quem responder primeiro fica com o grupo.
                  </p>
                ) : (
                  <p>
                    Nesse fim de semana nenhuma casa da lista segura o bloco inteiro
                    sozinha, e é justamente aí que a caravana costuma ir parar no
                    WhatsApp. O pedido então se divide entre casas vizinhas e volta como
                    uma resposta só, em vez de dez ligações feitas pelo organizador.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="secao" id="roteiro">
        <div className="envelope">
          <div className="cabecaSecao">
            <div>
              <div className="contadorSecao">Roteiro</div>
              <h2 className="tituloSecao">
                A primeira noite o romeiro resolve. A segunda é a que se vende
              </h2>
              <p className="linhaSecao">
                O Vale não tem um destino, tem três, e a distância entre eles é curta.
                Quem dorme uma noite conhece um. Quem dorme duas conhece os três.
              </p>
            </div>
            <div className="filtros" style={{ marginBottom: 0 }}>
              <span className="filtroRotulo">Quantas noites:</span>
              <button
                type="button"
                onClick={() => setNoites(1)}
                className={`chip${noites === 1 ? " chipAtivo" : ""}`}
              >
                Uma noite
              </button>
              <button
                type="button"
                onClick={() => setNoites(2)}
                className={`chip${noites === 2 ? " chipAtivo" : ""}`}
              >
                Duas noites
              </button>
            </div>
          </div>

          <div className="roteiroGrade">
            {ORDEM_POLOS.map((chave, i) => {
              const posicao = ordemDoRoteiro.indexOf(chave);
              const aceso = posicao >= 0;
              return (
                <article
                  key={chave}
                  className={`polo${aceso ? " poloAceso" : " poloApagado"}`}
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <div className="poloOrdem">
                    {aceso ? `Parada ${posicao + 1}` : "Fica de fora"}
                  </div>
                  <div className="poloNome">{POLOS[chave].nome}</div>
                  <div className="poloCidade">{POLOS[chave].cidade}</div>
                  <p className="poloSobre">{POLOS[chave].sobre}</p>
                </article>
              );
            })}
          </div>

          <p className="resultadoRoteiro">
            {noites === 1 ? (
              <>
                Com uma noite o roteiro cabe em <b>uma parada</b>. O romeiro reza, almoça
                e volta para o ônibus, e a região fica com a diária mais barata do fim de
                semana.
              </>
            ) : (
              <>
                Com duas noites o mesmo grupo alcança <b>as três paradas</b> sem correr,
                e a segunda diária é onde a conta da região vira. É isso que o roteiro
                publicado tem que empurrar, não a busca por preço.
              </>
            )}
          </p>
        </div>
      </section>

      <section className="secao secaoClara" id="diario">
        <div className="envelope">
          <div className="cabecaSecao">
            <div>
              <div className="contadorSecao">Diário do Vale</div>
              <h2 className="tituloSecao">Cada texto termina onde a viagem começa</h2>
              <p className="linhaSecao">
                O que traz gente do Google é o texto sobre a data. O que transforma essa
                gente em reserva é o texto terminar dentro da lista de quartos daquela
                data, e não numa página de contato.
              </p>
            </div>
          </div>

          <div className="artigos">
            {ARTIGOS.map((a) => {
              const alvo = ROMARIAS.find((r) => r.id === a.romaria);
              return (
                <button
                  key={a.id}
                  type="button"
                  className="artigo"
                  onClick={() => {
                    escolherRomaria(a.romaria);
                    document
                      .getElementById("hospedagem")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <div className="artigoLeitura">{a.leitura}</div>
                  <div className="artigoTitulo">{a.titulo}</div>
                  <p className="artigoLinha">{a.linha}</p>
                  <div className="artigoElo">
                    <IconeCama />
                    Onde dormir em {alvo?.periodo}
                    <IconeSeta />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="rodape">
        <div className="envelope">
          <div className="rodapeGrade">
            <div>
              <div className="rodapeMarca">Rota Católica</div>
              <p className="rodapeTexto">
                Hospedagem, roteiros e guias do turismo católico no Vale do Paraíba,
                organizados pelo calendário que já move a região. Aparecida,
                Guaratinguetá, Cachoeira Paulista e as cidades entre elas.
              </p>
            </div>
            <p className="rodapeNota">
              Os nomes de casas, as datas e os números desta página são exemplos, criados
              apenas para mostrar como a busca por romaria funciona na prática. Nenhum
              valor aqui é uma cotação e nenhuma casa listada existe com esse nome.
            </p>
          </div>
          <div className="rodapeFim">
            <span>Rota Católica, 2026</span>
            <span>Vale do Paraíba, São Paulo</span>
          </div>
        </div>
      </footer>
    </>
  );
}
