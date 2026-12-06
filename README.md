# Spyfall BR

**Play now / Jogue agora:** https://spyfall-br.vercel.app

Built with Grok Build / Grok Bot.

A Brazilian Portuguese version of the **Spyfall** party game. Fully static: no backend, no accounts, and no hosting cost. Each phone derives the same role distribution from a short room code.

Versão brasileira do jogo de festa **Spyfall**, 100% estática: sem backend, sem conta e sem custo de hospedagem. Cada celular calcula a mesma distribuição de papéis a partir de um código curto.



Inspirado em [spyfall.adrianocola.com](https://spyfall.adrianocola.com).

## Como jogar

1. **Criar sala** — o anfitrião escolhe quantos jogadores (3–12) e o timer (padrão 8 min).
2. **Compartilhar** — mostre o QR, copie o link ou o código de 9 caracteres.
3. **Entrar** — cada pessoa abre o link (ou digita o código) e escolhe um **número de jogador** diferente.
4. **Revelar** — toque para ver seu papel. Só o espião vê *“Você é o espião”*; os outros veem o local e um papel (ex.: Garçom na Churrascaria).
5. **Perguntar** — façam perguntas uns aos outros. O espião tenta descobrir o local; os outros tentam achar o espião.
6. **Locais** — a lista de possíveis locais fica na tela; risquem os que acharem impossíveis.
7. **Nova rodada** — o anfitrião avança a seed e compartilha o novo código.

Também há o **modo um celular** (passar o telefone), útil se só um aparelho estiver disponível.

### Por que o código basta?

O código embute `seed + número de jogadores + pacote de locais`. O local, o espião e os papéis são derivados deterministicamente dessa seed. Celulares diferentes com o mesmo código chegam no mesmo resultado — offline, depois que a página carregou (PWA/cache).

## Desenvolvimento

```bash
npm install
npm run dev      # http://127.0.0.1:43127
npm test         # testes de consenso / um espião
npm run build    # saída estática em dist/
npm run preview  # serve o build
```

## Deploy na Vercel (grátis)

1. Publique este repositório no GitHub/GitLab.
2. Em [vercel.com](https://vercel.com): **Add New Project** → importe o repo.
3. Framework: Vite (detectado automaticamente). Build: `npm run build`, output: `dist`.
4. O arquivo `vercel.json` já redireciona rotas do SPA para `index.html`.

Alternativa CLI:

```bash
npx vercel
```

Sem variáveis de ambiente. Sem banco. Sem functions.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- `qrcode.react` para o QR
- Vitest para testes de encoding e consenso
- `vite-plugin-pwa` para funcionar offline após o primeiro load

## Screenshots

| Tela | Arquivo |
|------|---------|
| Início | ![Início](docs/screenshots/home.png) |
| Criar sala | ![Criar](docs/screenshots/create.png) |
| Sala (anfitrião + QR) | ![Sala](docs/screenshots/room-host.png) |
| Escolher jogador | ![Jogador](docs/screenshots/role-pick.png) |
| Papel revelado | ![Papel](docs/screenshots/role-reveal.png) |
| Espião | ![Espião](docs/screenshots/spy-reveal.png) |
| Modo um celular | ![Passar](docs/screenshots/pass-phone.png) |

## Licença

Uso livre para jogar com amigos. Spyfall é um jogo de Mesa Board Games / Hobby World — esta é uma implementação fan-made offline, sem fins comerciais.
