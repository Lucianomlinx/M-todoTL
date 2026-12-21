# Arthur Lopes — Portfólio Profissional

Site de portfólio de **Arthur Lopes**, gestão estratégica de imóveis para aluguel por temporada
(Carneiros, Porto de Galinhas, Gravatá e Muro Alto).

Construído com **React + Vite + Tailwind CSS v4**, mobile-first, com animações discretas,
metadados para SEO e pronto para implantação na **Vercel** ou **Cloudflare Pages**.

---

## 1. Configurar os canais de contato

Nenhum número de telefone ou perfil foi inventado. Crie um arquivo `.env` local (ele é ignorado pelo Git) e configure os canais reais:

```env
VITE_WHATSAPP_NUMBER=5581999999999        # somente dígitos: DDI + DDD + número
VITE_INSTAGRAM_URL=https://instagram.com/seu.perfil
```

- Todos os botões de WhatsApp abrem a conversa com a mensagem pré-preenchida
  (texto editável em `src/config/site.ts` → `whatsappMessage` e `serviceMessages`).
- Enquanto o número não estiver configurado, os botões levam o visitante à seção **Contato**.
- O ícone/link do Instagram só aparece quando `VITE_INSTAGRAM_URL` estiver definido.

Na Vercel / Cloudflare Pages, cadastre as mesmas variáveis no painel do projeto
(*Settings → Environment Variables*) e refaça o deploy.

## 2. Adicionar as fotografias reais

As seções Hero e Sobre usam arquivos separados:

| Arquivo | Uso |
| --- | --- |
| `public/images/arthur-lopes-hero.jpeg` | Hero |
| `public/images/fotoarthur.jpeg` | seção "Quem sou eu?" |

O caminho é configurado em `src/config/site.ts`. Se a imagem não carregar, o quadro exibe o monograma "AL".

### Imagens da seção Resultados

- `public/images/resultados/antes.jpg` e `depois.jpg`: comparador interativo Antes & Depois.
- `public/images/resultados/imoveis-administrados.png`: painel de imóveis administrados.
- `public/images/resultados/anuncio-profissional.jpg`: exemplo de anúncio profissional.

### Pacotes e preços

- Valor inicial exibido na faixa da seção Serviços: `src/config/site.ts` → `packages.from`.
- Nome do serviço 01: **Administração de Reservas** (15% de comissão).

## 3. Publicar resultados reais

A seção **Resultados** lê avaliações, indicadores e anúncios de `src/content/results.ts`:

```ts
export const results = {
  reviews: [
    { quote: "Texto real da avaliação.", author: "Nome do hóspede", source: "Airbnb", rating: 5 },
  ],
  metrics: [{ label: "Taxa de ocupação", value: "82%", note: "alta temporada" }],
  listings: [],
};
```

O comparador e o painel de imóveis são renderizados diretamente pelo componente `BeforeAfter`.

## 4. Desenvolvimento e build

```bash
npm install
npm run dev       # ambiente local
npm run build     # gera a pasta dist/
npm run preview   # pré-visualiza o build
```

## Estrutura

```
src/
├── config/site.ts         # nome, marca, contatos, mensagens e caminhos das fotos
├── content/results.ts     # dados reais da seção Resultados
├── components/
│   ├── Navbar.tsx         # navegação + menu móvel
│   ├── Hero.tsx           # apresentação principal
│   ├── About.tsx          # Quem sou eu?
│   ├── Method.tsx         # Duas metodologias (Reservas Diretas / Airbnb)
│   ├── Services.tsx       # 4 cards de serviços
│   ├── Results.tsx        # Avaliações, anúncios e indicadores
│   ├── BeforeAfter.tsx    # Comparador compacto Antes & Depois (arrastável; a revelação
│   │                       #  reinicia toda vez que a seção entra na tela no scroll)
│   ├── Skills.tsx         # Conhecimentos e qualificações
│   ├── Contact.tsx        # Contato
│   ├── Footer.tsx
│   ├── FloatingWhatsApp.tsx
│   └── ui/                # botões, títulos, quadro de fotografia, revelação ao rolar
└── index.css              # tokens de design (cores, fontes, animações)
```

## Identidade

- **Arthur Lopes** é a identidade principal do portfólio.
- **Método TL** aparece discretamente como marca de gestão e consultoria (rodapé).
