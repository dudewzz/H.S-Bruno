# H.S. Bruno — Centro de Aprendizado Tecnológico

> Documentação de referência do projeto, funcionalidades, estrutura técnica e uso.

- **Projeto:** H.S. Bruno — Centro de Aprendizado Tecnológico
- **Tipo:** plataforma educacional web
- **Público-alvo:** estudantes, professores e pessoas interessadas em informática
- **Áreas de estudo:** Hardware e Software
- **Acesso:** navegador de computador ou celular
- **Repositório:** https://github.com/dudewzz/H.S-Bruno
- **Endereço publicado:** https://h-s-bruno.vercel.app

---

## 1. Apresentação

O H.S. Bruno é uma plataforma educacional para organizar conteúdos introdutórios de informática em um ambiente digital. O aluno navega pelos módulos e aulas, realiza quizzes por aula e acompanha seu progresso.

A plataforma é planejada para computador e celular, acessada pelo navegador, sem instalação de aplicativo.

## 2. Problema e objetivos

O projeto busca facilitar o acesso a conteúdos de informática organizados em uma sequência didática, reunindo Hardware e Software e recursos para acompanhar o aprendizado.

Objetivos:
- Organizar os conteúdos em módulos e aulas.
- Disponibilizar uma área de videoaula para os assuntos.
- Permitir que o aluno acompanhe aulas concluídas.
- Mostrar progresso geral e meta semanal.
- Oferecer quizzes individuais de revisão por aula.
- Registrar progresso e pontuação.
- Disponibilizar painel administrativo para acompanhamento.

## 3. Organização didática

O planejamento contém **4 módulos e 17 aulas**:

| Módulo | Área | Conteúdos |
|---|---|---|
| Hardware — Módulo 1 | Hardware | Introdução ao hardware; Memória RAM; Armazenamento; Placa-mãe; Processador |
| Hardware — Módulo 2 | Hardware | Ferramentas e segurança; Montagem do computador; Limpeza preventiva; Diagnóstico de falhas |
| Software — Módulo 1 | Software | O que é software?; Sistemas operacionais; Arquivos e pastas; Instalação e atualização de programas |
| Software — Módulo 2 | Software | Aplicativos e utilitários; Segurança digital; Antivírus e atualizações; Solução de problemas de software |

Os módulos e assuntos estão definidos no código da aplicação. A área de videoaulas é preparada para exibir vídeos, mas os arquivos/links de aula precisam estar disponíveis para cada conteúdo.

## 4. Funcionalidades

### 4.1 Área do estudante
- **Início:** boas-vindas, atalhos para módulos, resumo de progresso e desempenho.
- **Módulos:** navegação pelos módulos de Hardware e Software.
- **Filtros e pesquisa:** localizar módulos e assuntos.
- **Aulas:** acessar os assuntos e a área de videoaula.
- **Quiz da aula:** quiz individual relacionado ao conteúdo de cada aula.
- **Meu Progresso:** consultar aulas concluídas e avanço geral.
- **Meta semanal:** acompanhar aulas concluídas na semana.
- **Conta/perfil:** opções de conta, perfil e saída.
- **Tema claro e escuro:** preferência visual disponível na aplicação.

### 4.2 Quizzes por aula e progresso

Cada uma das **17 aulas** possui um quiz próprio com **3 perguntas** relacionadas ao tema da aula, totalizando 51 perguntas planejadas.

Os quizzes oferecem correção automática, feedback/explicação das respostas e resultado. O quiz está integrado ao acompanhamento de progresso: a conclusão de uma aula depende da realização do quiz correspondente. Portanto, o progresso geral só pode atingir **100% quando os quizzes das 17 aulas estiverem concluídos**, além dos requisitos de conclusão definidos pela aplicação.

Os resultados dos quizzes e o progresso são utilizados para acompanhar o desempenho do estudante. O comportamento de refazer quiz e como os resultados são registrados deve ser conferido na versão em execução, pois pode sofrer alterações durante o desenvolvimento.

### 4.3 Cadastro e autenticação

A plataforma utiliza **Supabase Auth** para cadastro, login e gerenciamento da sessão. Os recursos associados ao estudante são vinculados à conta autenticada. A configuração de acesso/cadastro deve ser revisada no Supabase antes de disponibilizar o sistema ao público.

### 4.4 Perfil do estudante

