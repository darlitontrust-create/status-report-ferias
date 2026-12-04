# Status Report · Demandas de Férias

Report do time de BI para acompanhar, durante as férias (07/12 a 21/12/2026), as demandas que **não são acompanhadas via GLPI**.

- **Painel**: cartões, progresso por demanda, % concluído, status por equipe, pendentes e últimas atualizações.
- **Lançamento**: tarefas por demanda, com responsável, status, prazo (opcional) e orientação de como resolver.
- **Cards**: um cartão por demanda, com o resumo no topo.
- **Usuários** (só Administrador): liberar, editar e remover acessos.

Site estático (HTML + JavaScript) publicado no **GitHub Pages**. Login e dados ficam no **Firebase** (Authentication + Firestore, plano gratuito Spark).

## Arquivos

| Arquivo | Para quê |
|---|---|
| `index.html` | O sistema inteiro (telas, estilos e lógica) |
| `config.js` | Configuração do seu projeto Firebase (**você preenche**) |
| `seed.js` | Dados iniciais: 11 demandas, 45 tarefas e 3 usuários |
| `firestore.rules` | Regras de segurança do Firestore (quem lê e quem grava) |
| `firebase.json` | Usado só se você publicar as regras pelo Firebase CLI |
| `manifest.webmanifest`, `sw.js`, `icons/` | Deixam o report instalável como aplicativo (PWA) |

## Permissões

| Permissão | O que pode fazer |
|---|---|
| Visualizador | Só visualiza |
| Colaborador | Cria, edita e exclui demandas e tarefas |
| Administrador | Tudo do Colaborador e também inclui, edita e exclui usuários |

Os e-mails do dono (`DONOS` em `config.js`, repetidos em `firestore.rules`) sempre entram como Administrador.

Cada usuário cadastrado gera um documento em `usuarios` (nome, e-mails e permissão) e um documento por e-mail em `acessos`. As regras do Firestore usam esse `acessos` para conferir a permissão de quem está logado.

## Login

- **Usuário** é o e-mail cadastrado na aba **Usuários**. A **senha** é definida pelo administrador no campo "Senha inicial", ao liberar o acesso.
- Cada pessoa pode trocar a própria senha pelo menu **Alterar senha**. Quem esquecer usa "Esqueci minha senha" na tela de login e recebe um link por e-mail.
- O administrador principal (e-mails em `DONOS`) cria a própria senha no primeiro acesso, pelo link "Primeiro acesso do administrador".
- No Firebase, ative em Authentication o provedor **E-mail/senha** (sem o link do e-mail).

## Atualizações

Toda vez que um arquivo novo é publicado no GitHub, o app percebe a mudança e recarrega sozinho em todos os aparelhos. Ele confere quando a tela volta a ficar visível e a cada 3 minutos. Ao mudar o `sw.js`, troque o número da versão em `CACHE` (por exemplo, `status-report-v3`).
