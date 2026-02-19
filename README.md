# ⚡ WIFORCE — Plataforma WhatsApp

## Deploy na Hostinger via GitHub

### Estrutura do projeto
```
wiforce/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── server.js
├── .env.local
├── .gitignore
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── metadata.ts
    ├── types.ts
    ├── components/
    │   ├── Sidebar.tsx
    │   ├── Toast.tsx
    │   └── ConfirmModal.tsx
    ├── contexts/
    │   └── AppContext.tsx
    ├── pages/
    │   ├── Conexao.tsx
    │   ├── Contatos.tsx
    │   ├── Kanban.tsx
    │   ├── Disparo.tsx
    │   ├── Respostas.tsx
    │   └── Config.tsx
    └── services/
        └── api.ts
```

### Como fazer deploy
1. Suba todos os arquivos no GitHub
2. Na Hostinger → Git → selecione o repositório
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy!
