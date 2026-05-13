# 🐾 PetFront

Interface web em **React** para gerenciamento de pets, consumindo a API REST PetApi (back-end em C# / ASP.NET Core).

Projeto desenvolvido como complemento full stack do [PetApi](https://github.com/natalidelgaudio/PetApi), demonstrando integração entre front-end e back-end.

---

## 🛠️ Tecnologias

- **React 18+**
- **Vite** (build tool)
- **JavaScript (ES6+)**
- **Fetch API** (consumo de API REST)
- **CSS inline** (estilização)

---

## 📋 Funcionalidades (CRUD completo)

- ✅ **Listar** todos os pets cadastrados
- ✅ **Cadastrar** novo pet via formulário
- ✅ **Editar** pet existente (preenchimento automático do formulário)
- ✅ **Deletar** pet com confirmação
- ✅ Feedback visual de loading e erros
- ✅ Tratamento de CORS para integração com a API

---

## ▶️ Como rodar

### Pré-requisitos
- Node.js 18+ instalado
- API [PetApi](https://github.com/natalidelgaudio/PetApi) rodando em `https://localhost:7166`

### Passos

1. Clone o repositório:
```bash
git clone https://github.com/natalidelgaudio/PetFront.git
cd PetFront
```

2. Instale as dependências:
```bash
npm install
```

3. Rode o projeto:
```bash
npm run dev
```

4. Acesse no navegador:
```
http://localhost:5173
```

---

## 🔗 Integração com a API

O front-end consome os 5 endpoints da PetApi via `fetch`:

| Ação | Método HTTP | Endpoint |
|------|------|----------|
| Listar pets | GET | `/Pets` |
| Cadastrar pet | POST | `/Pets` |
| Editar pet | PUT | `/Pets/{id}` |
| Deletar pet | DELETE | `/Pets/{id}` |

---

## 🎯 Próximos passos

- [ ] Adicionar busca/filtro por nome ou espécie
- [ ] Migrar estilos para TailwindCSS ou CSS Modules
- [ ] Adicionar paginação
- [ ] Implementar autenticação JWT (junto com a API)
- [ ] Adicionar testes com Vitest + React Testing Library
- [ ] Deploy (Vercel para o front + Render/Azure para a API)

---

## 👩‍💻 Autora

**Natalí Del Gaudio**
Estudante de Análise e Desenvolvimento de Sistemas, focada em desenvolvimento full stack com C# / .NET e React.

[LinkedIn](https://www.linkedin.com/in/natal%C3%AD-del-gaudio-890767198/) • [GitHub](https://github.com/natalidelgaudio)