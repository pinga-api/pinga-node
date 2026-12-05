# @pinga/sdk

SDK oficial em TypeScript da [Pinga](https://pinga.api.br), API de email transacional.

- Roda em **Node 20+**, **Bun** e **Cloudflare Workers**: usa o `fetch` nativo e não tem dependência de runtime.
- ESM, com tipos gerados do [contrato público](https://docs.pinga.api.br/openapi-public.json).
- Idempotência, retentativa e erros tipados já resolvidos.

> Versão `0.x`: a superfície pode mudar entre versões menores até o contrato da API estabilizar.

## Instalação

```bash
npm install @pinga/sdk
# ou
bun add @pinga/sdk
```

## Primeiro envio

Você precisa de uma API key (painel → **Configurações → API keys**), de um domínio remetente
verificado e de um template publicado. O [início rápido](https://docs.pinga.api.br/inicio-rapido)
cobre os três passos.

```bash
export PINGA_API_KEY="pg_live_..."
```

```ts
import { Pinga } from "@pinga/sdk";

const pinga = new Pinga(); // lê PINGA_API_KEY do ambiente

const { delivery_id } = await pinga.emails.send(
  {
    template: { slug: "resgate_de_brinde" },
    recipient: { email: "ana@exemplo.com.br", name: "Ana" },
    variables: { nome: "Ana", brinde: "camiseta tamanho M" },
    category: "transactional",
  },
  { idempotencyKey: `pedido-${pedidoId}` },
);
```

O envio é assíncrono: a resposta (`202`) diz que a Pinga aceitou o trabalho, não que o email chegou.

Envio com HTML direto, sem template:

```ts
await pinga.emails.send({
  from: { address: "no-reply@suaempresa.com.br", name: "Sua Empresa" },
  to: { address: "ana@exemplo.com.br" },
  subject: "Seu recibo",
  html: "<p>Obrigado pela compra.</p>",
  category: "transactional",
});
```

## Configuração

```ts
const pinga = new Pinga({
  apiKey: "pg_live_...", // padrão: PINGA_API_KEY
  baseUrl: "https://api.pinga.api.br", // padrão; ou PINGA_BASE_URL
  maxRetries: 2, // retentativas automáticas por chamada
  timeoutMs: 30_000, // por tentativa
});
```

Em Cloudflare Workers, passe a chave a partir do binding: `new Pinga({ apiKey: env.PINGA_API_KEY })`.

Toda chamada aceita um último argumento de opções: `idempotencyKey`, `maxRetries`, `timeoutMs`,
`signal` (`AbortSignal`) e `headers`.

## Idempotência

As operações que a API protege com `Idempotency-Key` (envio, criação de template, publicação e
outras) sempre saem com uma chave:

- passe `idempotencyKey` para usar a sua. É o recomendado: uma chave derivada do seu domínio
  (`pedido-8412-recibo`) protege também contra o seu próprio processo reenviar;
- sem ela, o SDK gera uma por chamada e **reaproveita a mesma em todas as retentativas**. Uma
  retentativa automática nunca vira um segundo email.

## Retentativas

O SDK retenta sozinho, até `maxRetries` vezes:

- `429`, respeitando o `Retry-After`;
- `5xx` e falha de rede, com backoff exponencial e jitter;
- `409` de "requisição com esta chave em andamento".

Só operação idempotente é retentada: `GET`, ou escrita que leva `Idempotency-Key`. Uma escrita sem
chave falha na primeira tentativa, e a decisão de repetir fica com você.

## Erros

Toda falha é um `PingaError`. A API responde erros em
[Problem Details](https://docs.pinga.api.br/convencoes), e o SDK expõe os campos:

```ts
import { PingaError } from "@pinga/sdk";

try {
  await pinga.emails.send({ template: { slug: "boas_vindas" }, recipient: { email: "ana@exemplo.com.br" } });
} catch (error) {
  if (error instanceof PingaError) {
    error.type; // URI estável, ex.: "https://pinga.api.br/errors/validation" — use este para lógica
    error.status; // 422
    error.title; // texto para humanos
    error.detail;
    error.traceId; // mande junto ao pedir suporte
    error.errors; // validação: campo → mensagens
    error.variableErrors; // variáveis de template ausentes ou inválidas
  }
  throw error;
}
```

Erros que nascem no SDK, sem resposta da API, têm `status` `0` e `type` em `SdkErrorType`:
`connection_error`, `timeout`, `aborted` e `invalid_response`.

A API key nunca aparece em mensagem de erro.

## Compatibilidade

A API pode acrescentar campos a qualquer momento. O SDK não valida respostas contra um schema
fechado: campo desconhecido é ignorado, nunca erro.

## Desenvolvimento

```bash
bun install
bun run test          # testes unitários
bun run typecheck
bun run build
bun run sync:contract # atualiza openapi/openapi-public.json e regenera os tipos
```

Os tipos em `src/generated/openapi.ts` saem do contrato vendorizado em `openapi/openapi-public.json`
por `bun run generate:types` e são commitados. O cliente é escrito à mão.

## Licença

MIT
