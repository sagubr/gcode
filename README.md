# Portfólio

Landing page pessoal feita com React, TypeScript, Vite e Tailwind CSS.

## Começar

```sh
npm install
npm run dev
```

## Atualizar o conteúdo

- Edite `src/modules/platform/content/landing-content.ts` para adicionar seus apps e atualizar descrições e estado.
- Troque `Gustavo` e os textos de apresentação pela identidade e bio que quiser publicar.
- Substitua `SEU_EMAIL_AQUI` e `SEU_USUARIO` pelos endereços de contato e GitHub. Os links aparecem no CTA e no rodapé.
- O favicon em `public/favicon.svg` usa a identidade visual do portfólio.

## Organização

- `src/components/` contém peças compartilhadas do site, como marca, navegação e componentes-base de botão e card.
- `src/modules/platform/pages/` compõe as seções da landing page.
- `src/modules/platform/components/` contém seções e ilustrações da página, separadas do conteúdo.
- `src/modules/platform/content/` mantém o conteúdo dos projetos separado da apresentação.

## Verificação

```sh
npm run typecheck
npm run build
```
