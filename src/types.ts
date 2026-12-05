// Apelidos legíveis sobre os tipos gerados do contrato (src/generated/openapi.ts).
import type { components } from "./generated/openapi.js";

type Schemas = components["schemas"];

// Envio
export type SendEmailParams = Schemas["SendEmailRequest"];
export type SendEmailResponse = Schemas["SendEmailResponse"];
