# Marcos Gabriel · Portfólio em React

Portfólio acadêmico de Marcos Gabriel, estudante de Engenharia de Software no UNICEUMA, em São Luís. O site apresenta quatro projetos e o percurso de formação do estudante. As páginas usam uma identidade editorial em azul cobalto, fundo claro e tipografia Bricolage Grotesque e Instrument Sans.

## O que explorar

- **Início** apresenta Marcos e destaca os desafios do Instituto Evereste e do Grupo São Paulo.
- **Projetos** reúne os quatro trabalhos. O filtro separa os desafios de CampusNav e VivaMaranhão, voltados à pesquisa e à inovação. Cada trabalho tem uma rota própria. As capturas fornecidas pelo estudante podem ser ampliadas.
- **Sobre mim** reúne formação, idiomas, habilidades e objetivos. Também consulta a população de São Luís no Censo 2022 pela API pública do IBGE.

## Capturas da aplicação

![Página inicial em um navegador desktop](docs/desktop.jpg)

<img src="docs/mobile.jpg" alt="Página inicial na versão para celular" width="280">

## Rodar localmente

Use Node.js 24 e pnpm. Na pasta que contém `package.json`, execute:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra o endereço local exibido pelo Vite. Para verificar o ESLint, gerar o build de produção e abrir a prévia desse build:

```sh
pnpm run lint
npm run build
pnpm preview
```

O build fica em `dist/`. A consulta ao IBGE requer conexão com a internet e usa um endpoint público, sem chave.

## Organização e tecnologias

O site usa **React, Vite, React Router, Tailwind CSS e ESLint**. O CSS do projeto define a tipografia, a composição responsiva e as variáveis dos dois temas. Os componentes base `Button` e `Card` são reutilizados. O primeiro aplica utilitários Tailwind de tamanho, espaçamento e borda. A listagem e as páginas de detalhe usam os mesmos dados de projetos.

| Caminho | Responsabilidade |
| --- | --- |
| `src/pages/` | Páginas de início, listagem, detalhe, perfil e rota inválida |
| `src/components/` | Layout com cabeçalho, rodapé e `Outlet`, botões, cartões e ampliação de imagem |
| `src/contexts/` | Tema compartilhado. O `ThemeProvider` restaura e salva a preferência no `localStorage` |
| `src/services/api.js` | Consulta HTTP, leitura e validação da resposta do IBGE |
| `src/hooks/` | Estados de carregamento, erro e nova tentativa da API, além do título de cada página |
| `src/data/projects.js` | Resumos e informações dos quatro projetos |
| `public/` | Retrato original, capturas e fontes com suas licenças |

A consulta usa a [tabela 4714 do IBGE](https://sidra.ibge.gov.br/tabela/4714), variável 93, para a população residente de São Luís em 2022. O serviço converte o valor em número e verifica se é um inteiro positivo. O hook cancela a consulta ao sair da página ou se o tempo limite for atingido.

## Publicação na Vercel

O endereço de produção será definido na conta do Marcos no momento da publicação. Importe o repositório dele na Vercel com o preset **Vite**. O arquivo `vercel.json` configura o fallback da SPA, que entrega `index.html` ao abrir uma rota diretamente. A URL solicitada continua no navegador e o React Router renderiza a página correspondente. [Configuração de Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite)

Depois de publicar, adicione o endereço público nesta seção e confira diretamente `/sobre` e `/projetos/evereste`. Teste também o tema, os filtros e a consulta ao IBGE. No AVA, inclua o GitHub no Entregável 7 e os links do GitHub e da Vercel no Entregável 8.

## Reflexão do Entregável 7

Separar páginas, componentes e serviços facilita localizar o que mudou. A página Sobre decide como apresentar os dados de São Luís, o serviço lida com o formato da resposta do IBGE e o botão pode ser reutilizado em várias partes da interface. Se o IBGE mudar o endereço ou o formato da resposta, a adaptação fica no serviço. À medida que o portfólio cresce, essa divisão reduz a necessidade de alterar várias páginas para corrigir um comportamento comum.

## Reflexão do Entregável 8

Um portfólio publicado permite que outra pessoa navegue pelo resultado no próprio dispositivo e veja as escolhas de conteúdo, design e interação funcionando. O README aparece na página inicial do repositório e pode ser o primeiro contato de um recrutador com o projeto. Ele dá contexto sobre os desafios, mostra o resultado e informa como executar o código. Isso ajuda quem visita a decidir o que explorar com mais atenção.

