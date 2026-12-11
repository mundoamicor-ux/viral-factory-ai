# Viral Factory AI — SaaS web (fundação técnica)

Este projeto é uma fundação Next.js + Supabase para uma plataforma SaaS acessada pelo navegador.

## O que já está nesta etapa
- Landing page responsiva com a identidade da plataforma.
- Apresentação dos planos comerciais propostos.
- Estrutura inicial de tabelas PostgreSQL para contas, assinaturas, influencers, gerações, uso diário e catálogo de produtos.
- Políticas iniciais de Row Level Security para separar os dados dos clientes.
- Arquivo de configuração de limites por plano.

## Ainda não está pronto para produção
Não há deploy, domínio, autenticação conectada, checkout, webhooks, geração real de IA, integrações de marketplace nem rotina de exclusão automática ativa. Os botões de contratação são apenas visuais. Não inserir chaves reais neste ZIP nem publicar antes de revisar segurança e custos.

## Stack proposta
- Next.js + TypeScript: site e aplicação web.
- Supabase: autenticação, PostgreSQL e armazenamento privado.
- Workers/filas: geração assíncrona de imagens e vídeos.
- Provedores de IA: adaptadores separados para permitir trocar fornecedor e controlar custo.
- Gateway de pagamento: escolher e integrar após validar tarifas e recorrência no Brasil.
- Integrações de marketplaces: usar somente APIs, programas e dados permitidos pelos respectivos termos.

## Executar localmente
1. Instale Node.js LTS.
2. Extraia o ZIP.
3. Execute `npm install`.
4. Copie `.env.example` para `.env.local` e preencha as credenciais de um projeto Supabase.
5. Execute `npm run dev`.

## Próximas entregas de engenharia
1. Configurar Supabase Auth e perfil administrador inicial.
2. Implementar middleware de sessão e painel protegido.
3. Implementar reserva transacional de uso (limite diário + mensal).
4. Implementar checkout e webhooks de assinatura.
5. Implementar geração de imagem/vídeo por fila, callback e storage privado.
6. Implementar expiração e exclusão efetiva de arquivos após 24h.
7. Integrar catálogos e rankings permitidos de marketplaces.
8. Testes de segurança, carga, custo e deploy.