O sistema possui recursos de conta e perfil. A página de conta é implementada em `account.js` e trabalha junto ao estado de autenticação e à interface principal.

### 4.5 Painel administrativo

O painel administrativo é acessado pelo arquivo `H.S Bruno/admin.html` e é destinado a contas com papel/permissão administrativa.

As áreas incluem:
- **Visão geral:** indicadores e resumo de estudantes/atividade.
- **Alunos:** busca e consulta de informações de acompanhamento.
- **Avaliações:** dados de resultados/pontuação.

O código do painel verifica a sessão e a autorização administrativa antes de carregar os dados. Os dados administrativos são obtidos por serviço de backend (Edge Function `admin-dashboard`). A proteção no servidor e as políticas de banco devem permanecer habilitadas; esconder o link no menu não é suficiente para proteger dados.

## 5. Tecnologias

| Tecnologia | Papel |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilo, layout, responsividade e temas |
| JavaScript | Navegação, módulos, quizzes, progresso, conta e interações |
| Supabase Auth | Cadastro, login e sessão |
| Supabase Database | Persistência de dados de progresso/resultados |
| Supabase Edge Functions | Endpoint de dados do painel administrativo |
| Git / GitHub | Versionamento e hospedagem do código-fonte |
| Vercel | Hospedagem/publicação web |
| Playwright | Testes automatizados de navegador |

As fontes DM Sans e Manrope são carregadas pelo Google Fonts. O cliente Supabase JS é carregado via CDN do jsDelivr.

## 6. Estrutura do código principal

A aplicação do estudante está na pasta `H.S Bruno/`.

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura e telas da plataforma do estudante; inclui o contêiner de quiz da aula |
| `style.css` | Estilos da interface principal e temas |
| `charts.css` | Estilos relacionados a gráficos/visualizações |
| `data.js` | Cliente Supabase, configuração e dados dos módulos/aulas |
| `core.js` | Funções centrais, armazenamento local, tema, estado e funcionalidades comuns |
| `learning.js` | Fluxo de aprendizagem, quiz individual, correção e resultado |
| `account.js` | Autenticação, sessão, conta e perfil |
| `admin.html` | Estrutura do painel administrativo |
| `admin.css` | Estilos do painel |
| `admin.js` | Lógica do painel, autorização e consultas administrativas |
| `videos/` | Pasta destinada aos arquivos de videoaulas, quando utilizados |

