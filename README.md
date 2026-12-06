# Alvora Collection

Experiência editorial responsiva para uma rede hoteleira fictícia, construída
com React, Vite, Framer Motion e Lucide React.

## Executar localmente

```bash
npm install
npm run dev
```

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Publicar no GitHub Pages

1. Faça o commit e envie as alterações para a branch `main`.
2. No repositório do GitHub, abra **Settings > Pages**.
3. Em **Build and deployment**, selecione **GitHub Actions** como fonte.
4. Aguarde a execução do workflow **Deploy Alvora to GitHub Pages**.

O deploy é automático em novos pushes para `main`. A URL publicada aparece em
**Settings > Pages** e no ambiente `github-pages`.

O hero usa vídeo MP4 público com carregamento de metadados, pôster e imagem de
fundo como fallback. As fotografias são servidas pelo Unsplash.

O formulário de reservas valida destino e datas no navegador, e a newsletter
apresenta uma confirmação local; ambos são demonstrações de interface e ainda
não enviam dados para um serviço de reservas ou mailing. O checkout também é
demonstrativo: o Pix apresenta QR/código fictícios e os dados de cartão são
validados apenas no navegador; nenhuma transação é processada ou armazenada.
