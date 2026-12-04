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

## Permissões

| Permissão | O que pode fazer |
|---|---|
| Visualizador | Só visualiza |
| Colaborador | Cria, edita e exclui demandas e tarefas |
| Administrador | Tudo do Colaborador e também inclui, edita e exclui usuários |

O e-mail `darlitontrust@gmail.com` é o dono e sempre entra como Administrador (definido em `config.js` e em `firestore.rules`).

Cada usuário cadastrado gera um documento em `usuarios` (nome, e-mails e permissão) e um documento por e-mail em `acessos`. As regras do Firestore usam esse `acessos` para conferir a permissão de quem está logado.
