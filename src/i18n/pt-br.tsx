// Brazilian Portuguese (beta until a Brazilian practitioner has reviewed it). Typed
// against the English source: a missing or extra key fails the build. Words and rules
// from the app repository's docs/translating.md: você, academy terms.
import type { ReactNode } from "react";
import type { Prices } from "@/lib/offer";
import type { Dictionary } from "./en";
import { B, Code } from "./markup";

export const ptBr: Dictionary = {
  meta: {
    home: {
      title: "Mitori: estude as suas lutas gravadas de Jiu-Jitsu",
      description:
        "Mitori é um app para computador feito para atletas de Jiu-Jitsu e grappling: marque o que aconteceu nas suas lutas gravadas, veja o que funciona para você e mantenha uma lista curta de pontos a trabalhar. Seus vídeos ficam no seu computador.",
      ogTitle: "Mitori: estude as suas lutas gravadas",
      ogDescription:
        "Marque o que aconteceu, veja o que funciona e mantenha uma lista curta de pontos a trabalhar. Um app para computador feito para quem treina. Seus vídeos ficam no seu computador.",
    },
    thanks: {
      title: "Obrigado por comprar o Mitori",
      description: "Como ativar a sua chave de licença do Mitori.",
      ogTitle: "Obrigado por comprar o Mitori",
      ogDescription: "Como ativar a sua chave de licença do Mitori.",
    },
  },
  language: {
    switchLabel: "Idioma",
    hint: "O Mitori também está disponível em português.",
    hintAction: "Ler em português",
    dismiss: "Fechar",
  },
  theme: {
    toLight: "Mudar para o tema claro",
    toDark: "Mudar para o tema escuro",
    light: "Tema claro",
    dark: "Tema escuro",
  },
  nav: { how: "Como funciona", demo: "Experimente", pricing: "Preço", faq: "Perguntas", download: "Baixar" },
  buy: (price: string) => `Comprar por ${price}`,
  hero: {
    founderBadge: (founder: string, limit: number) => `✦ Preço de fundador ${founder} para os primeiros ${limit} compradores`,
    title: "Estude as suas lutas gravadas.",
    lead: "Mitori é um app para computador feito para atletas de Jiu-Jitsu e grappling. Marque o que aconteceu, veja o que funciona para você e mantenha uma lista curta de pontos a trabalhar.",
    leadStrong: "Seus vídeos ficam no seu computador.",
    trial: "Baixe o teste grátis de 7 dias",
    smallFounder: (p: Prices, limit: number) =>
      `Windows, além de prévias para macOS e Linux quando disponíveis. ${p.founder} para os primeiros ${limit} compradores, depois ${p.licence}. Reembolso em até 30 dias.`,
    small: (p: Prices) => `Windows, além de prévias para macOS e Linux quando disponíveis. ${p.licence} uma única vez. Reembolso em até 30 dias.`,
  },
  problem: {
    eyebrow: "O problema",
    title: "Você grava as suas lutas. E depois?",
    lines: [
      { head: "Os vídeos se acumulam no celular.", body: "Cada campeonato e cada open mat, guardados entre fotos de férias, quase nunca assistidos duas vezes." },
      { head: "Assistir de novo não deixa registro.", body: "Você percebe algo, concorda com a cabeça e, uma semana depois, já esqueceu." },
      { head: "Você não sabe dizer o que funciona.", body: "Quais técnicas realmente encaixam para você? O que sempre acontece com você? Ninguém responde isso de memória." },
    ],
  },
  how: {
    eyebrow: "Como funciona",
    title: "Três passos do vídeo até um plano.",
    steps: {
      import: {
        title: "Arraste os seus vídeos",
        body: "Vídeos do celular ou da câmera, do jeito que estão. O Mitori permite avançar quadro a quadro com precisão e divide uma gravação longa nas suas lutas.",
      },
      annotate: {
        title: "Anote uma luta",
        body: "Quadro a quadro, uma tecla por evento: posições, tentativas e as respostas do adversário, pontuações e lições sobre o seu próprio desempenho.",
      },
      review: {
        title: "Veja o que funciona e o que precisa trabalhar",
        body: "Análises e os seus pontos a trabalhar. Cada número reproduz os momentos por trás dele, então você nunca precisa confiar cegamente numa porcentagem.",
      },
    },
  },
  tryIt: { eyebrow: "Experimente", title: "Explore o app de verdade." },
  demo: {
    screens: {
      library: { tab: "Biblioteca", alt: "A biblioteca do Mitori: uma lista de lutas com data, adversário, campeonato e resultado da luta" },
      editor: { tab: "Editor de luta", alt: "O editor de luta do Mitori: o vídeo, um placar e uma linha do tempo com posições, tentativas, pontuação e lições" },
      analytics: { tab: "Análises", alt: "A visão geral de análises do Mitori: taxa de vitórias, cartel por método, pontos e lutas por mês" },
      workOn: { tab: "Pontos a trabalhar", alt: "Os pontos a trabalhar no Mitori: temas para corrigir e para expandir" },
    },
    tabsLabel: "Telas",
    frameTitle: "Mitori, rodando no seu navegador",
    windowTitle: "Biblioteca de demonstração",
    starting: "Iniciando o Mitori…",
    start: "▶ Experimente ao vivo no navegador",
    notices: {
      import: "Para importar os seus próprios vídeos, você precisa do app para computador. Experimente com os seus vídeos no teste grátis de 7 dias.",
      buy: "Esta é a demonstração no seu navegador. A compra é feita nesta página.",
      relink: "No app para computador, os seus vídeos ficam no seu computador. A demonstração não tem nada para vincular de novo.",
      folder: "No app para computador, a sua biblioteca é uma pasta no seu computador. A demonstração a mantém nesta aba até você recarregar.",
      licence: "As chaves de licença são inseridas no app para computador.",
    },
    buy: "Comprar o Mitori",
    trial: "Baixar o teste grátis",
    dismiss: "Fechar",
    live: "Este é o app de verdade, com uma biblioteca inventada. Avance o vídeo, adicione tentativas, abra as análises: as suas alterações duram até você recarregar. Nada é enviado para lugar nenhum.",
    idle: "O app de verdade, com uma biblioteca inventada. No computador, você pode abri-lo aqui mesmo, sem baixar nada.",
  },
  credit: {
    before: "Vídeo da luta:",
    by: "por Josh's Active Adventures, sob",
    after: "recortado, redimensionado e recodificado sem som. As anotações são reais; as outras lutas e todos os nomes são inventados.",
  },
  features: {
    eyebrow: "Feito para o Jiu-Jitsu",
    title: "Fala Jiu-Jitsu, não vídeo genérico.",
    items: [
      { head: "Posições e técnicas prontas para usar", body: "Uma árvore padrão de posições do seu ponto de vista e uma lista de técnicas. Renomeie, adicione ou exclua o que quiser." },
      { head: "Tentativas e respostas", body: "Quem tentou o quê, quando e como terminou: falhou, conseguiu ou levou à próxima tentativa." },
      { head: "Pontuação com pontos sugeridos", body: "Pontos, vantagens e punições pelo seu regulamento, com placar ao vivo. Marque o que foi merecido e o que foi marcado." },
      { head: "Lições organizadas em temas", body: "Erros, oportunidades e o que você mandou bem, reunidos em temas recorrentes que viram os seus pontos a trabalhar." },
      { head: "Adversários e faixas ao longo do tempo", body: "O seu cartel contra cada adversário, no treino e em campeonato, com a faixa dele na época de cada luta." },
      { head: "Treino e competição", body: "Divida uma gravação longa de open mat em lutas; dê às lutas de competição o seu campeonato e resultado." },
    ],
  },
  pricing: {
    eyebrow: "Preço",
    title: "Pague uma vez. É seu.",
    product: "Licença do Mitori",
    once: (taxNote: string) => `pagamento único, ${taxNote}`,
    taxNote: { EUR: "IVA incluído", USD: "mais impostos sobre vendas, quando aplicáveis" },
    founder: (p: Prices, limit: number) => `Preço de fundador para os primeiros ${limit} compradores, depois ${p.licence}`,
    points: [
      "Todas as funções, sem planos",
      "12 meses de atualizações, incluindo as grandes",
      "3 ativações compartilhadas entre Windows, macOS e Linux",
      "Teste grátis de 7 dias por instalação do sistema operacional",
      "Reembolso em até 30 dias, sem perguntas",
      "A versão que você tem é sua para sempre",
    ],
    renewal: (p: Prices) =>
      `Depois de 12 meses, continue usando o que você tem. Renovar por mais 12 meses de atualizações é opcional e custa ${p.renewal} (${p.founderRenewal} para fundadores), não importa quanto tempo você espere.`,
    tryFirst: "Teste grátis primeiro",
    interestTitle: "Tem mais interesse?",
    interestLead: "Estamos decidindo o que construir a seguir. Marque o que você usaria e deixe um e-mail se quiser saber quando estiver pronto.",
  },
  interest: {
    options: {
      interest_coach_review: "Um faixa-preta analisar uma das minhas lutas no Mitori",
      interest_annotation_pack: "Lutas de alto nível anotadas para uma guarda",
      interest_coach_licence: "Sou professor e quero analisar as lutas dos meus alunos",
      interest_mac: "Me avise quando a prévia para Mac for verificada",
    },
    call: "Topo uma conversa de 20 minutos sobre como estudo as minhas lutas",
    email: "E-mail",
    placeholder: "voce@exemplo.com",
    placeholderOptional: "voce@exemplo.com (opcional)",
    send: "Enviar",
    thanks: "Obrigado, isso ajuda a decidir o que vem a seguir.",
    blocked: (email: ReactNode) => (
      <>O seu navegador impediu que isso chegasse até nós (geralmente um bloqueador de anúncios). Por favor, escreva para {email}.</>
    ),
  },
  privacy: {
    eyebrow: "Privacidade",
    title: "Os seus vídeos continuam seus.",
    points: [
      { head: "Só no seu computador", body: "Os seus vídeos nunca saem do seu computador. Nada é enviado." },
      { head: "Sem conta", body: "Não precisa se cadastrar para usar o app. Uma chave de licença é tudo o que ele precisa." },
      { head: "A sua biblioteca é uma pasta sua", body: "Lutas, anotações e vídeos continuam legíveis, com ou sem licença. Os seus dados nunca ficam presos." },
    ],
  },
  download: {
    eyebrow: "Baixar",
    title: "Experimente o Mitori grátis por 7 dias.",
    platformLabel: "Sistema operacional",
    platforms: { windows: "Windows", macos: "macOS · Apple Silicon", linux: "Linux · x86_64" },
    button: (platform: string) => `Baixar para ${platform}`,
    buttonVersion: (version: string, platform: string) => `Baixar o Mitori ${version} para ${platform}`,
    unavailable: "O download para este sistema está indisponível no momento. Tente novamente mais tarde.",
    released: (version: string, date: string) => `Versão ${version}, lançada em ${date}.`,
    requirements: {
      windows: "Windows 10 (versão 2004 ou mais recente) ou Windows 11.",
      macos: "Macs com Apple Silicon, provisoriamente a partir do macOS 13.3. Macs Intel não estão incluídos.",
      linux: "x86_64. Sistemas iniciais: Ubuntu 24.04 e 26.04; outras distribuições ainda não foram verificadas.",
    },
    preview: "Prévia",
    previewNotes: {
      macos: "Prévia não verificada. Ainda não testamos em um Mac. A instalação, a reprodução e as atualizações podem ter falhas.",
      linux: "A instalação, a reprodução e as atualizações ainda estão sendo verificadas nos sistemas iniciais.",
    },
    dmg: [
      <>Abra o DMG e arraste o Mitori para Aplicativos.</>,
      <>Abra o Mitori. Se o macOS bloquear, leia o aviso e autorize em <B>Ajustes do Sistema → Privacidade e Segurança → Abrir Mesmo Assim</B>.</>,
      <>A prévia tem assinatura ad-hoc, sem notarização da Apple. Depois, o Mitori pergunta onde guardar a sua biblioteca.</>,
    ],
    appimage: [
      <>Salve o AppImage em uma pasta com permissão de escrita, para que o Mitori possa instalar as atualizações ali.</>,
      <>Nas propriedades do arquivo, permita a execução como programa e abra o arquivo.</>,
      <>Se o sistema exigir FUSE, instale o pacote de compatibilidade FUSE 2 (<Code>libfuse2t64</Code> no Ubuntu 24.04). Depois, o Mitori pergunta onde guardar a sua biblioteca.</>,
    ],
    libraryTransfer: "Vai mover a sua biblioteca? Termine ou cancele todas as importações, feche o Mitori e copie a pasta inteira da biblioteca. O app de destino precisa entender essa versão da biblioteca; atualize-o se for solicitado.",
    installing: "Instalação",
    msix: [
      <>O seu navegador baixa o <Code>Mitori.appinstaller</Code>. Abra o arquivo.</>,
      <>O Windows mostra o editor do Mitori: escolha <B>Instalar</B>.</>,
      <>O Mitori abre e pergunta onde guardar a sua biblioteca de vídeos.</>,
    ],
    exe: [
      <>O seu navegador baixa o instalador do Mitori. Abra o arquivo.</>,
      <>
        O Mitori ainda não é assinado, então o Windows pode dizer que protegeu o seu PC: escolha <B>Mais informações</B> e depois{" "}
        <B>Executar assim mesmo</B>.
      </>,
      <>O Mitori é instalado, abre e pergunta onde guardar a sua biblioteca de vídeos.</>,
    ],
    updates: "O Mitori se atualiza sozinho: quando uma nova versão está pronta, ele pergunta antes de instalar.",
    whatsNew: (version: string) => `Novidades da ${version}`,
  },
  faq: {
    eyebrow: "Perguntas frequentes",
    title: "Perguntas",
    mac: {
      q: "O Mitori funciona no macOS e no Linux?",
      a: "As prévias para Macs com Apple Silicon e Linux x86_64 aparecem em Downloads quando os pacotes estão disponíveis. Elas continuam como prévias até a verificação nos sistemas de destino.",
      link: "Ver downloads por sistema",
    },
    phone: {
      q: "Funciona no celular?",
      a: "Não, o Mitori é um app para computador. Grave com o celular como sempre, copie os vídeos para o PC e arraste-os para o app.",
    },
    annotate: {
      q: "Preciso anotar tudo?",
      a: "Não. Marque o quanto quiser. Algumas lições por luta já montam os seus pontos a trabalhar; posições e tentativas trazem as análises quando você quiser.",
    },
    year: {
      q: "O que acontece depois de um ano?",
      a: (p: Prices) =>
        `O Mitori continua funcionando, com todas as atualizações lançadas antes do fim dos seus 12 meses. Para receber versões mais novas, renove por ${p.renewal} (${p.founderRenewal} para fundadores). O preço é o mesmo, não importa quanto tempo você espere.`,
    },
    trial: {
      q: "O que acontece depois do período de teste de 7 dias?",
      a: "A sua biblioteca fica somente leitura: você ainda pode abrir, assistir e revisar todas as lutas, mas só pode adicionar ou editar depois de comprar uma licença.",
    },
    refund: { q: "Posso pedir reembolso?", a: "Sim, em até 30 dias após a compra, sem perguntas." },
    computers: {
      q: "Quantas instalações posso ativar?",
      a: "Três instalações de sistemas operacionais no total entre Windows, macOS e Linux, para uma pessoa. Dual boot usa duas ativações. Desative uma ativação antiga para liberar a vaga.",
    },
  },
  footer: {
    ffmpeg: (ffmpeg: ReactNode, licence: ReactNode, notice: ReactNode, folder: ReactNode) => (
      <>
        O Mitori inclui o {ffmpeg} sob a {licence}. Onde obter o código-fonte completo está {notice}, também na pasta {folder} do app
        instalado.
      </>
    ),
    notice: "neste aviso",
  },
  thanks: {
    title: "Obrigado por comprar o Mitori.",
    lead: "Você é um dos primeiros. Veja como ativar.",
    steps: [
      <>A sua chave de licença está no e-mail da Polar (confira o spam se ele não chegar em alguns minutos).</>,
      <>Baixe e instale o Mitori, se ainda não tiver feito isso.</>,
      <>
        No Mitori, abra <B>Configurações</B>, depois <B>Licença</B>, cole a chave e escolha <B>Ativar</B>. O Mitori é liberado na
        hora.
      </>,
    ],
    help: (email: ReactNode) => (
      <>
        A sua chave tem três ativações compartilhadas entre Windows, macOS e Linux. Cada instalação do sistema operacional conta
        separadamente, inclusive em dual boot. Desative uma ativação antiga nas Configurações ou no portal do cliente da Polar
        (o link está no mesmo e-mail) para liberar a vaga. Algo errado? Escreva para {email}.
      </>
    ),
  },
};
