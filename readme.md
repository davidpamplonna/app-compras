# comprar

Aplicativo mobile para gerenciar listas de compras, desenvolvido com React Native e Expo.

## Funcionalidades

- Adicionar itens à lista de compras
- Filtrar itens por status: Pendentes ou Comprados
- Alterar o status dos itens
- Remover itens individualmente
- Limpar toda a lista
- Persistência dos dados localmente usando AsyncStorage

## Estrutura do Projeto

```
├── assets/                # Imagens e ícones
├── src/
│   ├── app/
│   │   └── Home/         # Tela principal
│   ├── components/       # Componentes reutilizáveis (Button, Filter, Input, Item, StatusIcons)
│   ├── storege/          # Lógica de armazenamento dos itens
│   └── types/            # Tipos e enums
├── index.ts              # Ponto de entrada do app
├── package.json
├── tsconfig.json
└── app.json
```

## Instalação

1. Clone o repositório:
   ```sh
   git clone <url-do-repositório>
   cd comprar
   ```

2. Instale as dependências:
   ```sh
   npm install
   ```

3. Inicie o projeto:
   ```sh
   nxp expo start
   ```

## Scripts

- `npm start`: Inicia o Expo
- `npm run android`: Executa no Android
- `npm run ios`: Executa no iOS
- `npm run web`: Executa no navegador

