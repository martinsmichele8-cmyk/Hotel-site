# Alvora Collection

Experiência editorial responsiva para uma rede hoteleira fictícia, construída
com React, Vite, Framer Motion e Lucide React.

Site publicado: https://martinsmichele8-cmyk.github.io/Hotel-site/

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

## Login e cadastro (Firebase)

O login é necessário para iniciar uma reserva. O hóspede pode cadastrar-se com
nome, e-mail e senha ou usar uma conta Google. Para ativar os provedores:

1. Crie um projeto no Firebase e registre um aplicativo Web em **Project settings**.
2. Em **Authentication > Sign-in method**, habilite **Email/Password** e **Google**.
3. Em **Authentication > Settings > Authorized domains**, adicione
   `localhost` e `martinsmichele8-cmyk.github.io`.
4. Copie a configuração do aplicativo Web. No repositório, abra
   **Settings > Secrets and variables > Actions > Variables** e crie as variáveis
   `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`,
   `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`,
   `VITE_FIREBASE_MESSAGING_SENDER_ID` e `VITE_FIREBASE_APP_ID`.
   `VITE_FIREBASE_MEASUREMENT_ID` é opcional.
5. Para desenvolvimento local, copie `.env.example` para `.env.local`, preencha
   os valores da configuração Web do Firebase e reinicie o Vite.
6. Envie um push para `main` para publicar com as variáveis configuradas.

Sem a configuração do Firebase, o site informa que o login não está disponível.
O menu **Minhas Reservas** informa quando ainda não há registros. O checkout e as
reservas continuam demonstrativos e não são gravados no Firebase.

O hero usa vídeo MP4 público com carregamento de metadados, pôster e imagem de
fundo como fallback. As fotografias são servidas pelo Unsplash.

O formulário de reservas valida destino e datas no navegador, e a newsletter
apresenta uma confirmação local; ambos são demonstrações de interface e ainda
não enviam dados para um serviço de reservas ou mailing. O checkout também é
demonstrativo: o Pix apresenta QR/código fictícios e os dados de cartão são
validados apenas no navegador; nenhuma transação é processada ou armazenada.
