# Mechanic Racing Car - Escola de Formação

Este projeto é o site oficial da **Mechanic Racing Car**, uma escola de formação automotiva. O sistema permite a apresentação da escola, cursos, e inclui uma área administrativa para gerenciamento de currículos de ex-alunos.

## Tecnologias Utilizadas

- **React** (v18+)
- **Vite**
- **TypeScript**
- **Supabase** (Autenticação e Banco de Dados)
- **Lucide React** (Ícones)
- **CSS** (Estilização customizada)

## Pré-requisitos

- Node.js (versão 16 ou superior)
- Conta no [Supabase](https://supabase.com/) configurada

## Configuração Local

1. Clone o repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd mechanic-racing-car
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente:
   Crie um arquivo `.env.local` na raiz do projeto e adicione suas chaves do Supabase:
   ```env
   VITE_SUPABASE_URL=sua_url_do_supabase
   VITE_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
   ```

4. Execute o projeto:
   ```bash
   npm run dev
   ```

## Funcionalidades

- Landing page informativa
- Área de login/cadastro para empresas e candidatos
- Banco de currículos (área protegida)
- Integração com backend Supabase
