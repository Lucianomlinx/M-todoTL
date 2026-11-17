# Arthur Lopes — Portfólio Profissional

Site de portfólio de **Arthur Lopes**, gestão estratégica de imóveis para aluguel por temporada
(Carneiros, Porto de Galinhas, Gravatá e Muro Alto).

Construído com **React + Vite + Tailwind CSS v4**, mobile-first, com animações discretas,
metadados para SEO e pronto para implantação na **Vercel** ou **Cloudflare Pages**.

---

## 1. Configurar os canais de contato

Nenhum número de telefone ou perfil foi inventado. Configure os canais reais por variáveis de ambiente:

```bash
cp .env.example .env
```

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

Coloque os arquivos em `public/images/`:

| Arquivo                    | Uso                              | Recomendação                  |
| -------------------------- | -------------------------------- | ----------------------------- |
| `arthur-lopes-hero.jpg`    | Fotografia principal (hero)      | Retrato 4:5, ≥ 1200 × 1500 px |
| `arthur-lopes-sobre.jpg`   | Seção "Quem sou eu?"             | Retrato 3:4, ≥ 1200 × 1600 px |

Enquanto os arquivos não existirem, o site exibe um quadro reservado elegante com o monograma "AL".

### Fotografias dos imóveis (seção Resultados)

Coloque os arquivos em `public/images/resultados/`:

| Arquivo              | Onde aparece                                            |
| -------------------- | ------------------------------------------------------- |
| `imovel-01.jpg` … `imovel-04.jpg` | Galeria "Imóveis em gestão" (aparece sozinha) |
| `antes.jpg` + `depois.jpg`        | Comparador interativo Antes & Depois (par real)  |

A galeria e o comparador detectam os arquivos automaticamente e mostram apenas o que
existir — sem imagens quebradas. Sem arquivos, a galeria fica oculta e o comparador
usa a arte padrão (mesma foto com tratamento "antes/depois").

### Pacotes e preços

- Valor inicial exibido na faixa da seção Serviços: `src/config/site.ts` → `packages.from`.
- Nome do serviço 01: **Administração de Reservas** (15% de comissão).

## 3. Publicar resultados reais

A seção **Resultados** está preparada para conteúdo real e não exibe dados fictícios.
Edite `src/content/results.ts` e preencha os arrays:

```ts
export const results = {
  properties: [
    { name: "Casa Carneiros", location: "Praia dos Carneiros", image: "/images/resultados/casa-01.jpg" },
  ],
  reviews: [
    { quote: "Texto real da avaliação.", author: "Nome do hóspede", source: "Airbnb", rating: 5 },
  ],
  metrics: [{ label: "Taxa de ocupação", value: "82%", note: "alta temporada" }],
  listings: [],
};
```

Assim que houver conteúdo, galerias, avaliações e indicadores são renderizados automaticamente.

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
│   ├── Method.tsx         # Meu diferencial + pilares + 2 metodologias (Reservas Diretas / Airbnb)
│   ├── Services.tsx       # 4 cards de serviços
│   ├── Results.tsx        # Resultados (estrutura preparada)
│   ├── PropertyGallery.tsx # Galeria "Imóveis em gestão" (detecta fotos reais)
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
