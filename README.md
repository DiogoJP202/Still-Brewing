# Still Brewing · The Coffee & Record Room — 珈琲と音楽

Um arquivo independente de café, discos, lugares e outras distrações bonitas.
Número 01.

Site estático: `index.html`, `zine.css`, `app.js`, `art.js` e `data.js`, mais as fotos em `assets/`.
Não tem etapa de build para publicar: qualquer hospedagem de arquivos estáticos serve (Vercel, Netlify, GitHub Pages).

## Rodar localmente

```
python -m http.server 8000
```

e abrir http://localhost:8000.

## De onde vem

Estes arquivos são gerados a partir do protótipo de design (pasta `round-03/` do kit do projeto) pelo script `tools/build-public.mjs`, que remove a camada de revisão e o conteúdo privado (faixas das mixtapes ainda em produção, notas de pesquisa, pautas). Para mudar textos ou layout, edite o protótipo e gere de novo; não edite os arquivos daqui à mão.

## Direitos

O código está sob a licença MIT (ver `LICENSE`).
Os textos, as fotos, os manuscritos e as ilustrações das capas são do autor, com todos os direitos reservados, e não estão cobertos pela licença MIT.
