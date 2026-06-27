# Meu Treino & Dieta 🏋️

Seu app de acompanhamento de dieta e treino. Abaixo está o passo a passo para publicar como um site com link público — **de graça** e sem precisar saber programar.

---

## Opção A — Publicar pelo site da Vercel (mais fácil, recomendada)

Não precisa instalar nada no computador. Tudo pelo navegador.

### 1. Crie uma conta no GitHub
- Acesse https://github.com e crie uma conta gratuita (se ainda não tiver).

### 2. Suba esta pasta no GitHub
- No GitHub, clique em **New repository** (novo repositório).
- Dê um nome, ex: `meu-treino`, e clique em **Create repository**.
- Na tela seguinte, clique em **uploading an existing file** (enviar um arquivo existente).
- Arraste TODOS os arquivos desta pasta (menos a pasta `node_modules` e `dist`, se existirem) para lá.
- Clique em **Commit changes**.

### 3. Conecte na Vercel
- Acesse https://vercel.com e clique em **Sign Up**. Escolha **Continue with GitHub**.
- Clique em **Add New… → Project**.
- Selecione o repositório `meu-treino` que você acabou de criar.
- A Vercel detecta o Vite sozinho. Só clique em **Deploy**.
- Espere ~1 minuto. Pronto! Ela te dá um link tipo `https://meu-treino.vercel.app`

Esse é o seu link público. Funciona em qualquer celular ou computador. 🎉

---

## Opção B — Publicar pela Netlify (alternativa, arrastar e soltar)

Ainda mais simples para um teste rápido, mas exige rodar o build antes.

### 1. Gere a versão final
No computador, dentro desta pasta, rode no terminal:
```
npm install
npm run build
```
Isso cria uma pasta chamada `dist`.

### 2. Arraste para a Netlify
- Acesse https://app.netlify.com/drop
- Arraste a pasta `dist` para a área indicada.
- Pronto, ela publica e te dá um link na hora.

---

## Instalar no celular como app (depois de publicado)

Com o link aberto no navegador do celular:
- **Android (Chrome):** menu ⋮ → "Adicionar à tela inicial"
- **iPhone (Safari):** botão compartilhar → "Adicionar à Tela de Início"

Ele vira um ícone na tela, abre em tela cheia e funciona como um app de verdade.

---

## Rodar no seu próprio computador (opcional, para testar)

```
npm install
npm run dev
```
Abra o endereço que aparecer (geralmente http://localhost:5173).

---

## Observações

- **Seus dados** (peso, refeições, treinos marcados) ficam salvos no próprio navegador/celular onde você usa. Cada aparelho guarda os seus.
- Para mudar a dieta ou os treinos, edite o arquivo `src/App.jsx` (as listas `MEALS` e `INITIAL_WORKOUTS` lá no começo).
- Domínio personalizado (ex: `meutreino.com.br`) pode ser adicionado depois nas configurações da Vercel/Netlify.
