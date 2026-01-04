# Serviços da API - Psicologia Vitória Web

Este diretório contém a configuração da API e os serviços para comunicação com o backend.

## Estrutura

```
services/
├── api.ts              # Configuração principal do axios
├── auth/
│   └── index.ts        # Serviço de autenticação
├── users/
│   └── index.ts        # Serviço de usuários
└── index.ts            # Exportações centralizadas
```

## Configuração da API (api.ts)

O arquivo `api.ts` configura uma instância do axios com:

- **Base URL**: `http://localhost:3000`
- **Timeout**: 10 segundos
- **Interceptor de Request**: Adiciona automaticamente o token JWT em todas as requisições
- **Interceptor de Response**: Trata erros 401 (não autorizado) redirecionando para login

## Serviço de Autenticação (auth/)

### Métodos disponíveis:

#### `login(loginDto: LoginDto)`

Realiza o login do usuário.

```typescript
import { authService } from "@/services";

const result = await authService.login({
  email: "usuario@exemplo.com",
  password: "senha123",
});

if (result.status) {
  console.log("Login bem-sucedido!", result.data);
}
```

#### `register(registerDto: RegisterDto)`

Registra um novo usuário.

```typescript
import { authService } from "@/services";

const result = await authService.register({
  name: "João Silva",
  email: "joao@exemplo.com",
  password: "senha123",
});
```

#### `logout()`

Realiza o logout removendo o token e dados do usuário.

```typescript
import { authService } from "@/services";

authService.logout(); // Redireciona para /login
```

#### `isAuthenticated()`

Verifica se o usuário está autenticado.

```typescript
import { authService } from "@/services";

if (authService.isAuthenticated()) {
  console.log("Usuário está logado");
}
```

#### `getCurrentUser()`

Obtém os dados do usuário logado.

```typescript
import { authService } from "@/services";

const user = authService.getCurrentUser();
console.log(user?.name);
```

## Serviço de Usuários (users/)

### Métodos disponíveis:

#### `findAll()`

Busca todos os usuários (requer autenticação).

```typescript
import { usersService } from "@/services";

const result = await usersService.findAll();
if (result.status) {
  console.log("Usuários:", result.data);
}
```

#### `findOne(id: number)`

Busca um usuário por ID (requer autenticação).

```typescript
import { usersService } from "@/services";

const result = await usersService.findOne(1);
if (result.status) {
  console.log("Usuário:", result.data);
}
```

#### `create(createUserDto: CreateUserDto)`

Cria um novo usuário.

```typescript
import { usersService } from "@/services";

const result = await usersService.create({
  name: "Maria Santos",
  email: "maria@exemplo.com",
  password: "senha123",
});
```

#### `update(id: number, updateUserDto: UpdateUserDto)`

Atualiza um usuário existente (requer autenticação).

```typescript
import { usersService } from "@/services";

const result = await usersService.update(1, {
  name: "Maria Santos Silva",
});
```

## Tipos e Interfaces

### ResultDTO

Padrão de resposta da API:

```typescript
interface ResultDTO<T = any> {
  status: boolean;
  message: string;
  data?: T;
}
```

### User

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}
```

### LoginDto

```typescript
interface LoginDto {
  email: string;
  password: string;
}
```

### RegisterDto

```typescript
interface RegisterDto {
  name: string;
  email: string;
  password: string;
}
```

## Importação

Você pode importar os serviços de forma centralizada:

```typescript
// Importar tudo
import { authService, usersService, api } from "@/services";

// Ou importar tipos
import type { User, LoginDto, ResultDTO } from "@/services";
```

## Armazenamento Local

Os seguintes dados são armazenados no `localStorage`:

- **auth_token**: Token JWT de autenticação
- **auth_user**: Dados do usuário logado (JSON)

Esses dados são gerenciados automaticamente pelos métodos de autenticação.

## Tratamento de Erros

Todas as requisições podem lançar erros. Use try/catch:

```typescript
try {
  const result = await authService.login({ email, password });
  if (result.status) {
    // Sucesso
  } else {
    // Erro retornado pela API
    console.error(result.message);
  }
} catch (error) {
  // Erro de rede ou outro erro
  console.error("Erro na requisição:", error);
}
```
