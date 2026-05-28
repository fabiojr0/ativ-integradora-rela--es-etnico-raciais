Atue como um Engenheiro de Software Sênior especialista em React Native, Expo e TypeScript. Quero criar a estrutura inicial de um aplicativo de conscientização sobre relações étnico-raciais focado em combater o racismo, educar a população e oferecer apoio a vítimas.

O aplicativo deve ser desenvolvido utilizando:
- React Native com Expo (fluxo gerenciado/Managed Workflow)
- Expo Router (File-based routing com abas/Tabs)
- TypeScript para tipagem estática
- Reacticx (reacticx.com) como a biblioteca principal de componentes UI/UX, aproveitando os seus componentes animados e modernos integrados com Reanimated e Skia
- Lucide React Native para ícones (se necessário para complementar)

### 1. ARQUITETURA E TELAS DO APP
O aplicativo deve conter a seguinte estrutura de navegação por Abas (Tabs):

- (tabs)/index (Início): Dashboard com artigos em destaque, "Dica do Dia" sobre igualdade racial e um botão de acesso rápido para "Denúncia Urgente" usando componentes interativos do Reacticx.
- (tabs)/educacao (Aprender): Espaço com trilhas de conteúdo educativo (ex: "O que é racismo estrutural?", "Letramento Racial", "Microagressões"). Deve incluir uma subseção para Quizzes interativos de fixação utilizando micro-animações do Reacticx.
- (tabs)/direito (Seus Direitos): Guia prático sobre a legislação (ex: Estatuto da Igualdade Racial, Racismo vs. Injúria Racial) e orientações passo a passo sobre como agir em casos de discriminação.
- (tabs)/apoio (Apoio e Denúncia): Central com contatos úteis (Disque 100, delegacias especializadas) e uma lista ou grid interativo para localizar órgãos de apoio e ONGs locais.
- (tabs)/registro (Registrar Ocorrência): Um diário/espaço seguro e privado para o usuário registrar relatos de ocorrências (data, local, descrição, testemunhas) que serve como memória técnica para futuras denúncias oficiais.

### 2. REQUISITOS NÃO-FUNCIONAIS E DE DESIGN
- UI/UX Fluida: Aproveite o poder do Reacticx para trazer uma interface moderna, intuitiva e com feedbacks táteis e visuais (micro-animações) de alto padrão.
- Acessibilidade (A11y): Alto contraste de cores, suporte a leitores de tela (accessible, accessibilityLabel) e fontes legíveis.
- Cores: Design limpo, acolhedor e institucional. Focar em tons de terra modernos, azul institucional para suporte e cinzas limpos.
- Segurança: O espaço de registro de ocorrências deve armazenar os dados apenas localmente por enquanto (ex: usando Expo SecureStore ou AsyncStorage).

### 3. O QUE VOCÊ DEVE GERAR AGORA:
1. A estrutura de pastas sugerida para o projeto utilizando Expo Router (`app/`, `components/`, `hooks/`, `utils/`).
2. O arquivo `package.json` atualizado com as dependências essenciais do Expo, Expo Router, TypeScript e o `reacticx` (além de peer dependencies necessárias como react-native-reanimated).
3. O código do layout principal de navegação: `app/(tabs)/_layout.tsx`.
4. O código da tela inicial `app/(tabs)/index.tsx` utilizando os padrões e componentes da biblioteca Reacticx para renderizar o dashboard, cards de conteúdo e o botão de emergência para denúncia.

Gere o código limpo, componentizado, com tipagem TypeScript estrita e comentários explicativos seguindo o guia de guias do Reacticx (reacticx.com/docs/guides).