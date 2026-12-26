# gcode - Identidade visual

**Conceito:** um "g" geometrico com um cursor de terminal ao lado: o "g" de gcode digitado na hora. Mono, direto, de quem escreve codigo. O mesmo cursor aparece no logotipo ("gcode" + cursor).

## Cores
| Uso | Valor |
|---|---|
| Fundo | `#090C10` |
| Superficies e cards | `#111820` |
| Bordas | `#27323B` |
| Texto principal | `#F1F5F7` |
| Texto secundario | `#9AA9B5` |
| Verde lima (destaque da marca) | `#C5FF3D` |
| Ciano de apoio | `#50D9E2` |
| Roxo de apoio | `#A78BFA` |

O ciano e o roxo sao cores de apoio (graficos, tags, estados) e nao aparecem no icone. Em fundo branco, o cursor do `logo-light.svg` usa um lime escuro (`#6EA600`), porque o lime puro nao tem contraste sobre branco.

Fonte do logotipo: JetBrains Mono ExtraBold (ja convertida em curvas nos SVGs).

## Variantes
- `icon-*.png`: fundo lime, "g" escuro (aparece bem em telas claras)
- `icon-*-dark.png`: fundo quase preto, "g" branco, cursor lime
- `logo-light.svg`: para fundos claros / `logo-dark.svg`: para fundos escuros
- `og-image.png` (1200x630): imagem de compartilhamento (WhatsApp, LinkedIn, etc.)

## `<head>` da landing page
```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="mask-icon" href="/safari-pinned-tab.svg" color="#090C10">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#090C10">
<meta name="msapplication-config" content="/browserconfig.xml">

<meta property="og:type" content="website">
<meta property="og:title" content="gcode">
<meta property="og:url" content="https://gcode.dev.br">
<meta property="og:image" content="https://gcode.dev.br/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://gcode.dev.br/og-image.png">
```
