# Mini CRM de Leads (React + Vite)

Aplicação simples de CRM para cadastro e gestão de leads, com foco em boas práticas de React (estado, componentes, renderização condicional, lista derivada) e UX básica.

## ✨ Funcionalidades

- **CRUD de leads**
  - Criar lead
  - Editar lead
  - Excluir lead (com confirmação)
- **Busca** por nome ou e-mail
- **Filtro por status** (chips no topo)
- **Ordenação**
  - Mais recentes
  - Nome (A–Z / Z–A)
  - Status (Novo → Fechado)
- **Validação**
  - Nome obrigatório
  - E-mail obrigatório
  - Formato de e-mail válido
  - Feedback imediato no campo de e-mail
  - Botão “Salvar/Atualizar” desabilitado quando inválido
- **Persistência no localStorage**
  - Dados não são perdidos ao atualizar a página (F5)
  - Botão **Reset** para limpar dados salvos

## 🧱 Stack

- React
- Vite
- JavaScript (sem TypeScript por enquanto)
- CSS puro

## ▶️ Como rodar

> Requisitos: Node.js 18+ (recomendado)

1. Instalar dependências:
   ```bash
   npm install