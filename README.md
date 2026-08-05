# Yawaruna — Instrumentos de Poder

Vitrine de tepis, kuripes e artesanato xamânico. Compra via WhatsApp. Catálogo na Google Sheets.

Instagram: [yawaruna_tepi](https://www.instagram.com/yawaruna_tepi/)

## Local

```bash
npm install
npm run dev
```

## Logo (troca fácil)

- Logo ativo: `public/logo.png` (agora é o **logo4**)
- Alternativas: `public/logos/logo1.png` … `logo4.png`

Para trocar depois da aprovação do amigo:

```bash
cp public/logos/logo2.png public/logo.png
```

(ou substitua `public/logo.png` pelo arquivo aprovado)

## Planilha

https://docs.google.com/spreadsheets/d/1K_yGUXhC3OJ-twUDy8jzQv-5uidV-mMmTlmVaXeg4OI/edit

Colunas: `id | nome | categoria | preco | imagem | tag | descricao`  
Categorias: `Kuripes`, `Tepis`, `Cachimbos`, `Filtros`, `Outros`

Preços iniciais são **estimativa** a partir do Instagram (as legendas não tinham valor). Ajuste na planilha.

## WhatsApp

`src/lib/types.ts` → `WHATSAPP_NUMBER = "5511991120620"`

## Deploy Netlify

Importe o repo `pedrovongal1/yawaruna`. O `netlify.toml` já está configurado.