Os scripts principais são carregados na página nesta sequência: cliente Supabase, `data.js`, `core.js`, `learning.js) e `account.js`. A sequência importa porque os scripts compartilham dados e funções.

## 7. Dados, armazenamento e serviços

O projeto utiliza Supabase para autenticação e persistência de dados online. A tabela de progresso documentada é `public.student_progress`, associada ao identificador da conta. Ela contém informações de progresso e pontuação, como aulas/módulos concluídos e atividade.

O código também usa armazenamento do navegador (`localStorage`) para determinadas preferências e dados locais, incluindo a preferência de tema (`hsbruno_theme`) e chaves de progresso/quiz. Dados locais ficam no navegador e não devem ser considerados automaticamente sincronizados entre dispositivos. A sincronização de dados vinculados à conta depende da implementação e da disponibilidade do Supabase.

O painel administrativo consulta uma Edge Function chamada `admin-dashboard`. A função deve validar o papel/permissão administrativa no servidor.

**Segurança:** a chave publicável usada pelo cliente web não é uma chave secreta, mas as políticas RLS, permissões e validações do backend são essenciais. Nunca incluir service-role keys, tokens privados ou segredos em arquivos front-end ou na documentação.

## 8. Uso da plataforma

### 8.1 Acessar
1. Abra https://h-s-bruno.vercel.app em um navegador.
2. Crie uma conta ou entre com uma conta existente, se o cadastro estiver habilitado.
3. Use a navegação para abrir módulos, aulas, progresso e avaliações.

### 8.2 Estudar uma aula
1. Abra a área de módulos.
2. Escolha um módulo.
3. Selecione a aula/assunto.
4. Estude o material e assista ao vídeo, quando disponível.
5. Responda ao quiz daquela aula.
6. Consulte a correção e o feedback; a conclusão da aula é integrada ao quiz e ao progresso.

### 8.3 Acompanhar o progresso
Acesse **Meu Progresso** para ver as aulas concluídas e o percentual geral. O sistema utiliza 17 aulas como total do curso. Para alcançar 100%, os quizzes de todas as aulas precisam ser concluídos conforme as regras da aplicação.

### 8.4 Painel administrativo
1. Entre com uma conta que possua permissão de administrador.
2. Acesse `/admin.html`.
3. Se a conta estiver autorizada, o painel apresenta os dados disponíveis.
4. Navegue entre visão geral, alunos e avaliações.
5. Use o controle de tema para alternar entre claro e escuro.
6. Encerre a sessão usando a opção de sair.

O endereço da página administrativa não concede permissão por si só.

## 9. Executar localmente

1. Instale Git e Node.js (versão LTS recomendada).
2. Clone o repositório:
   ```bash
   git clone https://github.com/dudewzz/H.S-Bruno.git
   ```
3. Entre na pasta:
   ```bash
   cd H.S-Bruno
   ```
4. Abra o diretório no Visual Studio Code.
5. Sirva os arquivos da pasta `H.S Bruno/` usando um servidor local, como a extensão Live Server.
6. Abra no navegador o endereço local fornecido.

A plataforma requer internet para o Supabase e recursos externos. Cadastro, login e dados online dependem da configuração e disponibilidade dos serviços.

## 10. Testes automatizados

O repositório possui configuração de testes com Playwright, incluindo execução em Chromium, Firefox e WebKit.

Comandos (na raiz do repositório):
```bash
npx playwright test
npx playwright show-report
```

O histórico da documentação registra uma execução com **21 testes aprovados**. Esse número é um resultado histórico da execução naquela ocasião, não uma garantia do estado atual. Antes de uma apresentação ou entrega, executar novamente os testes e registrar o resultado atual.

A cobertura de testes não equivale a uma auditoria completa de segurança, integração com Supabase ou validação em dispositivos físicos.

## 11. Versionamento e publicação

O código é versionado no GitHub e a publicação é configurada pela Vercel. A automação de deploy pode publicar mudanças conforme a configuração da branch e do projeto de hospedagem.

Para atualizar a cópia local:
```bash
git pull
```

Após publicar, conferir o deploy na Vercel e testar o endereço público, especialmente autenticação, quizzes, progresso e painel.

## 12. Limitações e pendências

- Revisar e confirmar a disponibilidade de todas as videoaulas.
- Finalizar/revisar os materiais textuais de todas as aulas.
- Executar novamente a suíte de testes e atualizar o resultado documentado.
- Validar cadastro, login, recuperação/estado de sessão e sincronização online.
- Conferir os quizzes individualmente (17 quizzes, 3 perguntas cada).
- Testar a experiência em diferentes telas e dispositivos móveis.
- Revisar RLS, permissões do painel e Edge Function.
- Finalizar as informações de privacidade e orientar os usuários sobre os dados coletados.

## 13. Segurança e privacidade

Como o sistema pode ser utilizado por estudantes, inclusive menores de idade, a equipe deve:
- Explicar quais dados são coletados e por quê.
- Coletar somente os dados necessários.
- Restringir acesso aos dados administrativos.
- Garantir que cada estudante possa consultar/alterar apenas os próprios dados, conforme políticas do backend.
- Revisar políticas RLS e a Edge Function administrativa.
- Não versionar senhas, tokens ou chaves secretas.
- Definir canal de contato para questões sobre dados.

Esta documentação descreve o projeto e não substitui política de privacidade ou auditoria de segurança.

## 14. Melhorias previstas

- Inserir e validar as videoaulas e materiais de cada módulo.
- Verificar os 17 quizzes e seus feedbacks.
- Reexecutar os testes automatizados e documentar resultados atuais.
- Testar experiência móvel e acessibilidade.
- Revisar segurança do banco, autenticação e painel.
- Completar a documentação de privacidade.

## 15. Histórico de documentação

- **22/11/2026:** revisão da documentação para refletir a estrutura atual dos arquivos JavaScript separados (`data.js`, `core.js`, `learning.js`, `account.js`), quizzes individuais por aula, integração dos quizzes com o progresso e total de 17 aulas (51 perguntas planejadas). A atualização também esclarece armazenamento local versus dados online e diferencia resultado histórico de testes de verificação atual.

## 16. Considerações finais

O H.S. Bruno organiza uma plataforma de apoio ao ensino introdutório de Hardware e Software. A documentação deve acompanhar as alterações reais do código e diferenciar funcionalidades implementadas, dependências externas, itens planejados e resultados de testes que foram efetivamente executados.
