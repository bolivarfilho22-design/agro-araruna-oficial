# Guia de Deploy no Vercel - Agrogestão Araruna

Este guia fornece instruções passo a passo para fazer o deploy da aplicação Agrogestão Araruna no Vercel.

## Pré-requisitos

- Conta no [Vercel](https://vercel.com)
- Conta no [GitHub](https://github.com)
- Projeto Supabase configurado

## Passo 1: Preparar o Repositório

Certifique-se de que todos os arquivos estão commitados no GitHub:

```bash
git add .
git commit -m "Preparar para deploy no Vercel"
git push origin main
```

## Passo 2: Importar Projeto no Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em **"Add New Project"**
3. Selecione **"Import Git Repository"**
4. Escolha o repositório do GitHub: `agrogestão-araruna-oficial`
5. Clique em **"Import"**

## Passo 3: Configurar o Projeto

### Configurações de Build

O Vercel detectará automaticamente que é um projeto Vite. Verifique se as configurações estão corretas:

- **Framework Preset**: Vite
- **Root Directory**: `agro-araruna-oficial`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### Variáveis de Ambiente

Configure as seguintes variáveis de ambiente no Vercel:

1. Clique em **"Environment Variables"**
2. Adicione as seguintes variáveis:

| Nome | Valor | Descrição |
|------|-------|-----------|
| `GEMINI_API_KEY` | `sua_chave_api_gemini` | Chave da API do Google Gemini |
| `VITE_SUPABASE_URL` | `https://daiguefsglnhicpvyzft.supabase.co` | URL do projeto Supabase |
| `VITE_SUPABASE_ANON_KEY` | `sua_chave_anon_supabase` | Chave anônima do Supabase |

> **⚠️ IMPORTANTE**: Nunca commite o arquivo `.env.local` no Git. Use o arquivo `.env.example` como referência.

## Passo 4: Deploy

1. Clique em **"Deploy"**
2. Aguarde o processo de build e deploy (geralmente leva 1-3 minutos)
3. Após concluído, você receberá uma URL de produção

## Passo 5: Verificar o Deploy

1. Acesse a URL fornecida pelo Vercel
2. Verifique se a aplicação carrega corretamente
3. Teste a conexão com o Supabase:
   - Tente fazer login (se aplicável)
   - Verifique se os dados são carregados
   - Teste operações de CRUD

## Configurações Adicionais

### Domínio Personalizado

Para adicionar um domínio personalizado:

1. Vá para **Settings** → **Domains**
2. Clique em **"Add"**
3. Digite seu domínio
4. Siga as instruções para configurar os registros DNS

### Deploys Automáticos

O Vercel fará deploy automático sempre que você fizer push para a branch `main`:

```bash
git add .
git commit -m "Atualização da aplicação"
git push origin main
```

### Branches de Preview

Você pode criar branches de desenvolvimento para testar mudanças:

```bash
git checkout -b desenvolvimento
# Faça suas alterações
git push origin desenvolvimento
```

O Vercel criará automaticamente uma URL de preview para essa branch.

## Solução de Problemas

### Build Falha

Se o build falhar, verifique:

1. **Logs de Build**: Clique em "View Build Logs" para ver detalhes
2. **Dependências**: Certifique-se de que todas as dependências estão no `package.json`
3. **TypeScript**: Verifique se não há erros de tipo

### Variáveis de Ambiente

Se a aplicação não conecta ao Supabase:

1. Verifique se as variáveis de ambiente estão corretas
2. Certifique-se de que os nomes começam com `VITE_`
3. Faça um novo deploy após alterar variáveis de ambiente

### Rotas 404

Se as rotas da aplicação retornam 404:

- Verifique se o arquivo `vercel.json` está presente
- Confirme que as regras de rewrite estão configuradas corretamente

## Monitoramento

### Analytics

O Vercel fornece analytics gratuito:

1. Vá para **Analytics** no dashboard
2. Visualize métricas de performance e uso

### Logs

Para ver logs em tempo real:

1. Vá para **Deployments**
2. Clique no deployment ativo
3. Selecione **"Runtime Logs"**

## Recursos Úteis

- [Documentação do Vercel](https://vercel.com/docs)
- [Guia de Deploy Vite](https://vitejs.dev/guide/static-deploy.html#vercel)
- [Documentação Supabase](https://supabase.com/docs)

## Suporte

Para problemas ou dúvidas:

- Consulte os logs de build no Vercel
- Verifique a documentação oficial
- Entre em contato com o suporte do Vercel
