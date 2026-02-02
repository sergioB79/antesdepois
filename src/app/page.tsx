import Reveal from "./Reveal";

export default function Home() {
  return (
    <div className="bg-[var(--paper)] text-[var(--ink)]">
      <header className="border-b border-[var(--line)] bg-[var(--paper-strong)]">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <div className="text-lg font-semibold tracking-tight">AntesDepois.studio</div>
          <nav className="hidden items-center gap-6 text-sm font-medium uppercase tracking-[0.2em] md:flex">
            <a href="#como-funciona" className="hover:text-[var(--accent)]">
              Como funciona
            </a>
            <a href="#antes-depois" className="hover:text-[var(--accent)]">
              Antes/Depois
            </a>
            <a href="#faq" className="hover:text-[var(--accent)]">
              FAQ
            </a>
            <a href="#contacto" className="hover:text-[var(--accent)]">
              Contacto
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6">
        <section className="relative overflow-hidden border-x border-b border-[var(--line)] bg-[var(--paper-strong)] px-6 py-16 md:py-20">
          <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
          <div className="relative grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                  AntesDepois.studio
                </p>
                <h1 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
                  Refazemos sites antes de falar contigo.
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-[var(--ink-muted)]">
                  Mostramos uma versão melhor do teu site para que decidas com base em algo real —
                  não em promessas, apresentações ou PDFs.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#como-funciona"
                    className="inline-flex items-center justify-center rounded-sm bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[var(--accent-dark)]"
                  >
                    Ver como funciona
                  </a>
                  <a
                    href="#contacto"
                    className="inline-flex items-center justify-center rounded-sm border border-[var(--ink)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Pedir avaliação
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid gap-4 rounded-sm border border-[var(--line)] bg-white/90 p-6">
                <div className="border-b border-[var(--line)] pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ink-muted)]">
                    O que fazemos
                  </p>
                  <p className="mt-3 text-sm leading-relaxed">
                    Refazemos sites maus, confusos ou desactualizados. Trabalhamos com método, mostramos o
                    resultado antes de pedir decisão.
                  </p>
                </div>
                <div className="border-b border-[var(--line)] pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ink-muted)]">
                    Para quem
                  </p>
                  <p className="mt-3 text-sm leading-relaxed">
                    Negócios que precisam de clareza, credibilidade e um site que funcione sem ruído.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ink-muted)]">
                    Resultado
                  </p>
                  <p className="mt-3 text-sm leading-relaxed">
                    Um protótipo funcional e um caminho claro para avançar — sem pressão e sem conversa vazia.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="problema" className="border-x border-b border-[var(--line)] bg-white px-6 py-16">
          <Reveal>
            <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">O problema</p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl">
                  A maioria dos sites não está errada. Está confusa.
                </h2>
              </div>
              <div className="space-y-4 text-lg leading-relaxed text-[var(--ink-muted)]">
                <p>
                  Demasiada informação. Pouca hierarquia. Nenhuma orientação para quem chega.
                </p>
                <p>
                  O resultado é simples: o site existe, mas não trabalha.
                </p>
                <p>
                  Não julgamos o passado — mostramos como fica quando a estrutura passa a servir o conteúdo.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="abordagem" className="border-x border-b border-[var(--line)] bg-[var(--paper-strong)] px-6 py-16">
          <Reveal>
            <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                  A nossa abordagem
                </p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl">
                  Nós não começamos com reuniões longas. Começamos a trabalhar.
                </h2>
              </div>
              <div className="space-y-4 text-lg leading-relaxed text-[var(--ink-muted)]">
                <p>
                  Analisamos o site existente, refazemos a estrutura e mostramos uma alternativa concreta.
                </p>
                <p>
                  Só depois falamos. O foco é clareza, leitura e funcionamento.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="como-funciona" className="border-x border-b border-[var(--line)] bg-white px-6 py-16">
          <Reveal>
            <div className="grid gap-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Como funciona</p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl">Mostramos. Tu decides.</h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {[
                  {
                    step: "01",
                    title: "Analisamos o site existente",
                    text: "O conteúdo, a estrutura, a clareza e a forma como é apresentado.",
                  },
                  {
                    step: "02",
                    title: "Criamos um protótipo melhorado",
                    text: "Uma versão mais clara, mais legível e mais eficaz.",
                  },
                  {
                    step: "03",
                    title: "Enviamos um link privado",
                    text: "Para veres com calma, no teu tempo, sem pressão.",
                  },
                  {
                    step: "04",
                    title: "Decides com base em algo real",
                    text: "Se fizer sentido, avançamos. Se não fizer, ficas com a referência.",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex gap-4 border border-[var(--line)] bg-[var(--paper-strong)] p-6"
                  >
                    <div className="text-2xl font-semibold text-[var(--accent)]">{item.step}</div>
                    <div>
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      <p className="mt-2 text-base leading-relaxed text-[var(--ink-muted)]">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section id="antes-depois" className="border-x border-b border-[var(--line)] bg-[var(--paper-strong)] px-6 py-16">
          <Reveal>
            <div className="grid gap-10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Antes / Depois</p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl">Aqui não mostramos teoria. Mostramos diferença.</h2>
                <p className="mt-4 text-lg leading-relaxed text-[var(--ink-muted)]">
                  Antes: sites confusos, desorganizados, pouco claros. Depois: estrutura, hierarquia e leitura.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="border border-[var(--line)] bg-white p-6">
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ink-muted)]">
                      Antes
                    </span>
                    <span className="text-sm font-semibold text-[var(--accent)]">Confusão</span>
                  </div>
                  <div className="mt-6 grid gap-2 text-sm text-[var(--ink-muted)]">
                    <div className="flex gap-2">
                      <div className="h-3 w-2/5 rounded bg-[var(--line)]" />
                      <div className="h-3 w-1/4 rounded bg-[var(--line)] opacity-70" />
                      <div className="h-3 w-1/5 rounded bg-[var(--line)]" />
                    </div>
                    <div className="h-3 w-11/12 rounded bg-[var(--line)]" />
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded bg-[var(--line)]" />
                      <div className="h-3 w-2/3 rounded bg-[var(--line)]" />
                    </div>
                    <div className="grid gap-1">
                      <div className="h-3 w-3/5 rounded bg-[var(--line)]" />
                      <div className="h-3 w-4/5 rounded bg-[var(--line)] opacity-80" />
                      <div className="h-3 w-2/5 rounded bg-[var(--line)]" />
                    </div>
                    <div className="h-24 rounded bg-[var(--line)]" />
                    <div className="flex gap-2">
                      <div className="h-3 w-1/3 rounded bg-[var(--line)]" />
                      <div className="h-3 w-1/2 rounded bg-[var(--line)] opacity-60" />
                    </div>
                    <div className="relative mt-1 h-10 rounded bg-[var(--line)]">
                      <div className="absolute left-3 top-2 h-3 w-1/2 rounded bg-white/60" />
                      <div className="absolute right-2 top-6 h-2 w-1/3 rounded bg-white/50" />
                    </div>
                    <div className="-mt-2 h-3 w-4/6 rounded bg-[var(--line)]" />
                  </div>
                  <p className="mt-6 text-sm leading-relaxed text-[var(--ink-muted)]">
                    Informação espalhada, pouca hierarquia e nenhum caminho claro para quem chega.
                  </p>
                </div>
                <div className="border-2 border-[var(--accent)] bg-white p-6 shadow-[10px_10px_0_var(--accent)]">
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                      Depois
                    </span>
                    <span className="text-sm font-semibold text-[var(--accent)]">Estrutura</span>
                  </div>
                  <div className="mt-6 grid gap-4">
                    <div className="flex items-center justify-between rounded border border-[var(--line)] bg-white px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                      <span>Menu</span>
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)]/60" />
                    </div>
                    <div className="grid gap-2">
                      <div className="h-3 w-1/3 rounded bg-[var(--accent)]/25" />
                      <div className="h-3 w-3/4 rounded bg-[var(--accent)]/25" />
                    </div>
                    <div className="grid gap-3 rounded border border-[var(--line)] bg-[var(--paper-strong)]/70 p-4">
                      <div className="h-3 w-2/5 rounded bg-[var(--accent)]/25" />
                      <div className="h-10 rounded bg-[var(--accent)]/20" />
                      <div className="h-3 w-1/2 rounded bg-[var(--accent)]/20" />
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="rounded border border-[var(--line)] bg-white p-3">
                        <div className="h-3 w-2/3 rounded bg-[var(--accent)]/25" />
                        <div className="mt-2 h-3 w-4/5 rounded bg-[var(--accent)]/20" />
                      </div>
                      <div className="rounded border border-[var(--line)] bg-white p-3">
                        <div className="h-3 w-1/2 rounded bg-[var(--accent)]/25" />
                        <div className="mt-2 h-3 w-3/4 rounded bg-[var(--accent)]/20" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-28 rounded bg-[var(--accent)]/80" />
                      <div className="h-9 w-24 rounded border border-[var(--line)] bg-white" />
                    </div>
                  </div>
                  <p className="mt-6 text-sm leading-relaxed text-[var(--ink-muted)]">
                    Hierarquia visível, leitura limpa e um percurso lógico para o visitante.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="exemplos" className="border-x border-b border-[var(--line)] bg-white px-6 py-16">
          <Reveal>
            <div className="grid gap-10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Exemplos de transformação</p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl">Casos reais. Nomes omitidos.</h2>
                <p className="mt-4 text-lg leading-relaxed text-[var(--ink-muted)]">
                  Não mostramos portefólio público. Mostramos o tipo de transformação que fazemos — porque é isso que interessa avaliar.
                </p>
              </div>
              <div className="grid gap-6">
                {[
                  {
                    title: "Caso 1",
                    before:
                      "Site confuso, com demasiada informação na primeira página e pouca orientação para quem chega pela primeira vez.",
                    after:
                      "Estrutura clara, leitura simples e foco no essencial. O visitante percebe rapidamente quem é o negócio e o que faz.",
                    changes: ["Conteúdo reorganizado por prioridade", "Navegação simplificada", "Melhor leitura em mobile"],
                  },
                  {
                    title: "Caso 2",
                    before:
                      "Site visualmente pesado, textos longos e hierarquia pouco clara. Dificuldade em encontrar contactos ou próximos passos.",
                    after:
                      "Apresentação mais limpa, informação bem separada e chamadas à acção claras, sem pressão.",
                    changes: ["Redução de ruído visual", "Separação clara de serviços", "Contacto mais visível e acessível"],
                  },
                  {
                    title: "Caso 3",
                    before:
                      "Site antigo, pouco adaptado a ecrãs pequenos e com imagem que já não representava bem o negócio.",
                    after:
                      "Layout actualizado, leitura fluida em qualquer dispositivo e apresentação alinhada com a realidade actual da empresa.",
                    changes: ["Estrutura mobile-first", "Conteúdo afinado", "Melhor coerência visual"],
                  },
                ].map((item) => (
                  <div key={item.title} className="border border-[var(--line)] bg-[var(--paper-strong)] p-6">
                    <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ink-muted)]">
                        Transformação
                      </span>
                    </div>
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Antes</p>
                        <p className="text-base leading-relaxed text-[var(--ink-muted)]">{item.before}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Depois</p>
                        <p className="text-base leading-relaxed text-[var(--ink-muted)]">{item.after}</p>
                      </div>
                    </div>
                    <div className="mt-6 border-t border-[var(--line)] pt-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ink-muted)]">O que mudou</p>
                      <div className="mt-3 grid gap-2 text-sm text-[var(--ink-muted)]">
                        {item.changes.map((change) => (
                          <div key={change} className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                            <span>{change}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border border-[var(--line)] bg-white p-6">
                <div className="space-y-2 text-base leading-relaxed text-[var(--ink-muted)]">
                  <p>Cada projecto é diferente.</p>
                  <p>O método é sempre o mesmo: clarificar, estruturar e mostrar uma alternativa real.</p>
                  <p>Alguns projectos podem ser mostrados em detalhe, mediante pedido.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="micro-seccao" className="border-x border-b border-[var(--line)] bg-white px-6 py-14">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                  E se ainda não existir site?
                </p>
              </div>
              <div className="space-y-4 text-lg leading-relaxed text-[var(--ink-muted)]">
                <p>Há projectos que não partem de um site existente. Partem apenas de uma ideia, de um nome ou de uma necessidade concreta.</p>
                <p>
                  Quando é esse o ponto de partida, começamos do zero com o mesmo critério que aplicamos sempre:
                  estrutura clara, decisões pensadas e foco no essencial.
                </p>
                <p>O objectivo não é “criar um site”. É construir uma base sólida desde o início.</p>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="servicos" className="border-x border-b border-[var(--line)] bg-white px-6 py-16">
          <Reveal>
            <div className="grid gap-10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Serviços</p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl">
                  Nem todos os negócios precisam do mesmo nível de apoio.
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-[var(--ink-muted)]">
                  Separámos o trabalho em partes claras. Escolhes apenas o que precisas.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    title: "Criação do site",
                    text: "Trabalho fechado, com início e fim. O site é entregue e fica totalmente teu.",
                  },
                  {
                    title: "Alojamento (opcional)",
                    text: "Se preferires, tratamos da parte técnica. Se já tiveres solução, adaptamos sem problema.",
                  },
                  {
                    title: "Manutenção (opcional)",
                    text: "Ajustes e evolução quando fizer sentido. Sem contratos longos. Sem dependências.",
                  },
                ].map((item) => (
                  <div key={item.title} className="border border-[var(--line)] bg-[var(--paper-strong)] p-6">
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section id="identidade" className="border-x border-b border-[var(--line)] bg-[var(--paper-strong)] px-6 py-16">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                  Quando o problema não é só o site
                </p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl">
                  Identidade visual também pode limitar o resultado.
                </h2>
              </div>
              <div className="space-y-4 text-lg leading-relaxed text-[var(--ink-muted)]">
                <p>
                  Às vezes, ao melhorar a estrutura, percebemos que o logótipo ou a identidade visual
                  também estão a limitar o resultado.
                </p>
                <p>
                  Não falamos de rebranding. Falamos de problemas práticos: legibilidade, escala e aplicação digital.
                </p>
                <p>
                  Quando isso acontece, mostramos alternativas possíveis. Sem obrigação. Sem impor mudanças.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="tecnologia" className="border-x border-b border-[var(--line)] bg-white px-6 py-16">
          <Reveal>
            <div className="grid gap-10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                  Tecnologia e crescimento
                </p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl">
                  Um site pode ser apenas informativo.
                  <br />
                  Ou pode tornar-se uma ferramenta.
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-[var(--ink-muted)]">
                  A tecnologia só entra quando traz valor real. Nunca por moda.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  "Formulários ligados a sistemas internos.",
                  "Automatismos simples (emails, notificações).",
                  "APIs de reservas, pagamentos ou CRM.",
                  "Áreas privadas ou conteúdos dinâmicos.",
                ].map((item) => (
                  <div key={item} className="border border-[var(--line)] bg-[var(--paper-strong)] p-6 text-base">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section id="faq" className="border-x border-b border-[var(--line)] bg-[var(--paper-strong)] px-6 py-16">
          <Reveal>
            <div className="grid gap-10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">FAQ</p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl">Respostas claras, sem rodeios.</h2>
              </div>
              <div className="grid gap-4">
                {[
                  {
                    q: "Sou obrigado a avançar depois de ver o protótipo?",
                    a: [
                      "Não. Ver o protótipo não cria qualquer obrigação.",
                      "Serve apenas para decidires com base em algo concreto.",
                      "Se fizer sentido, avançamos. Se não fizer, fica a referência.",
                    ],
                  },
                  {
                    q: "E se ainda não tiver site?",
                    a: [
                      "Não há problema. Há projectos que não partem de um site existente.",
                      "Partem apenas de uma ideia, de um nome ou de uma necessidade concreta.",
                      "Quando é esse o ponto de partida, começamos do zero com o mesmo critério que aplicamos sempre: estrutura clara, decisões pensadas e foco no essencial.",
                      "O objectivo não é “criar um site”. É construir uma base sólida desde o início.",
                    ],
                  },
                  {
                    q: "O site final fica mesmo meu?",
                    a: [
                      "Sim. Depois de entregue, o site é totalmente teu.",
                      "Não criamos dependências técnicas nem prendemos projectos por contrato.",
                    ],
                  },
                  {
                    q: "Trabalham com qualquer tipo de negócio?",
                    a: [
                      "Trabalhamos melhor com negócios que valorizam clareza, profissionalismo e decisões ponderadas.",
                      "Se não fizer sentido para ambos, preferimos dizê-lo cedo.",
                    ],
                  },
                  {
                    q: "Quanto custa?",
                    a: [
                      "Depende do projecto.",
                      "Falamos de valores apenas depois de veres algo concreto, para que a decisão seja informada.",
                    ],
                  },
                  {
                    q: "Posso alojar o site noutro sítio?",
                    a: [
                      "Sim. O alojamento é sempre opcional.",
                      "Se já tiveres uma solução, adaptamos sem problema.",
                    ],
                  },
                  {
                    q: "E se não fizer sentido avançar?",
                    a: [
                      "Não avançamos.",
                      "Preferimos isso a forçar um projecto que não está alinhado.",
                    ],
                  },
                  {
                    q: "Posso pedir alterações?",
                    a: [
                      "Sim. O protótipo serve precisamente para isso:",
                      "ver, comentar e ajustar antes de qualquer decisão final.",
                    ],
                  },
                  {
                    q: "Quanto tempo demora?",
                    a: [
                      "Depende da complexidade do projecto.",
                      "Normalmente, o protótipo inicial surge de forma rápida.",
                      "A partir daí, o ritmo é definido em conjunto.",
                    ],
                  },
                ].map((item) => (
                  <details key={item.q} className="border border-[var(--line)] bg-white p-6">
                    <summary className="cursor-pointer text-lg font-semibold">{item.q}</summary>
                    <div className="mt-3 space-y-3 text-base leading-relaxed text-[var(--ink-muted)]">
                      {item.a.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section id="contacto" className="border-x border-b border-[var(--line)] bg-white px-6 py-16">
          <Reveal>
            <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Contacto</p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl">Se faz sentido para ti, fala connosco.</h2>
                <div className="mt-8 space-y-3 text-lg leading-relaxed text-[var(--ink-muted)]">
                  <p>Se recebeste um link nosso, já sabes ao que vens.</p>
                  <p>Se não recebeste e achas que o teu site podia funcionar melhor, fala connosco.</p>
                  <p>E se conheceres alguém que mereça um site mais claro e eficaz, recomenda.</p>
                </div>
                <p className="mt-4 text-lg leading-relaxed text-[var(--ink-muted)]">
                  Às vezes, a melhor porta abre-se por indicação.
                </p>
              </div>
              <form className="grid gap-4 border border-[var(--line)] bg-[var(--paper-strong)] p-6">
                <label className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)]" htmlFor="nome">
                  Nome
                </label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  className="h-12 rounded-sm border border-[var(--line)] bg-white px-3"
                />
                <label className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)]" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="h-12 rounded-sm border border-[var(--line)] bg-white px-3"
                />
                <label className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)]" htmlFor="site">
                  Site actual
                </label>
                <input
                  id="site"
                  name="site"
                  type="url"
                  className="h-12 rounded-sm border border-[var(--line)] bg-white px-3"
                />
                <label
                  className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)]"
                  htmlFor="mensagem"
                >
                  Mensagem
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows={4}
                  className="rounded-sm border border-[var(--line)] bg-white px-3 py-2"
                />
                <button
                  type="submit"
                  className="mt-2 h-12 rounded-sm bg-[var(--accent)] text-sm font-semibold uppercase tracking-[0.2em] text-white"
                >
                  Enviar pedido
                </button>
              </form>
            </div>
          </Reveal>
        </section>

        <section id="privacidade" className="border-x border-b border-[var(--line)] bg-[var(--paper-strong)] px-6 py-12">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Privacidade</p>
                <h2 className="mt-4 font-display text-2xl md:text-3xl">Usamos apenas o necessário.</h2>
              </div>
              <div className="space-y-3 text-base leading-relaxed text-[var(--ink-muted)]">
                <p>
                  Os dados enviados através do formulário servem apenas para responder ao pedido e preparar a
                  avaliação. Não fazemos campanhas automáticas nem partilhamos contactos com terceiros.
                </p>
                <p>
                  Podes pedir acesso, correcção ou eliminação dos teus dados a qualquer momento.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="cookies" className="border-x border-b border-[var(--line)] bg-white px-6 py-12">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Cookies</p>
                <h2 className="mt-4 font-display text-2xl md:text-3xl">Sem rastreios desnecessários.</h2>
              </div>
              <div className="space-y-3 text-base leading-relaxed text-[var(--ink-muted)]">
                <p>
                  Usamos apenas cookies essenciais para o funcionamento básico do site. Se forem usados cookies
                  de análise, serão sempre de forma transparente.
                </p>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border border-t-0 border-[var(--line)] bg-[var(--paper-strong)] px-6 py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 text-sm text-[var(--ink-muted)] md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base font-semibold text-[var(--ink)]">AntesDepois.studio</p>
            <p>Ajudar primeiro. Desenvolver depois.</p>
          </div>
          <div className="flex gap-4">
            <a href="#privacidade" className="hover:text-[var(--accent)]">
              Privacidade
            </a>
            <a href="#cookies" className="hover:text-[var(--accent)]">
              Cookies
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
