# @pinga/sdk

SDK oficial em TypeScript da [Pinga](https://pinga.api.br), API de email transacional.

- Roda em **Node 20+**, **Bun** e **Cloudflare Workers**: usa o `fetch` nativo e não tem dependência de runtime.
- ESM, com tipos gerados do [contrato público](https://docs.pinga.api.br/openapi-public.json).
- Idempotência, retentativa, paginação, erros tipados e verificação de webhook já resolvidos.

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

## Validar um endereço no cadastro

`emails.validate` diz se um endereço pode receber email, com as mesmas regras que o envio aplica.
Não grava nada e não envia nada, então serve para validar o campo de email de um formulário antes
de salvar. Endereço recusável é resposta normal, não erro:

```ts
const { result, reason, suggestion } = await pinga.emails.validate(form.email);

if (result === "undeliverable") {
  if (suggestion) {
    // reason === "likely_typo": "ana@gmial.com" → "ana@gmail.com"
    return showHint(`Você quis dizer ${suggestion}?`);
  }
  return showError("Este endereço não recebe email."); // invalid_syntax ou undeliverable_domain
}

// "deliverable" ou "unknown": aceite. "unknown" quer dizer que não deu para confirmar agora
// (o DNS do domínio não respondeu a tempo, por exemplo), não que o endereço seja ruim.
```

`result` é `deliverable`, `undeliverable` ou `unknown`. `reason` vem preenchido em
`undeliverable`: `invalid_syntax`, `likely_typo` ou `undeliverable_domain`. Trate um valor que você
não conhece como `unknown`: a API pode acrescentar valores novos. A chamada aceita API key de escopo
`send`, não leva `Idempotency-Key` e só lança `PingaError` para requisição malformada (`422`, email
vazio) e as falhas comuns (`401`, `403`, `429`).

## Recursos

| Recurso | Métodos |
|---|---|
| `pinga.emails` | `send`, `validate` |
| `pinga.notifications` | `create`, `list`, `get`, `update`, `delete`, `trigger` |
| `pinga.templates` | `create`, `list`, `get`, `getBySlug`, `update`, `delete`, `deletionPreflight`, `listVersions`, `publish`, `discardDraft`, `archive`, `unarchive`, `preview`, `diffVersion`, `restoreVersion`, `export`, `exportVersion`, `import` |
| `pinga.deliveries` | `list`, `get`, `resend`, `listWebhookAttempts` |
| `pinga.webhooks` | `create`, `list`, `get`, `update`, `delete`, `rotateSecret`, `test`, `listAttempts`, `reactivate`, `replayFailed`, `verifySignature`, `constructEvent` |
| `pinga.suppressions` | `create`, `list`, `delete` |

Os nomes dos campos são os do wire, em `snake_case`, iguais aos da
[referência da API](https://docs.pinga.api.br/referencia/envio/emails/post). Campanhas, listas de
contatos, segmentos e domínios remetentes entram numa versão seguinte.

```ts
// Dispara um tipo de notificação
await pinga.notifications.trigger("resgate_de_brinde", {
  recipient: { email: "ana@exemplo.com.br", name: "Ana" },
  variables: { nome: "Ana", brinde: "camiseta tamanho M" },
});

// Template: update grava rascunho, publish promove à próxima versão
await pinga.templates.update(templateId, { subject: "Seu brinde chegou, {{ nome }}" });
await pinga.templates.publish(templateId, { change_summary: "novo assunto" });

// Status de uma entrega
const delivery = await pinga.deliveries.get(delivery_id);
```

## Paginação

Toda listagem devolve um `PagePromise`. Com `await`, você recebe a primeira página; com
`for await`, percorre todos os itens e o SDK busca as páginas seguintes por `next_cursor`.

```ts
// Todos os bounces, página a página, sob demanda
for await (const delivery of pinga.deliveries.list({ status: "bounced", limit: 100 })) {
  console.log(delivery.id);
}

// Controle manual
let page = await pinga.templates.list({ limit: 20 });
while (page.hasNextPage()) {
  page = await page.nextPage();
}
```

O cursor é opaco: guarde e reenvie `next_cursor` como está (`list({ cursor })`).

## Webhooks

Verifique a assinatura com o **corpo bruto** da requisição, antes de interpretar o JSON:

```ts
import { constructWebhookEvent, PingaWebhookVerificationError } from "@pinga/sdk";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    try {
      const event = await constructWebhookEvent({
        payload: await request.text(),
        signature: request.headers.get("X-Webhook-Signature"),
        secret: env.PINGA_WEBHOOK_SECRET,
      });
      if (event.type === "email.bounced") {
        // ...
      }
      return new Response(null, { status: 204 });
    } catch (error) {
      if (error instanceof PingaWebhookVerificationError) return new Response(null, { status: 400 });
      throw error;
    }
  },
};
```

- a comparação é em tempo constante (`crypto.subtle.verify`);
- assinatura com mais de 5 minutos de diferença do relógio local é recusada (`toleranceSeconds` muda);
- durante a rotação do segredo, passe os dois: `secret: [novo, antigo]`. A rotação vale na entrega
  seguinte, sem janela de graça no servidor;
- `verifyWebhookSignature(...)` devolve `true`/`false` em vez de lançar.

No Express, use `express.raw({ type: "application/json" })` na rota do webhook e passe `req.body`
(um `Buffer`) como `payload`.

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
bun run smoke         # smoke de integração (ver test/smoke/smoke.test.ts)
bun run check:coverage # gate de cobertura SDK × contrato
bun run typecheck
bun run build
bun run sync:contract # atualiza openapi/openapi-public.json e regenera os tipos
```

### Gate de cobertura SDK × contrato

`bun run check:coverage` compara o registro de operações do SDK (`src/operations.ts`) com o
`openapi-public.json`. Falha quando:

- uma operação das tags em `sdk-coverage.json` não tem método no SDK;
- um método aponta para uma operação que não existe mais, ou que mudou de método, path ou
  exigência de `Idempotency-Key`;
- uma entrada do registro não é chamada por nenhum método;
- uma exclusão está vencida ou sem motivo.

Para deixar uma operação do escopo de fora, acrescente `{ "operationId": "...", "reason": "..." }`
em `exclusions`. O workflow `contract-drift` roda o mesmo gate, todo dia útil, contra o contrato
publicado em `https://docs.pinga.api.br/openapi-public.json`.

Os tipos em `src/generated/openapi.ts` saem do contrato vendorizado em `openapi/openapi-public.json`
por `bun run generate:types` e são commitados. O cliente é escrito à mão.

## Licença

MIT
