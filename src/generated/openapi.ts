// Gerado por scripts/generate-types.ts a partir de openapi/openapi-public.json. Não edite à mão.

export interface paths {
    "/v1/emails": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Queue an email send (direct send mode). */
        post: operations["sendEmail"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/emails/validate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Check whether an email address can receive mail, with the same rules the send applies. */
        post: operations["validateEmail"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/notifications/{slug}/trigger": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Trigger a notification (fan-out across configured channels). */
        post: operations["triggerNotification"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/webhooks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List webhooks of the current organization. */
        get: operations["listWebhooks"];
        put?: never;
        /** Create a customer webhook. The plaintext secret is returned once. */
        post: operations["createWebhook"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/webhooks/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a webhook and its 10 most recent delivery attempts. */
        get: operations["getWebhook"];
        /** Update a webhook (url, events, active flag, description). */
        put: operations["updateWebhook"];
        post?: never;
        /** Soft-delete a webhook. */
        delete: operations["deleteWebhook"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/webhooks/{id}/rotate-secret": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Generate a new signing secret for the webhook. Old secret is invalidated immediately. */
        post: operations["rotateWebhookSecret"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/webhooks/{id}/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Dispatch a synthetic 'test' event to the webhook to validate the endpoint. */
        post: operations["testWebhook"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/webhooks/{id}/attempts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List delivery attempts for a webhook (with optional event_id/status filters). */
        get: operations["listWebhookAttempts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/webhooks/{id}/reactivate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Re-enable a webhook that was disabled (manually or automatically). */
        post: operations["reactivateWebhook"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/webhooks/{id}/replay-failed": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Replay dead-lettered events for a webhook within an optional time window. */
        post: operations["replayFailedWebhookAttempts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List templates for the current organization (cursor-paginated). */
        get: operations["listTemplates"];
        put?: never;
        /** Create a new template — send `document` for a visual template or `body` for a raw MJML/HTML one (exactly one of the two). Creates version 1, compiles the content, and reconciles the variable schema. */
        post: operations["createTemplate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a template by id. Supports ?version=N and ?include_versions=true (cap 20). */
        get: operations["getTemplate"];
        /** Update a template. Edit a visual template through `document` and a raw one through `body`/`subject`/`text_body` — a template keeps the kind it was created with. Content changes upsert the draft version; metadata-only updates mutate in place. */
        put: operations["updateTemplate"];
        post?: never;
        /** Hard delete a template. Returns 409 with blockers[] if any of (notification_type_reference, recent_activity, must_archive_first) apply. `?force=true` skips only must_archive_first. */
        delete: operations["deleteTemplate"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/by-slug/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a template by slug (lookup is case-insensitive). */
        get: operations["getTemplateBySlug"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}/versions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List all versions of a template (cursor-paginated). */
        get: operations["listTemplateVersions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Promote the active draft to a new published, immutable version. Fails 409 if no draft exists. */
        post: operations["publishTemplate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}/draft": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Discard the active draft of a template. Returns 204 even if no draft exists (idempotent). */
        delete: operations["discardTemplateDraft"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}/archive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Archive a template. Frees the slug for a new active template while preserving versions and history. Idempotent. */
        post: operations["archiveTemplate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}/unarchive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Unarchive a template. Returns 409 if another active template now owns the slug. Idempotent on active templates. */
        post: operations["unarchiveTemplate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}/deletion-preflight": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Inspect the blockers that would prevent DELETE /v1/templates/{id}. Returns `blockers[]` plus `can_delete` and `can_delete_with_force` so the UI can render the destructive modal pre-flight. */
        get: operations["getTemplateDeletionPreflight"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Render a template with sample variables and return { subject, html, text }. Does not persist anything. */
        post: operations["previewTemplate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}/versions/{n}/diff": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return a structured diff between two versions of a template. Defaults to comparing against version N-1; pass ?against=M to compare against an explicit version. */
        get: operations["diffTemplateVersion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}/versions/{n}/restore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create a new published version whose content is identical to v_N. Source version is not mutated; a coexisting draft is preserved. */
        post: operations["restoreTemplateVersion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Export the active version of a template as a pinga.template.v1 envelope. Pass ?as=download for Content-Disposition. */
        get: operations["exportTemplate"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/{id}/versions/{n}/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Export a specific version of a template as a pinga.template.v1 envelope. Always audited. */
        get: operations["exportTemplateVersion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/templates/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Import a pinga.template.v1 envelope and create a new template (always version 1). Accepts ?slug= and ?name= overrides. */
        post: operations["importTemplate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/media-assets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lista a biblioteca de imagens da organização. */
        get: operations["listMediaAssets"];
        put?: never;
        /** Sobe uma imagem (JPEG/PNG) normalizada pro bucket público de assets. */
        post: operations["uploadMediaAsset"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/media-assets/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Exibe uma imagem e os templates que a utilizam. */
        get: operations["getMediaAsset"];
        put?: never;
        post?: never;
        /** Oculta uma imagem da biblioteca sem apagar o objeto público. */
        delete: operations["deleteMediaAsset"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/sender-domains": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List sender domains for the current organization with cursor pagination and optional status filter. */
        get: operations["listSenderDomains"];
        put?: never;
        /** Create a sender domain identity in SES and return DNS records for DKIM, SPF, and DMARC. */
        post: operations["createSenderDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/sender-domains/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a sender domain by id, including DNS records recomputed from stored DKIM tokens. */
        get: operations["getSenderDomain"];
        put?: never;
        post?: never;
        /** Delete a sender domain identity from SES and soft-delete the local record. */
        delete: operations["deleteSenderDomain"];
        options?: never;
        head?: never;
        /** Update a sender domain's nickname. Send an empty string to clear it. */
        patch: operations["updateSenderDomain"];
        trace?: never;
    };
    "/v1/sender-domains/{id}/check-dns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Actively resolve SPF, DMARC and MX for a sender domain and store the result. */
        post: operations["checkSenderDomainDns"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/sender-domains/{id}/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Check a sender domain verification state in SES and update the local status. */
        post: operations["verifySenderDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/sender-identities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List sendable addresses for the current organization, optionally filtered by sender domain. */
        get: operations["listSenderIdentities"];
        put?: never;
        /** Register a sendable address under a sender domain. */
        post: operations["createSenderIdentity"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/sender-identities/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove a sending address. Refused with 409 while a template or campaign still uses it. */
        delete: operations["deleteSenderIdentity"];
        options?: never;
        head?: never;
        /** Update the display name and reply-to of a sending address. */
        patch: operations["updateSenderIdentity"];
        trace?: never;
    };
    "/v1/sender-identities/{id}/default": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Make this address the organization's default sender. */
        post: operations["setDefaultSenderIdentity"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/test-environment": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Return the managed test sender domain and the recipients it can deliver to. */
        get: operations["getTestEnvironment"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/test-environment/recipient-verifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Ask the email provider to verify one of the account's addresses as a test recipient. */
        post: operations["createTestRecipientVerification"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/deliveries": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List deliveries with filters and cursor pagination. */
        get: operations["listDeliveries"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/deliveries/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a delivery with rendered content and event timeline. */
        get: operations["getDelivery"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/deliveries/{id}/resend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create a new queued delivery by resending an existing delivery. */
        post: operations["resendDelivery"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/deliveries/{id}/webhook-attempts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List outbound webhook attempts made for a delivery's events (cursor pagination). */
        get: operations["listDeliveryWebhookAttempts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/contact-lists": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lista as listas de contato da organização (cursor pagination). */
        get: operations["listContactLists"];
        put?: never;
        /** Cria uma lista de contatos. */
        post: operations["createContactList"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/contact-lists/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Detalhe de uma lista de contatos. */
        get: operations["getContactList"];
        /** Atualiza nome, descrição e categoria default de uma lista. */
        put: operations["updateContactList"];
        post?: never;
        /** Remove (soft delete) uma lista de contatos. */
        delete: operations["deleteContactList"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/contact-lists/{id}/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lista os membros de uma lista de contatos (cursor pagination). */
        get: operations["listContactListMembers"];
        put?: never;
        /** Adiciona um ou mais destinatários a uma lista (cria recipients se necessário). */
        post: operations["addContactListMembers"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/contact-lists/{id}/members/{recipientId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove (soft delete) um destinatário de uma lista. */
        delete: operations["removeContactListMember"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/contact-lists/{id}/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Importa contatos de um CSV pra uma lista (assíncrono). Retorna 202 + job. */
        post: operations["importContactList"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/contact-lists/{id}/imports/{jobId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Status e progresso de um job de import. */
        get: operations["getContactListImport"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/contact-lists/{id}/imports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Histórico de jobs de import de uma lista (cursor pagination, mais recentes primeiro). */
        get: operations["listContactListImports"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/contact-lists/{id}/imports/{jobId}/error-report": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Baixa (stream) o CSV de relatório de erros de um job de import. */
        get: operations["getContactListImportErrorReport"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lista campanhas (cursor, filtro por status). */
        get: operations["listCampaigns"];
        put?: never;
        /** Cria uma campanha (Draft). */
        post: operations["createCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Detalhe de uma campanha. */
        get: operations["getCampaign"];
        /** Atualiza uma campanha (apenas Draft). */
        put: operations["updateCampaign"];
        post?: never;
        /** Exclui uma campanha (apenas Draft). */
        delete: operations["deleteCampaign"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/duplicate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Duplica uma campanha como um rascunho novo, apontando para a versão ativa do template. */
        post: operations["duplicateCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Renderiza um preview (sample vars; ?recipient_id= usa metadata real). */
        post: operations["previewCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/pause": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Pausa o envio de uma campanha. */
        post: operations["pauseCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/resume": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Retoma o envio de uma campanha pausada. */
        post: operations["resumeCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Cancela uma campanha. */
        post: operations["cancelCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/archive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Arquiva uma campanha. Ela some da listagem e para de enviar, mesmo agendada. Idempotente. */
        post: operations["archiveCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/unarchive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Desarquiva uma campanha. Não reagenda o que venceu enquanto estava arquivada. Idempotente. */
        post: operations["unarchiveCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Roll-up de stats da campanha. */
        get: operations["getCampaignStats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/preflight": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Estima eligibility, deliveries, quota e capacidade por canal sem reservar quota. */
        get: operations["getCampaignPreflight"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/reputation-tier": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Faixa de reputação da organização: teto mensal de marketing, uso, progresso até a próxima faixa e histórico. */
        get: operations["getReputationTier"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/variables": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Variáveis do template com a ligação resolvida e a cobertura da audiência. */
        get: operations["getCampaignVariables"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/recipients": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lista os destinatários de uma campanha (cursor, filtro por eligibility). */
        get: operations["listCampaignRecipients"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/schedule": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Agenda o envio da campanha pra send_at (snapshot da audiência agora). */
        post: operations["scheduleCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/send": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Envia a campanha agora (Idempotency-Key trava double-send). */
        post: operations["sendCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Envia a campanha pra endereços de teste (ignora audiência/consentimento). */
        post: operations["sendCampaignTest"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/variants": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["listCampaignVariants"];
        put?: never;
        post: operations["createCampaignVariant"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/variants/{variantId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getCampaignVariant"];
        put: operations["updateCampaignVariant"];
        post?: never;
        delete: operations["deleteCampaignVariant"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/make-recurring": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["makeCampaignRecurring"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/pause-recurrence": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["pauseCampaignRecurrence"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/resume-recurrence": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["resumeCampaignRecurrence"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/end-recurrence": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["endCampaignRecurrence"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/occurrences": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["listCampaignOccurrences"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/ab-results": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getCampaignAbResults"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/pick-winner": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["pickCampaignWinner"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/ab-config": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Configura o teste A/B de uma campanha (apenas Draft). */
        put: operations["updateCampaignAbConfig"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/approve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Aprova uma campanha aguardando aprovação da organização e libera o envio. */
        post: operations["approveCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/campaigns/{id}/reject": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Rejeita uma campanha aguardando aprovação, com motivo, e devolve pra rascunho. */
        post: operations["rejectCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/segments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lista os segments da organização. */
        get: operations["listSegments"];
        put?: never;
        /** Cria um segment dinâmico com validação da DSL e análise EXPLAIN. */
        post: operations["createSegment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/segments/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Retorna um segment pelo id. */
        get: operations["getSegment"];
        /** Atualiza um segment (re-valida DSL e re-analisa EXPLAIN). */
        put: operations["updateSegment"];
        post?: never;
        /** Soft-deleta um segment. */
        delete: operations["deleteSegment"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/segments/validate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Valida uma DSL de segment + EXPLAIN sem persistir (feedback do editor). */
        post: operations["validateSegment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/segments/{id}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Retorna até 25 destinatários que o segment selecionaria (timeout 5s). */
        get: operations["previewSegment"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/segments/{id}/count": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Retorna a contagem de destinatários do segment (cache Redis 5 min). */
        get: operations["countSegment"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/contact-attributes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lista o catálogo de atributos de contato da organização. */
        get: operations["listContactAttributes"];
        put?: never;
        /** Declara ou atualiza um atributo no catálogo. */
        post: operations["upsertContactAttribute"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/contact-attributes/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Soft-deleta um atributo do catálogo. */
        delete: operations["deleteContactAttribute"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/contact-attributes/discover": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Dispara auto-descoberta de chaves de metadata na org. */
        post: operations["discoverContactAttributes"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/notification-categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the organization's notification categories, ordered by display order. */
        get: operations["listNotificationCategories"];
        put?: never;
        /** Create a notification (consent) category. */
        post: operations["createNotificationCategory"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/notification-categories/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a notification category by id. */
        get: operations["getNotificationCategory"];
        /** Update a notification category. Slug and kind are immutable. */
        put: operations["updateNotificationCategory"];
        post?: never;
        /** Soft-delete a notification category. System categories cannot be deleted. */
        delete: operations["deleteNotificationCategory"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/recipients": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Lista os destinatários da organização (cursor pagination + filtros + engajamento). */
        get: operations["listRecipients"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/recipients/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a recipient by id. */
        get: operations["getRecipient"];
        put?: never;
        post?: never;
        /** Elimina (anonimiza) um destinatário a pedido do titular (LGPD art. 18). Preserva a lista de supressão e a trilha de consentimento. */
        delete: operations["eraseRecipient"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/recipients/{id}/data": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Exporta todos os dados armazenados de um destinatário (LGPD art. 18). */
        get: operations["getRecipientData"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/recipients/{id}/preferences": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List a recipient's effective category preferences with consent trail. */
        get: operations["listRecipientPreferences"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/recipients/{id}/preferences/{categoryId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Set a recipient's preference for a category (admin override).
         * @description The response `status` is `opted_in`, `opted_out` or `pending`. When the organization requires double opt-in in marketing, an `opted_in` request on the `email` channel of a marketing category is stored as `pending` until the recipient confirms it; a preference already `opted_in` or `pending` is left as it is.
         */
        patch: operations["updateRecipientCategoryPreference"];
        trace?: never;
    };
    "/v1/recipients/{id}/preferences/{categoryId}/confirmation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Resend the double opt-in confirmation e-mail of a pending preference.
         * @description Only for a preference in `pending`: answers `409` (`confirmation_not_pending`) otherwise. A pair gets the automatic e-mail plus at most two resends, at least 24 hours apart; past that the answer is `429` (`confirmation_resend_limit`), with `Retry-After` when waiting for the interval is enough. The e-mail is sent asynchronously and does not count toward the plan's quota.
         */
        post: operations["resendRecipientConsentConfirmation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/recipients/{id}/preferences/global/{channel}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Enable or remove a tenant-scoped global suppression for one channel. */
        put: operations["setRecipientGlobalPreference"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/suppressions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List suppressed email addresses. */
        get: operations["listSuppressions"];
        put?: never;
        /** Add an email address to the suppression list. */
        post: operations["createSuppression"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/suppressions/{email}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove an email address from the suppression list. */
        delete: operations["deleteSuppression"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List notification types for the current organization with cursor pagination. */
        get: operations["listNotificationTypes"];
        put?: never;
        /** Create a notification type for the current organization. */
        post: operations["createNotificationType"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/notifications/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a notification type by slug for the current organization. */
        get: operations["getNotificationType"];
        /** Update a notification type by slug. Slug is immutable; channels are replace-all when sent. */
        put: operations["updateNotificationType"];
        post?: never;
        /** Soft delete a notification type and its channels by slug. */
        delete: operations["deleteNotificationType"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        AbConfigRequest: {
            ab_enabled: boolean;
            ab_mode?: null | string;
            /** Format: int32 */
            ab_test_percentage?: number | null;
            /** Format: int32 */
            ab_test_window_hours?: number | null;
            ab_metric?: null | string;
        };
        AbResultsResponse: {
            /** Format: uuid */
            campaign_id: string;
            ab_mode: string;
            ab_metric?: null | string;
            winner_decided: boolean;
            /** Format: uuid */
            winner_variant_id?: null | string;
            /** Format: date-time */
            winner_decided_at?: null | string;
            variants: components["schemas"]["VariantResultItem"][];
        };
        AbuseContainmentState: {
            sending_paused: boolean;
            requires_campaign_approval: boolean;
            requires_verified_sender_domain: boolean;
            /** Format: int32 */
            max_deliveries_per_hour?: number | null;
        };
        AbuseFindingItem: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            signal: string;
            detail: string;
            /** Format: date-time */
            window_start_at: string;
            /** Format: date-time */
            window_end_at: string;
            status: string;
            /** Format: uuid */
            triaged_by_admin_operator_id?: null | string;
            /** Format: date-time */
            triaged_at?: null | string;
            notes?: null | string;
            /** Format: date-time */
            created_at: string;
            containment: components["schemas"]["AbuseContainmentState"];
        };
        AbuseHistorySummary: {
            /** Format: int32 */
            total: number;
            /** Format: int32 */
            new: number;
            /** Format: int32 */
            in_review: number;
            /** Format: int32 */
            false_positive: number;
            /** Format: int32 */
            contained: number;
            /** Format: int32 */
            volume_spike: number;
            /** Format: int32 */
            bounce_rate: number;
            /** Format: int32 */
            complaint_rate: number;
            /** Format: date-time */
            first_seen_at?: null | string;
            /** Format: date-time */
            last_seen_at?: null | string;
        };
        AddMembersRequest: {
            recipients: components["schemas"]["MemberInput"][];
        };
        AddMembersResponse: {
            /** Format: int32 */
            added: number;
            /** Format: int32 */
            skipped: number;
        };
        AddOrganizationNoteRequest: {
            body?: null | string;
            reason?: null | string;
        };
        AdminBillingReconciliationOrganization: {
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            plan_code: string;
            plan_name: string;
            billing_cycle: string;
            stripe_customer_present: boolean;
            stripe_subscription_present: boolean;
            /** Format: date-time */
            plan_paid_until?: null | string;
            usage: components["schemas"]["AdminBillingUsage"];
            issues: string[];
        };
        AdminBillingReconciliationResponse: {
            /** Format: date */
            day: string;
            data: components["schemas"]["AdminBillingReconciliationOrganization"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        AdminBillingUsage: {
            /** Format: int64 */
            delivery_count: number;
            /** Format: int64 */
            transactional_count: number;
            /** Format: int64 */
            marketing_count: number;
            /** Format: int64 */
            day_delivery_count: number;
            /** Format: int64 */
            day_transactional_count: number;
            /** Format: int64 */
            included_deliveries: number;
            /** Format: int64 */
            included_with_tolerance: number;
            /** Format: int64 */
            overage_quantity: number;
            /** Format: int64 */
            cumulative_overage_quantity: number;
            /** Format: int64 */
            estimated_brl_cents: number;
            overage_status: string;
            /** Format: int64 */
            reported_quantity?: number | null;
            stripe_event_identifier?: null | string;
        };
        AdminCampaignAbuseFinding: {
            signal: string;
            detail: string;
            /** Format: date-time */
            created_at: string;
        };
        AdminCampaignApprovalCategory: {
            /** Format: uuid */
            id?: null | string;
            slug?: null | string;
            name?: null | string;
            kind?: null | string;
        };
        AdminCampaignApprovalOrganization: {
            /** Format: uuid */
            id: string;
            name: string;
            plan_name: string;
            has_payment_method: boolean;
            payment_method_fingerprint?: null | string;
            /** Format: int32 */
            campaign_count: number;
            /** Format: int32 */
            reviewed_campaign_count: number;
            /** Format: date-time */
            first_large_campaign_approved_at?: null | string;
        };
        AdminCampaignApprovalQueueItem: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            name: string;
            status: string;
            /** Format: date-time */
            waiting_since: string;
            /** Format: int64 */
            waiting_seconds: number;
            /** Format: int32 */
            audience_size: number;
            audience_kind: string;
            audience_name?: null | string;
            from_domain?: null | string;
            category: components["schemas"]["AdminCampaignApprovalCategory"];
            template: components["schemas"]["AdminCampaignApprovalTemplate"];
            organization: components["schemas"]["AdminCampaignApprovalOrganization"];
            abuse_findings: components["schemas"]["AdminCampaignAbuseFinding"][];
            requester_label?: null | string;
        };
        AdminCampaignApprovalTemplate: {
            /** Format: uuid */
            id?: null | string;
            name?: null | string;
        };
        AdminCandidateOrganization: {
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
        };
        AdminCategoryConsentEvidence: {
            /** Format: uuid */
            category_id: string;
            slug: string;
            name: string;
            is_required: boolean;
            default_opt_in: boolean;
            is_archived: boolean;
            preference_status: string;
            /** Format: date-time */
            consent_granted_at?: null | string;
            consent_source?: null | string;
            /** Format: date-time */
            opted_out_at?: null | string;
            opted_out_reason?: null | string;
            opted_out_source?: null | string;
            /** Format: date-time */
            last_changed_at?: null | string;
            would_send: boolean;
            block_reason?: null | string;
        };
        AdminDeliveryBlockSummary: {
            reason: string;
            detail?: null | string;
        };
        AdminDeliveryDetailResponse: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            status: string;
            mode: string;
            channel: string;
            provider?: null | string;
            provider_message_id?: null | string;
            recipient_email?: null | string;
            /** Format: uuid */
            recipient_id?: null | string;
            from_address: string;
            from_name?: null | string;
            correlation_id?: null | string;
            /** Format: uuid */
            campaign_id?: null | string;
            /** Format: uuid */
            notification_type_id?: null | string;
            notification_type_key?: null | string;
            /** Format: uuid */
            notification_category_id?: null | string;
            notification_category_slug?: null | string;
            /** Format: uuid */
            template_version_id?: null | string;
            is_raw_mode: boolean;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            started_at?: null | string;
            /** Format: date-time */
            sent_at?: null | string;
            /** Format: date-time */
            failed_at?: null | string;
            failure_reason?: null | string;
            suppression?: null | components["schemas"]["AdminSuppressionEvidence"];
            partition: components["schemas"]["AdminDeliveryPartition"];
            block?: null | components["schemas"]["AdminDeliveryBlockSummary"];
            timeline: components["schemas"]["AdminDeliveryEvent"][];
            webhook_attempts: components["schemas"]["AdminDeliveryWebhookAttempt"][];
            resend_of?: null | components["schemas"]["AdminDeliveryResendLink"];
            resends: components["schemas"]["AdminDeliveryResendLink"][];
        };
        AdminDeliveryEvent: {
            /** Format: uuid */
            id: string;
            type: string;
            channel: string;
            provider?: null | string;
            provider_event_id?: null | string;
            /** Format: date-time */
            occurred_at: string;
            payload: {
                [key: string]: string;
            };
        };
        AdminDeliveryPartition: {
            mode: string;
            /** Format: date-time */
            created_at: string;
            table: string;
        };
        AdminDeliveryResendLink: {
            /** Format: uuid */
            id: string;
            status: string;
            /** Format: date-time */
            created_at: string;
        };
        AdminDeliverySummary: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            status: string;
            mode: string;
            channel: string;
            recipient_email?: null | string;
            from_address: string;
            correlation_id?: null | string;
            block_reason?: null | string;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            sent_at?: null | string;
            /** Format: date-time */
            failed_at?: null | string;
        };
        AdminDeliveryWebhookAttempt: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            customer_webhook_id: string;
            webhook_url: string;
            /** Format: uuid */
            event_id?: null | string;
            event_type: string;
            /** Format: int32 */
            attempt_number: number;
            /** Format: int32 */
            status_code?: number | null;
            /** Format: int32 */
            latency_ms: number;
            error?: null | string;
            succeeded: boolean;
            /** Format: date-time */
            attempted_at: string;
        };
        AdminDlqCauseCounts: {
            /** Format: int32 */
            provider: number;
            /** Format: int32 */
            recipient: number;
            /** Format: int32 */
            internal: number;
            /** Format: int32 */
            unknown: number;
        };
        AdminDlqEmailSendItem: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            status: string;
            mode: string;
            channel: string;
            recipient_email?: null | string;
            from_domain: string;
            cause: string;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            failed_at: string;
            can_replay: boolean;
        };
        AdminFailedImportItem: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            /** Format: uuid */
            contact_list_id: string;
            contact_list_name: string;
            status: string;
            file_name?: null | string;
            /** Format: int32 */
            total_rows: number;
            /** Format: int32 */
            processed_rows: number;
            /** Format: int32 */
            created_count: number;
            /** Format: int32 */
            updated_count: number;
            /** Format: int32 */
            skipped_count: number;
            /** Format: int32 */
            error_count: number;
            error_report_available: boolean;
            failure_reason?: null | string;
            /** Format: date-time */
            started_at?: null | string;
            /** Format: date-time */
            completed_at?: null | string;
            /** Format: date-time */
            created_at: string;
        };
        AdminFeatureInterestCount: {
            feature: string;
            /** Format: int32 */
            organizations: number;
        };
        AdminFeatureInterestResponse: {
            /** Format: uuid */
            id: string;
            feature: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            organization_slug: string;
            requested_by?: null | string;
            /** Format: date-time */
            requested_at: string;
        };
        AdminFeatureInterestSummaryResponse: {
            features: components["schemas"]["AdminFeatureInterestCount"][];
        };
        AdminHomeCounterResponse: {
            key: string;
            /** Format: int32 */
            count?: number | null;
            at_least: boolean;
            unavailable_reason?: null | string;
        };
        AdminHomeResponse: {
            /** Format: date-time */
            generated_at: string;
            thresholds: components["schemas"]["AdminHomeThresholdsResponse"];
            counters: components["schemas"]["AdminHomeCounterResponse"][];
            ses: components["schemas"]["AdminHomeSesResponse"];
        };
        AdminHomeSesResponse: {
            available: boolean;
            unavailable_reason?: null | string;
            sandbox?: null | boolean;
            sending_enabled?: null | boolean;
            /** Format: double */
            daily_quota?: number | null;
            /** Format: double */
            sent_last24h?: number | null;
            /** Format: int32 */
            quota_used_percent?: number | null;
        };
        AdminHomeThresholdsResponse: {
            /** Format: int32 */
            sender_domain_pending_hours: number;
            /** Format: int32 */
            new_leads_cap: number;
        };
        AdminLeadResponse: {
            id: string;
            email: string;
            stack?: null | string;
            monthly_volume?: null | string;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
            /** Format: date-time */
            notified_at?: null | string;
            status: string;
            notes?: null | string;
        };
        AdminOrganizationApiKey: {
            /** Format: uuid */
            id: string;
            name: string;
            key_prefix: string;
            environment: string;
            /** Format: date-time */
            last_used_at?: null | string;
            /** Format: date-time */
            revoked_at?: null | string;
            /** Format: date-time */
            expires_at?: null | string;
            /** Format: date-time */
            created_at: string;
        };
        AdminOrganizationCampaign: {
            /** Format: uuid */
            id: string;
            name: string;
            status: string;
            /** Format: date-time */
            scheduled_at?: null | string;
            /** Format: date-time */
            started_at?: null | string;
            /** Format: date-time */
            completed_at?: null | string;
            /** Format: int32 */
            sent_count: number;
            /** Format: int32 */
            failed_count: number;
            /** Format: date-time */
            created_at: string;
        };
        AdminOrganizationDetailResponse: {
            /** Format: uuid */
            id: string;
            name: string;
            slug: string;
            state: string;
            billing_email?: null | string;
            timezone: string;
            locale: string;
            default_sender_email?: null | string;
            test_domain_label: string;
            has_payment_method: boolean;
            /** Format: date-time */
            trial_ends_at?: null | string;
            /** Format: date-time */
            archived_at?: null | string;
            /** Format: date-time */
            created_at: string;
            plan: components["schemas"]["AdminOrganizationPlan"];
            usage: components["schemas"]["AdminOrganizationUsage"];
            reputation: components["schemas"]["AdminOrganizationReputation"];
            domains: components["schemas"]["AdminOrganizationDomain"][];
            api_keys: components["schemas"]["AdminOrganizationApiKey"][];
            webhooks: components["schemas"]["AdminOrganizationWebhook"][];
            members: components["schemas"]["AdminOrganizationMember"][];
            recent_campaigns: components["schemas"]["AdminOrganizationCampaign"][];
            overrides: components["schemas"]["AdminOrganizationOverrideSummary"][];
            webhook_attempts: components["schemas"]["AdminOrganizationWebhookAttempt"][];
            require_marketing_double_opt_in: boolean;
            reputation_tier: components["schemas"]["AdminOrganizationReputationTier"];
        };
        AdminOrganizationDomain: {
            /** Format: uuid */
            id: string;
            domain: string;
            status: string;
            is_managed: boolean;
            /** Format: date-time */
            verified_at?: null | string;
            /** Format: date-time */
            last_checked_at?: null | string;
            /** Format: int32 */
            failed_check_count: number;
            last_check_error?: null | string;
            spf_status?: null | string;
            dmarc_status?: null | string;
            mx_status?: null | string;
        };
        AdminOrganizationMember: {
            clerk_user_id: string;
            email: string;
            display_name?: null | string;
            role: string;
            status: string;
            /** Format: date-time */
            joined_at: string;
        };
        AdminOrganizationOverage: {
            /** Format: int64 */
            quantity: number;
            /** Format: int32 */
            price_per_thousand_brl_cents: number;
            /** Format: int64 */
            estimated_brl_cents: number;
        };
        AdminOrganizationOverrideSummary: {
            /** Format: uuid */
            id: string;
            active: boolean;
            /** Format: int64 */
            additional_monthly_deliveries?: number | null;
            requires_campaign_approval?: null | boolean;
            sending_suspended?: null | boolean;
            /** Format: date-time */
            expires_at?: null | string;
            reason: string;
            /** Format: date-time */
            created_at: string;
        };
        AdminOrganizationPlan: {
            code: string;
            name: string;
            /** Format: int32 */
            price_brl_cents: number;
            /** Format: int64 */
            included_deliveries: number;
            /** Format: date-time */
            started_at?: null | string;
            billing_cycle: string;
            /** Format: date-time */
            paid_until?: null | string;
        };
        AdminOrganizationReputation: {
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            delivered: number;
            /** Format: int64 */
            bounced: number;
            /** Format: int64 */
            complained: number;
            /** Format: double */
            bounce_rate: number;
            /** Format: double */
            complaint_rate: number;
        };
        AdminOrganizationReputationTier: {
            /** Format: int32 */
            tier: number;
            source?: null | string;
            /** Format: date-time */
            changed_at?: null | string;
            rise_locked: boolean;
            /** Format: int64 */
            marketing_limit?: number | null;
            /** Format: int64 */
            marketing_used: number;
            history: components["schemas"]["ReputationTierChangeResponse"][];
        };
        AdminOrganizationSummary: {
            /** Format: uuid */
            id: string;
            name: string;
            slug: string;
            state: string;
            plan_code: string;
            plan_name: string;
            billing_email?: null | string;
            /** Format: date-time */
            plan_started_at?: null | string;
            /** Format: date-time */
            trial_ends_at?: null | string;
            /** Format: date-time */
            archived_at?: null | string;
            /** Format: date-time */
            created_at: string;
            /** Format: int64 */
            volume_30d: number;
        };
        AdminOrganizationUsage: {
            /** Format: int64 */
            deliveries_this_month: number;
            /** Format: int64 */
            transactional_this_month: number;
            /** Format: int64 */
            marketing_this_month: number;
            /** Format: int64 */
            volume_30d: number;
            /** Format: int64 */
            included_deliveries: number;
            /** Format: int64 */
            additional_monthly_deliveries?: number | null;
            /** Format: int64 */
            effective_included_deliveries: number;
            overage?: null | components["schemas"]["AdminOrganizationOverage"];
        };
        AdminOrganizationWebhook: {
            /** Format: uuid */
            id: string;
            url: string;
            status: string;
            events: string[];
            /** Format: int32 */
            consecutive_failures: number;
            /** Format: date-time */
            last_success_at?: null | string;
            /** Format: date-time */
            last_failure_at?: null | string;
            /** Format: date-time */
            auto_disabled_at?: null | string;
            auto_disabled_reason?: null | string;
        };
        AdminOrganizationWebhookAttempt: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            webhook_id: string;
            /** Format: uuid */
            event_id?: null | string;
            event_type: string;
            /** Format: int32 */
            attempt_number: number;
            /** Format: int32 */
            status_code?: number | null;
            /** Format: int32 */
            latency_ms: number;
            error?: null | string;
            succeeded: boolean;
            /** Format: date-time */
            attempted_at: string;
        };
        AdminQuotaEvidence: {
            plan: string;
            /** Format: int64 */
            used: number;
            /** Format: int64 */
            limit: number;
            is_trial: boolean;
            has_payment_method: boolean;
            /** Format: date-time */
            override_expires_at?: null | string;
            blocks_transactional: boolean;
            blocks_marketing: boolean;
            /**
             * Format: int32
             * @default 3
             */
            reputation_tier: number;
            /**
             * Format: int64
             * @default 0
             */
            marketing_used: number;
            /** Format: int64 */
            tier_marketing_limit?: number | null;
            /** @default false */
            blocks_marketing_by_tier: boolean;
        };
        AdminRedispatchCampaignRequest: {
            reason?: null | string;
        };
        AdminRemoveSuppressionRequest: {
            reason?: null | string;
        };
        AdminReprocessImportRequest: {
            reason?: null | string;
        };
        AdminSearchResult: {
            type: string;
            match: string;
            /** Format: uuid */
            id: string;
            label: string;
            description?: null | string;
            /** Format: uuid */
            organization_id?: null | string;
            organization_name?: null | string;
            href: string;
            key_prefix?: null | string;
        };
        AdminSendDiagnosticsResponse: {
            /** Format: uuid */
            organization_id?: null | string;
            organization_name?: null | string;
            email: string;
            /** Format: uuid */
            recipient_id?: null | string;
            verdict: string;
            blocking_reasons: string[];
            candidate_organizations: components["schemas"]["AdminCandidateOrganization"][];
            suppression?: null | components["schemas"]["AdminSuppressionEvidence"];
            categories: components["schemas"]["AdminCategoryConsentEvidence"][];
            quota?: null | components["schemas"]["AdminQuotaEvidence"];
            evaluated_sender_domain?: null | string;
            has_verified_sender_domain: boolean;
            sender_domains: components["schemas"]["AdminSenderDomainEvidence"][];
            sending_suspended: boolean;
            platform_paused: boolean;
            requires_verified_sender_domain: boolean;
            /** Format: int32 */
            max_deliveries_per_hour?: number | null;
            /** Format: int32 */
            deliveries_in_throttle_window?: number | null;
            organization_archived: boolean;
            /** Format: int32 */
            recent_dead_letter_count: number;
            recent_deliveries: components["schemas"]["AdminDeliverySummary"][];
        };
        AdminSenderDomainDetailResponse: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            domain: string;
            nickname?: null | string;
            status: string;
            managed: boolean;
            /** Format: date-time */
            verified_at?: null | string;
            /** Format: date-time */
            last_checked_at?: null | string;
            /** Format: int32 */
            failed_check_count: number;
            last_check_error?: null | string;
            dkim: components["schemas"]["DkimStatusResponse"];
            spf?: null | components["schemas"]["DnsCheckBlockResponse"];
            dmarc?: null | components["schemas"]["DnsCheckBlockResponse"];
            mx?: null | components["schemas"]["DnsCheckBlockResponse"];
            dns_records: components["schemas"]["DnsRecordResponse"][];
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        AdminSenderDomainEvidence: {
            /** Format: uuid */
            id: string;
            domain: string;
            status: string;
            spf_status?: null | string;
            dmarc_status?: null | string;
            mx_status?: null | string;
            /** Format: int32 */
            failed_check_count: number;
            last_check_error?: null | string;
            /** Format: date-time */
            verified_at?: null | string;
            /** Format: date-time */
            last_checked_at?: null | string;
            managed: boolean;
        };
        AdminSenderDomainItem: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            domain: string;
            status: string;
            managed: boolean;
            /** Format: date-time */
            verified_at?: null | string;
            /** Format: date-time */
            last_checked_at?: null | string;
            /** Format: int32 */
            failed_check_count: number;
            last_check_error?: null | string;
            /** Format: int32 */
            pending_for_hours?: number | null;
            /** Format: date-time */
            created_at: string;
            spf?: null | components["schemas"]["DnsCheckBlockResponse"];
            dmarc?: null | components["schemas"]["DnsCheckBlockResponse"];
            mx?: null | components["schemas"]["DnsCheckBlockResponse"];
        };
        AdminStuckCampaignItem: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            name: string;
            status: string;
            audience_kind: string;
            audience_name?: null | string;
            /** Format: int32 */
            audience_snapshot_count: number;
            /** Format: int32 */
            audience_snapshot_estimate: number;
            /** Format: int32 */
            snapshot_progress_percent: number;
            /** Format: int32 */
            eligible_count: number;
            /** Format: int32 */
            eligible_without_delivery_count: number;
            /** Format: int32 */
            dispatched_count: number;
            /** Format: int32 */
            sent_count: number;
            /** Format: int32 */
            failed_count: number;
            segment_is_valid?: null | boolean;
            segment_validation_error?: null | string;
            /** Format: date-time */
            scheduled_at?: null | string;
            /** Format: date-time */
            started_at?: null | string;
            /** Format: date-time */
            updated_at: string;
            /** Format: date-time */
            created_at: string;
        };
        AdminSuppressionEvidence: {
            /** Format: uuid */
            id: string;
            reason: string;
            source: string;
            is_irrevocable: boolean;
            /** Format: date-time */
            created_at: string;
        };
        AdminSuppressionItem: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            email: string;
            reason: string;
            source: string;
            is_irrevocable: boolean;
            /** Format: date-time */
            created_at: string;
        };
        AdminTrialDomainHistoryItem: {
            domain: string;
            /** Format: uuid */
            origin_organization_id: string;
            origin_organization_name?: null | string;
            /** Format: date-time */
            consumed_at: string;
            /** Format: date-time */
            released_at?: null | string;
            release_reason?: null | string;
        };
        AdminWebhookDeadLetterItem: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            /** Format: uuid */
            customer_webhook_id: string;
            webhook_status: string;
            event_type: string;
            /** Format: uuid */
            event_id?: null | string;
            /** Format: uuid */
            correlation_id: string;
            /** Format: date-time */
            occurred_at: string;
            /** Format: date-time */
            last_attempt_at: string;
            /** Format: int32 */
            total_attempts: number;
            failure_summary?: null | string;
            /** Format: date-time */
            replayed_at?: null | string;
            can_replay: boolean;
        };
        AdminWebhookDeadLetterReplayRequest: {
            dead_letter_ids: string[];
            reason?: null | string;
            /** @default true */
            dry_run: boolean;
        };
        AdminWebhookDeadLetterReplayResponse: {
            /** Format: int32 */
            requested: number;
            /** Format: int32 */
            replayed: number;
            skipped: components["schemas"]["AdminWebhookDeadLetterSkip"][];
            dry_run: boolean;
            replayed_dead_letter_ids: string[];
        };
        AdminWebhookDeadLetterSkip: {
            /** Format: uuid */
            dead_letter_id: string;
            reason: string;
        };
        AdminWebhookHealthItem: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            url: string;
            status: string;
            events: string[];
            /** Format: int32 */
            consecutive_failures: number;
            /** Format: date-time */
            last_success_at?: null | string;
            /** Format: date-time */
            last_failure_at?: null | string;
            /** Format: date-time */
            auto_disabled_at?: null | string;
            auto_disabled_reason?: null | string;
            /** Format: int32 */
            pending_dead_letters: number;
        };
        AllowedTestRecipientResponse: {
            email: string;
            role: string;
            deliverable: boolean;
            verification_status?: null | string;
        };
        ArchiveTemplateRequest: {
            reason?: null | string;
        };
        AuthorizeWhatsAppTestRecipientRequest: {
            phone: string;
        };
        BackfillCustomersRequest: {
            reason?: null | string;
            /** @default false */
            dry_run: boolean;
        };
        BillingBackfillRequest: {
            reason?: null | string;
            /** @default false */
            dry_run: boolean;
        };
        CampaignApprovalResponse: {
            kind: string;
            /** Format: date-time */
            requested_at?: null | string;
            requested_by_label?: null | string;
            requested_by_user_id?: null | string;
            /** Format: date-time */
            reviewed_at?: null | string;
            decided_by_label?: null | string;
            rejection_reason?: null | string;
        };
        CampaignAttributeResponse: {
            attribute_key: string;
            attribute_type: string;
            label?: null | string;
        };
        CampaignAudienceResponse: {
            kind: string;
            /** Format: uuid */
            id: string;
            /** Format: int32 */
            total?: number | null;
        };
        CampaignBudgetPacingResponse: {
            /** Format: date-time */
            estimated_completion_at: string;
        };
        CampaignChannelRequest: {
            channel: string;
            /** Format: uuid */
            template_id: string;
            /** Format: uuid */
            whatsapp_phone_number_id?: null | string;
            /** Format: uuid */
            whatsapp_template_publication_id?: null | string;
            /** Format: uuid */
            shared_media_asset_id?: null | string;
        };
        CampaignChannelResponse: {
            channel: string;
            /** Format: uuid */
            template_id?: null | string;
            /** Format: uuid */
            whatsapp_phone_number_id?: null | string;
            /** Format: uuid */
            whatsapp_template_publication_id?: null | string;
            /** Format: uuid */
            shared_media_asset_id?: null | string;
        };
        CampaignChannelStatsResponse: {
            channel: string;
            /** Format: int32 */
            eligible: number;
            /** Format: int32 */
            sent: number;
            /** Format: int32 */
            delivered: number;
            /** Format: int32 */
            read: number;
            /** Format: int32 */
            failed: number;
            /** Format: int32 */
            skipped: number;
            skip_reasons: {
                [key: string]: number;
            };
        };
        CampaignCoverageResponse: {
            /** Format: int32 */
            covered: number;
            /** Format: int32 */
            total: number;
            reasons: string[];
        };
        CampaignListItem: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
            status: string;
            schedule_kind: string;
            /** Format: date-time */
            scheduled_at?: null | string;
            /** Format: int32 */
            eligible_count: number;
            /** Format: int32 */
            sent_count: number;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            archived_at?: null | string;
        };
        CampaignPreflightBlocker: {
            code: string;
            severity: string;
            channel?: null | string;
            cta?: null | string;
            missing_fields?: null | string[];
            variables?: null | components["schemas"]["CampaignVariableBlockerDetail"][];
        };
        CampaignPreflightResponse: {
            /** Format: uuid */
            campaign_id: string;
            /** Format: int32 */
            recipients: number;
            /** Format: int64 */
            deliveries: number;
            channels: components["schemas"]["ChannelPreflightResponse"][];
            /** Format: int64 */
            quota_used: number;
            /** Format: int64 */
            quota_limit: number;
            /** Format: int64 */
            quota_remaining: number;
            quota_available: boolean;
            quota_reserved: boolean;
            requires_approval: boolean;
            blockers: components["schemas"]["CampaignPreflightBlocker"][];
            /**
             * Format: int32
             * @default 3
             */
            reputation_tier: number;
            /** Format: int64 */
            reputation_tier_limit?: number | null;
            /**
             * Format: int64
             * @default 0
             */
            reputation_tier_used: number;
        };
        CampaignFailureStatsResponse: {
            code: string;
            label: string;
            /** Format: int32 */
            count: number;
            /** Format: int32 */
            counted: number;
            /** Format: int32 */
            refunded: number;
        };
        CampaignRecipientChannelItem: {
            channel: string;
            masked_destination?: null | string;
            eligibility: string;
            eligibility_reason?: null | string;
            result: string;
            /** Format: uuid */
            delivery_id?: null | string;
            /** Format: date-time */
            dispatched_at?: null | string;
            /** Format: date-time */
            delivered_at?: null | string;
            /** Format: date-time */
            read_at?: null | string;
            /** Format: date-time */
            failed_at?: null | string;
            failure?: null | components["schemas"]["DeliveryFailureResponse"];
        };
        CampaignRecipientItem: {
            /** Format: uuid */
            recipient_id: string;
            email_snapshot?: null | string;
            eligibility: string;
            eligibility_reason?: null | string;
            /** Format: date-time */
            dispatched_at?: null | string;
            /** Format: date-time */
            delivered_at?: null | string;
            /** Format: date-time */
            bounced_at?: null | string;
            /** Format: date-time */
            complained_at?: null | string;
            /** Format: int32 */
            open_count: number;
            /** Format: int32 */
            click_count: number;
            /** Format: date-time */
            unsubscribed_at?: null | string;
            channels?: components["schemas"]["CampaignRecipientChannelItem"][];
        };
        CampaignResponse: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
            description?: null | string;
            status: string;
            /** Format: uuid */
            notification_category_id?: null | string;
            audience_kind: string;
            /** Format: uuid */
            audience_id?: null | string;
            from_address?: null | string;
            from_name?: null | string;
            reply_to?: null | string;
            subject_template?: null | string;
            preheader?: null | string;
            /** Format: uuid */
            template_id?: null | string;
            /** Format: uuid */
            template_version_id?: null | string;
            variable_bindings: {
                [key: string]: components["schemas"]["VariableBindingResponse"];
            };
            schedule_kind: string;
            /** Format: date-time */
            scheduled_at?: null | string;
            /** Format: date-time */
            started_at?: null | string;
            /** Format: date-time */
            completed_at?: null | string;
            /** Format: int32 */
            audience_snapshot_count?: number | null;
            /** Format: int32 */
            eligible_count: number;
            /** Format: int32 */
            sent_count: number;
            /** Format: int32 */
            failed_count: number;
            /** Format: int32 */
            skipped_count: number;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
            /** Format: date-time */
            archived_at?: null | string;
            ab_enabled: boolean;
            ab_mode?: null | string;
            /** Format: int32 */
            ab_test_percentage?: number | null;
            /** Format: int32 */
            ab_test_window_hours?: number | null;
            ab_metric?: null | string;
            /** Format: uuid */
            ab_winner_variant_id?: null | string;
            /** Format: date-time */
            ab_winner_decided_at?: null | string;
            is_recurrence_template: boolean;
            recurrence_rule?: null | string;
            recurrence_timezone?: null | string;
            /** Format: date-time */
            recurrence_start_at?: null | string;
            /** Format: date-time */
            recurrence_end_at?: null | string;
            /** Format: int32 */
            max_occurrences?: number | null;
            /** Format: date-time */
            next_occurrence_at?: null | string;
            /** Format: int32 */
            occurrence_count: number;
            /** Format: uuid */
            parent_campaign_id?: null | string;
            channels: components["schemas"]["CampaignChannelResponse"][];
            approval?: null | components["schemas"]["CampaignApprovalResponse"];
            budget_pacing?: null | components["schemas"]["CampaignBudgetPacingResponse"];
        };
        CampaignReviewRequest: {
            approved: boolean;
            notes?: null | string;
            reason?: null | string;
        };
        CampaignStatsResponse: {
            /** Format: uuid */
            campaign_id: string;
            /** Format: int32 */
            total_audience: number;
            /** Format: int32 */
            eligible: number;
            /** Format: int32 */
            sent: number;
            /** Format: int32 */
            delivered: number;
            /** Format: int32 */
            bounced: number;
            /** Format: int32 */
            complained: number;
            /** Format: int32 */
            total_opens: number;
            /** Format: int32 */
            unique_opens: number;
            /** Format: int32 */
            total_clicks: number;
            /** Format: int32 */
            unique_clicks: number;
            /** Format: int32 */
            unsubscribed: number;
            /** Format: date-time */
            computed_at?: null | string;
            channels?: components["schemas"]["CampaignChannelStatsResponse"][];
            /** Format: int32 */
            combined_reach?: number;
            /** Format: int32 */
            deliveries?: number;
            /** Format: int32 */
            unreachable_recipients?: number;
            partial_failure?: boolean;
            /** Format: int32 */
            failed?: number;
            failure_reasons?: {
                [key: string]: number;
            };
            failure_breakdown?: components["schemas"]["CampaignFailureStatsResponse"][];
            /** Format: int32 */
            quota_refunded?: number;
        };
        CampaignVariableBlockerDetail: {
            name: string;
            source?: null | string;
            key?: null | string;
            /** Format: int32 */
            covered?: number | null;
            /** Format: int32 */
            total?: number | null;
            fallback?: null | string;
            reasons: string[];
        };
        CampaignVariableResponse: {
            name: string;
            type: string;
            required: boolean;
            fallback?: null | string;
            supported: boolean;
            binding?: null | components["schemas"]["VariableBindingResponse"];
            persisted: boolean;
            from_campaign_content: boolean;
            coverage?: null | components["schemas"]["CampaignCoverageResponse"];
        };
        CampaignVariablesResponse: {
            /** Format: uuid */
            template_id?: null | string;
            /** Format: uuid */
            template_version_id?: null | string;
            audience?: null | components["schemas"]["CampaignAudienceResponse"];
            system_fields: string[];
            attributes: components["schemas"]["CampaignAttributeResponse"][];
            variables: components["schemas"]["CampaignVariableResponse"][];
        };
        ChangeOrganizationPlanRequest: {
            plan: string;
            billing_cycle?: null | string;
            reason?: null | string;
        };
        ChangeRoleRequest: {
            role: string;
        };
        ChannelPreflightResponse: {
            channel: string;
            /** Format: int32 */
            deliveries: number;
            /** Format: int32 */
            skipped: number;
            skip_reasons: {
                [key: string]: number;
            };
            capacity_available: boolean;
            capacity_reason?: null | string;
            /** Format: double */
            estimated_cost?: number | null;
            cost_confirmed: boolean;
        };
        CompleteWhatsAppSetupRequest: {
            state: string;
            code: string;
            provider_business_account_id?: null | string;
        };
        ContactAttributeListResponse: {
            data: components["schemas"]["ContactAttributeResponse"][];
        };
        ContactAttributeResponse: {
            /** Format: uuid */
            id: string;
            attribute_key: string;
            attribute_type: string;
            label?: null | string;
            is_active: boolean;
            /** Format: date-time */
            last_seen_at?: null | string;
            /** Format: date-time */
            created_at: string;
        };
        ContactListMemberItem: {
            /** Format: uuid */
            recipient_id: string;
            email?: null | string;
            name?: null | string;
            added_source: string;
            /** Format: date-time */
            added_at: string;
        };
        ContactListResponse: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
            description?: null | string;
            /** Format: uuid */
            default_category_id?: null | string;
            /** Format: int32 */
            member_count: number;
            /** Format: date-time */
            created_at: string;
        };
        ControllerSubjectControllerRef: {
            /** Format: uuid */
            id: string;
            name: string;
        };
        ControllerSubjectConversionRecord: {
            /** Format: uuid */
            id: string;
            lead_id: string;
            lead_email: string;
            /** Format: uuid */
            organization_id: string;
            organization_name?: null | string;
            /** Format: date-time */
            converted_at: string;
        };
        ControllerSubjectExportResponse: {
            subject_email: string;
            /** Format: date-time */
            generated_at: string;
            admin_operators: components["schemas"]["ControllerSubjectOperatorRecord"][];
            landing_leads: components["schemas"]["ControllerSubjectLeadSection"];
            lead_conversions: components["schemas"]["ControllerSubjectConversionRecord"][];
            organization_memberships: components["schemas"]["ControllerSubjectMembershipRecord"][];
            organization_invitations: components["schemas"]["ControllerSubjectInvitationRecord"][];
            processor_records: components["schemas"]["ControllerSubjectProcessorSection"];
            preserved: components["schemas"]["PreservedScope"][];
        };
        ControllerSubjectInvitationRecord: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name?: null | string;
            email: string;
            role: string;
            status: string;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            expires_at: string;
            /** Format: date-time */
            accepted_at?: null | string;
            /** Format: date-time */
            revoked_at?: null | string;
        };
        ControllerSubjectLeadRecord: {
            id: string;
            email: string;
            stack?: null | string;
            monthly_volume?: null | string;
            status: string;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        ControllerSubjectLeadSection: {
            available: boolean;
            reason?: null | string;
            data: components["schemas"]["ControllerSubjectLeadRecord"][];
        };
        ControllerSubjectLookupRequest: {
            subject_email?: null | string;
            reason?: null | string;
        };
        ControllerSubjectMembershipRecord: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            organization_name?: null | string;
            email: string;
            display_name?: null | string;
            role: string;
            status: string;
            /** Format: date-time */
            joined_at: string;
        };
        ControllerSubjectOperatorRecord: {
            /** Format: uuid */
            id: string;
            email: string;
            role: string;
            display_name?: null | string;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            revoked_at?: null | string;
            /** Format: date-time */
            last_seen_at?: null | string;
        };
        ControllerSubjectProcessorSection: {
            /** Format: int32 */
            recipient_count: number;
            controllers: components["schemas"]["ControllerSubjectControllerRef"][];
        };
        ControllerSubjectScopeResult: {
            scope: string;
            action: string;
            /** Format: int32 */
            count: number;
            ids: string[];
            blocked_reason?: null | string;
        };
        ConvertLeadRequest: {
            organization_name?: null | string;
            reason?: null | string;
        };
        ConvertLeadResponse: {
            lead_id: string;
            email: string;
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            organization_slug: string;
            /** Format: uuid */
            invitation_id: string;
            /** Format: date-time */
            trial_ends_at?: null | string;
            status: string;
            /** Format: date-time */
            converted_at: string;
            converted_by: string;
            already_converted: boolean;
            lead_status_written?: null | boolean;
        };
        CountSegmentResponse: {
            /** Format: int32 */
            count: number;
            is_approximate: boolean;
        };
        CreateApiKeyRequest: {
            name: string;
            type: string;
            scope?: null | string;
        };
        CreateCampaignRequest: {
            slug: string;
            name: string;
            description?: null | string;
            /** Format: uuid */
            notification_category_id?: null | string;
            audience_kind?: null | string;
            /** Format: uuid */
            audience_id?: null | string;
            from_address?: null | string;
            from_name?: null | string;
            reply_to?: null | string;
            subject_template?: null | string;
            preheader?: null | string;
            /** Format: uuid */
            template_id?: null | string;
            schedule_kind?: null | string;
            /** Format: date-time */
            scheduled_at?: null | string;
            channels?: null | components["schemas"]["CampaignChannelRequest"][];
            variable_bindings?: null | {
                [key: string]: components["schemas"]["VariableBindingRequest"];
            };
        };
        CreateCheckoutSessionRequest: {
            success_url: string;
            cancel_url: string;
            /** @default growth */
            plan: string;
            /** @default monthly */
            billing_cycle: string;
        };
        CreateContactListRequest: {
            slug: string;
            name: string;
            description?: null | string;
            /** Format: uuid */
            default_category_id?: null | string;
        };
        CreateCustomerWebhookRequest: {
            url: string;
            events: string[];
            description?: null | string;
        };
        CreateCustomerWebhookResponse: {
            webhook: components["schemas"]["CustomerWebhookResponse"];
            secret: string;
        };
        CreateDataSubjectRequest: {
            subject_email?: null | string;
            source?: null | string;
            request_type?: null | string;
            /** Format: uuid */
            controller_organization_id: string;
            /** Format: date-time */
            received_at: string;
            notes?: null | string;
            reason?: null | string;
        };
        CreateNotificationCategoryRequest: {
            slug: string;
            name: string;
            description?: null | string;
            kind: string;
            is_required: boolean;
            default_opt_in: boolean;
            /** Format: int32 */
            display_order?: number | null;
            unsubscribe_redirect_url?: null | string;
        };
        CreateNotificationTypeRequest: {
            slug: string;
            name: string;
            description?: null | string;
            is_active?: null | boolean;
            channels?: null | components["schemas"]["NotificationTypeChannelRequest"][];
            /** Format: uuid */
            notification_category_id?: null | string;
        };
        CreateNotificationTypeResponse: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
            description?: null | string;
            is_active: boolean;
            /** Format: uuid */
            notification_category_id: string;
            channels: components["schemas"]["NotificationTypeChannelResponse"][];
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        CreatePortalSessionRequest: {
            return_url: string;
        };
        CreateSegmentRequest: {
            slug: string;
            name: string;
            description?: null | string;
            definition: components["schemas"]["JsonElement"];
            base_source?: null | string;
            /** Format: uuid */
            base_contact_list_id?: null | string;
        };
        CreateSenderDomainRequest: {
            domain: string;
            nickname?: null | string;
        };
        CreateSenderIdentityRequest: {
            /** Format: uuid */
            sender_domain_id: string;
            local_part: string;
            display_name?: null | string;
            reply_to?: null | string;
            set_as_default?: null | boolean;
        };
        CreateSuppressionRequest: {
            email: string;
            reason: string;
        };
        CreateTemplateRequest: {
            slug: string;
            name: string;
            description?: null | string;
            from_address?: null | string;
            subject?: null | string;
            body?: null | string;
            text_body?: null | string;
            document?: null | components["schemas"]["JsonObject"];
            variables?: null | components["schemas"]["VariableDeclarationDto"][];
        };
        CreateVariantRequest: {
            key: string;
            name: string;
            /** Format: int32 */
            weight: number;
            is_control: boolean;
            subject_template?: null | string;
            /** Format: uuid */
            template_version_id?: null | string;
            from_name?: null | string;
            preheader?: null | string;
        };
        CreateWhatsAppNumberProvisioningRequest: {
            /** Format: uuid */
            connection_id: string;
            country_iso: string;
            preferred_area_code?: null | string;
        };
        CreateWhatsAppProviderMigrationRequest: {
            /** Format: uuid */
            source_connection_id: string;
            /** Format: uuid */
            target_connection_id: string;
            /** Format: date-time */
            cutover_at: string;
        };
        CreateWhatsAppTemplateRequest: {
            slug: string;
            name: string;
            description?: null | string;
            category: string;
            language?: null | string;
            components: components["schemas"]["WhatsAppTemplateComponentDto"][];
            variable_examples?: null | {
                [key: string]: string;
            };
        };
        CursorPageOfAbuseFindingItem: {
            data: components["schemas"]["AbuseFindingItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfAdminCampaignApprovalQueueItem: {
            data: components["schemas"]["AdminCampaignApprovalQueueItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfAdminDeliverySummary: {
            data: components["schemas"]["AdminDeliverySummary"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfAdminFailedImportItem: {
            data: components["schemas"]["AdminFailedImportItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfAdminFeatureInterestResponse: {
            data: components["schemas"]["AdminFeatureInterestResponse"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfAdminLeadResponse: {
            data: components["schemas"]["AdminLeadResponse"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfAdminOrganizationSummary: {
            data: components["schemas"]["AdminOrganizationSummary"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfAdminSearchResult: {
            data: components["schemas"]["AdminSearchResult"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfAdminSenderDomainItem: {
            data: components["schemas"]["AdminSenderDomainItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfAdminStuckCampaignItem: {
            data: components["schemas"]["AdminStuckCampaignItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfAdminSuppressionItem: {
            data: components["schemas"]["AdminSuppressionItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfAdminTrialDomainHistoryItem: {
            data: components["schemas"]["AdminTrialDomainHistoryItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfCampaignListItem: {
            data: components["schemas"]["CampaignListItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfCampaignRecipientItem: {
            data: components["schemas"]["CampaignRecipientItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfContactListMemberItem: {
            data: components["schemas"]["ContactListMemberItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfContactListResponse: {
            data: components["schemas"]["ContactListResponse"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfCustomerWebhookResponse: {
            data: components["schemas"]["CustomerWebhookResponse"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfDeliveryListItem: {
            data: components["schemas"]["DeliveryListItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfImportJobResponse: {
            data: components["schemas"]["ImportJobResponse"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfMediaAssetListItem: {
            data: components["schemas"]["MediaAssetListItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfNotificationCategoryResponse: {
            data: components["schemas"]["NotificationCategoryResponse"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfNotificationTypeListItem: {
            data: components["schemas"]["NotificationTypeListItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfOrganizationNoteItem: {
            data: components["schemas"]["OrganizationNoteItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfRecipientListItem: {
            data: components["schemas"]["RecipientListItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfSenderDomainListItem: {
            data: components["schemas"]["SenderDomainListItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfSenderIdentityResponse: {
            data: components["schemas"]["SenderIdentityResponse"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfSuppressionResponse: {
            data: components["schemas"]["SuppressionResponse"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfTemplateListItem: {
            data: components["schemas"]["TemplateListItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfTemplateVersionResponse: {
            data: components["schemas"]["TemplateVersionResponse"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CursorPageOfWebhookAttemptResponse: {
            data: components["schemas"]["WebhookAttemptResponse"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        CustomerWebhookResponse: {
            /** Format: uuid */
            id: string;
            url: string;
            events: string[];
            status: string;
            secret_prefix: string;
            /** Format: int32 */
            consecutive_failures: number;
            /** Format: date-time */
            last_success_at?: null | string;
            /** Format: date-time */
            last_failure_at?: null | string;
            /** Format: date-time */
            auto_disabled_at?: null | string;
            auto_disabled_reason?: null | string;
            description?: null | string;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        DashboardMaintenanceRequest: {
            enabled: boolean;
            message?: null | string;
            /** Format: date-time */
            expected_end_at?: null | string;
            reason?: null | string;
        };
        DeleteOrganizationNoteRequest: {
            reason?: null | string;
        };
        DeleteOrganizationRequest: {
            confirm_name: string;
            code?: null | string;
        };
        DeleteTemplateRequest: {
            reason?: null | string;
        };
        DeletionPreflightBlockerDto: {
            type: string;
            items?: null | components["schemas"]["DeletionPreflightNotificationTypeRefDto"][];
            /** Format: date-time */
            last_delivery_at?: null | string;
            /** Format: int32 */
            count_24h?: number | null;
            /** Format: date-time */
            archived_at?: null | string;
            message?: null | string;
        };
        DeletionPreflightNotificationTypeRefDto: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
        };
        DeletionPreflightResponse: {
            blockers: components["schemas"]["DeletionPreflightBlockerDto"][];
            can_delete: boolean;
            can_delete_with_force: boolean;
        };
        DeliveryDetailResponse: {
            /** Format: uuid */
            id: string;
            mode: string;
            delivery_mode: string;
            status: string;
            recipient: components["schemas"]["DeliveryRecipientResponse"];
            template?: null | components["schemas"]["DeliveryTemplateResponse"];
            notification_type?: null | components["schemas"]["DeliveryNotificationTypeDetailResponse"];
            from: components["schemas"]["DeliveryFromResponse"];
            subject: string;
            rendered_html: string;
            rendered_text?: null | string;
            metadata: {
                [key: string]: string;
            };
            variables?: null | Record<string, unknown>;
            events: components["schemas"]["DeliveryEventResponse"][];
            /** Format: uuid */
            resend_of_delivery_id?: null | string;
            resends: string[];
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            started_at?: null | string;
            /** Format: date-time */
            sent_at?: null | string;
            /** Format: date-time */
            delivered_at?: null | string;
            /** Format: date-time */
            bounced_at?: null | string;
            /** Format: date-time */
            opened_at?: null | string;
            /** Format: date-time */
            clicked_at?: null | string;
            /** Format: date-time */
            failed_at?: null | string;
            /** @default email */
            channel: string;
            provider?: null | string;
            sender?: null | string;
            failure_reason?: null | string;
            failure?: null | components["schemas"]["DeliveryFailureResponse"];
        };
        DeliveryEventResponse: {
            type: string;
            /** Format: date-time */
            occurred_at: string;
            payload: {
                [key: string]: string;
            };
            /** @default email */
            channel: string;
            provider?: null | string;
        };
        DeliveryFromResponse: {
            address: string;
            name?: null | string;
        };
        DeliveryFailureResponse: {
            code: string;
            label: string;
            quota?: null | string;
        };
        DeliveryListItem: {
            /** Format: uuid */
            id: string;
            mode: string;
            delivery_mode: string;
            status: string;
            recipient: components["schemas"]["DeliveryRecipientResponse"];
            template?: null | components["schemas"]["DeliveryTemplateResponse"];
            notification_type?: null | components["schemas"]["DeliveryNotificationTypeListResponse"];
            subject: string;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            sent_at?: null | string;
            /** Format: date-time */
            delivered_at?: null | string;
            /** Format: date-time */
            bounced_at?: null | string;
            /** Format: date-time */
            opened_at?: null | string;
            /** Format: date-time */
            clicked_at?: null | string;
            /** @default email */
            channel: string;
            provider?: null | string;
            sender?: null | string;
            failure?: null | components["schemas"]["DeliveryFailureResponse"];
        };
        DeliveryNotificationTypeDetailResponse: {
            slug: string;
            /** Format: uuid */
            trigger_id?: null | string;
        };
        DeliveryNotificationTypeListResponse: {
            slug: string;
        };
        DeliveryRecipientResponse: {
            email: string;
            name?: null | string;
        };
        DeliveryTemplateResponse: {
            /** Format: uuid */
            id: string;
            slug: string;
            /** Format: int32 */
            version?: number | null;
        };
        DiffChangesResponse: {
            subject: components["schemas"]["TemplateFieldDiff"];
            mjml: components["schemas"]["TemplateTextDiff"];
            text_body: components["schemas"]["TemplateTextDiff"];
            variables: components["schemas"]["TemplateVariablesDiff"];
            from_address: components["schemas"]["TemplateFieldDiff"];
            change_summary?: null | string;
            document?: null | components["schemas"]["TemplateDocumentDiff"];
        };
        DiffTemplateVersionResponse: {
            /** Format: int32 */
            from_version: number;
            /** Format: int32 */
            to_version: number;
            /** Format: date-time */
            from_published_at?: null | string;
            /** Format: date-time */
            to_published_at?: null | string;
            changes: components["schemas"]["DiffChangesResponse"];
        };
        DkimStatusResponse: {
            status: string;
            /** Format: int32 */
            tokens_count: number;
        };
        DlqReplayRequest: {
            delivery_ids: string[];
            reason?: null | string;
            /** @default true */
            dry_run: boolean;
        };
        DnsCheckBlockResponse: {
            status: string;
            record?: null | string;
            /** Format: date-time */
            last_checked_at?: null | string;
        };
        DnsRecordResponse: {
            type: string;
            name: string;
            value: string;
            purpose?: null | string;
        };
        EraseControllerSubjectRequest: {
            subject_email?: null | string;
            reason?: null | string;
            /** @default true */
            dry_run: boolean;
            confirmation?: null | string;
        };
        EraseControllerSubjectResponse: {
            subject_email: string;
            dry_run: boolean;
            applied: boolean;
            blocked: boolean;
            scopes: components["schemas"]["ControllerSubjectScopeResult"][];
            preserved: components["schemas"]["PreservedScope"][];
        };
        EraseRecipientResponse: {
            /** Format: uuid */
            recipient_id: string;
            /** Format: date-time */
            erased_at: string;
            /** Format: int32 */
            delivery_bodies_cleared: number;
            /** Format: int32 */
            campaign_snapshots_anonymized: number;
            /** Format: int32 */
            list_memberships_removed: number;
            engagement_deleted: boolean;
            /** Format: int32 */
            suppressions_preserved: number;
            /** Format: int32 */
            consent_trail_preserved: number;
            /** Format: int32 */
            contact_points_removed: number;
        };
        ExpireOrganizationOverrideRequest: {
            reason?: null | string;
        };
        ExtendOrganizationTrialRequest: {
            /** Format: date-time */
            trial_ends_at: string;
            reason?: null | string;
        };
        ExtractBrandRequest: {
            url: string;
        };
        ExtractBrandResponse: {
            status: string;
            brand_theme: {
                [key: string]: string;
            };
            message: string;
        };
        FounderOfferResponse: {
            /** Format: int32 */
            total_slots: number;
            /** Format: int32 */
            remaining_slots: number;
            /** Format: int32 */
            months: number;
            available?: boolean;
        };
        GenerateTemplateFromPrintForm: {
            image: components["schemas"]["IFormFile"];
            brief: string;
            type: string;
            tone: string;
            language?: null | string;
            variables?: null | string;
            print_options?: null | string;
        };
        GenerateTemplateRequest: {
            brief: string;
            type: string;
            tone: string;
            language?: null | string;
            variables?: null | components["schemas"]["VariableDeclarationDto"][];
            print_reference?: null | components["schemas"]["JsonObject"];
            print_options?: null | components["schemas"]["PrintReferenceOptions"];
        };
        GenerateTemplateResponse: {
            document: components["schemas"]["JsonObject"];
            variables: components["schemas"]["VariableDeclarationDto"][];
            brief: string;
            language: string;
            /** Format: int32 */
            attempts: number;
            print_reference?: null | components["schemas"]["PrintReferenceResult"];
            message?: null | string;
        };
        GetCustomerWebhookResponse: {
            webhook: components["schemas"]["CustomerWebhookResponse"];
            recent_attempts: components["schemas"]["WebhookAttemptResponse"][];
        };
        GetNotificationTypeBySlugResponse: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
            description?: null | string;
            is_active: boolean;
            /** Format: uuid */
            notification_category_id: string;
            channels: components["schemas"]["NotificationTypeChannelResponse"][];
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        GrantAdminOperatorRequest: {
            email?: null | string;
            role?: null | string;
            reason?: null | string;
        };
        GrantSectorApprovalRequest: {
            sector?: null | string;
            evidence?: null | string;
            /** Format: date-time */
            expires_at?: null | string;
            reason?: null | string;
        };
        /** Format: binary */
        IFormFile: string;
        ImportActorRef: {
            type: string;
            id: string;
            label?: null | string;
        };
        ImportExternalMediaRequest: {
            url: string;
            file_name?: null | string;
        };
        ImportJobResponse: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            contact_list_id: string;
            status: string;
            file_name?: null | string;
            /** Format: int32 */
            total_rows: number;
            /** Format: int32 */
            processed_rows: number;
            /** Format: int32 */
            created_count: number;
            /** Format: int32 */
            updated_count: number;
            /** Format: int32 */
            skipped_count: number;
            /** Format: int32 */
            error_count: number;
            has_error_report: boolean;
            default_category?: null | components["schemas"]["NotificationCategoryRef"];
            imported_by?: null | components["schemas"]["ImportActorRef"];
            failure_reason?: null | string;
            record_consent: boolean;
            consent_source?: null | string;
            /** Format: date-time */
            started_at?: null | string;
            /** Format: date-time */
            completed_at?: null | string;
            /** Format: date-time */
            created_at: string;
        };
        ImportQuarantineResponse: {
            /** Format: int32 */
            contacts_in_quarantine: number;
            /** Format: date-time */
            last_batch_releases_at?: null | string;
            exempt: boolean;
            /** Format: int32 */
            max_deliveries_per_hour: number;
            /** Format: int32 */
            window_hours: number;
        };
        ImportTemplateRequest: {
            version: string;
            /** Format: date-time */
            exported_at?: null | string;
            source?: null | components["schemas"]["ImportTemplateSource"];
            template: components["schemas"]["ImportTemplateTemplate"];
            version_data: components["schemas"]["ImportTemplateVersionData"];
        };
        ImportTemplateResponse: {
            template: components["schemas"]["TemplateResponse"];
            warnings: string[];
        };
        ImportTemplateSource: {
            organization_id_hash?: null | string;
            exported_by_api_key_id_hash?: null | string;
        };
        ImportTemplateTemplate: {
            slug: string;
            name: string;
            description?: null | string;
            from_address?: null | string;
        };
        ImportTemplateVersionData: {
            /** Format: int32 */
            version?: number | null;
            subject: string;
            mjml: string;
            text_body?: null | string;
            document?: null | components["schemas"]["JsonObject"];
            variables?: null | components["schemas"]["VariableDeclarationDto"][];
            blocks?: null | components["schemas"]["JsonElement"];
        };
        InviteMemberRequest: {
            email: string;
            role: string;
        };
        JsonElement: unknown;
        /** @description Template document — the source of truth of a visual template. Object with `schema_version` (integer), `subject` (string, required), optional `preheader` and `text_body`, an optional `theme` object, and `blocks`: the tree of content blocks, each with `id`, `type` and `props`. Fields this API version does not know are preserved as sent. See https://docs.pinga.api.br for the block types. */
        JsonObject: Record<string, unknown>;
        ListAdminWebhookDeadLettersResponse: {
            data: components["schemas"]["AdminWebhookDeadLetterItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        ListAdminWebhookHealthResponse: {
            data: components["schemas"]["AdminWebhookHealthItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        ListDlqEmailSendResponse: {
            data: components["schemas"]["AdminDlqEmailSendItem"][];
            next_cursor?: null | string;
            has_more: boolean;
            counts: components["schemas"]["AdminDlqCauseCounts"];
        };
        ListSegmentsResponse: {
            data: components["schemas"]["SegmentResponse"][];
        };
        MakeRecurringRequest: {
            rrule: string;
            timezone: string;
            /** Format: date-time */
            start_at: string;
            /** Format: date-time */
            end_at?: null | string;
            /** Format: int32 */
            max_occurrences?: number | null;
        };
        MediaAssetDetailsResponse: {
            /** Format: uuid */
            id: string;
            url: string;
            content_type: string;
            format: string;
            /** Format: int64 */
            byte_size: number;
            /** Format: int32 */
            width: number;
            /** Format: int32 */
            height: number;
            content_hash: string;
            file_name?: null | string;
            /** Format: date-time */
            created_at: string;
            used_by: components["schemas"]["MediaAssetUsage"][];
        };
        MediaAssetListItem: {
            /** Format: uuid */
            id: string;
            url: string;
            content_type: string;
            format: string;
            /** Format: int64 */
            byte_size: number;
            /** Format: int32 */
            width: number;
            /** Format: int32 */
            height: number;
            content_hash: string;
            file_name?: null | string;
            /** Format: date-time */
            created_at: string;
            /** Format: int32 */
            usage_count: number;
        };
        MediaAssetResponse: {
            /** Format: uuid */
            id: string;
            url: string;
            content_type: string;
            format: string;
            /** Format: int64 */
            byte_size: number;
            /** Format: int32 */
            width: number;
            /** Format: int32 */
            height: number;
            content_hash: string;
            file_name?: null | string;
            created_by_label?: null | string;
            /** Format: date-time */
            created_at: string;
        };
        MediaAssetUsage: {
            /** Format: uuid */
            template_id: string;
            template_slug: string;
            template_name: string;
        };
        MemberInput: {
            email: string;
            name?: null | string;
        };
        NotificationCategoryRef: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
        };
        NotificationCategoryResponse: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
            description?: null | string;
            kind: string;
            is_required: boolean;
            default_opt_in: boolean;
            is_system: boolean;
            /** Format: int32 */
            display_order: number;
            unsubscribe_redirect_url?: null | string;
            /** Format: int64 */
            subscriber_count: number;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        NotificationTypeChannelRequest: {
            channel: string;
            /** Format: uuid */
            template_id: string;
            /** Format: uuid */
            whatsapp_phone_number_id?: null | string;
            /** Format: uuid */
            whatsapp_template_publication_id?: null | string;
        };
        NotificationTypeChannelResponse: {
            channel: string;
            /** Format: uuid */
            template_id: string;
            /** Format: uuid */
            whatsapp_phone_number_id?: null | string;
            /** Format: uuid */
            whatsapp_template_publication_id?: null | string;
        };
        NotificationTypeListItem: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
            description?: null | string;
            is_active: boolean;
            /** Format: uuid */
            notification_category_id: string;
            channels: components["schemas"]["NotificationTypeChannelResponse"][];
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        NotifyLeadsLaunchRequest: {
            reason?: null | string;
            /** @default false */
            dry_run: boolean;
        };
        NotifyLeadsLaunchResponse: {
            dry_run: boolean;
            /** Format: int32 */
            total_leads: number;
            /** Format: int32 */
            queued: number;
            /** Format: int32 */
            already_notified: number;
            /** Format: int32 */
            already_converted: number;
            /** Format: int32 */
            already_member: number;
            /** Format: int32 */
            discarded: number;
            /** Format: int32 */
            invalid_email: number;
            /** Format: int32 */
            lead_status_failures: number;
        };
        OnboardingRequest: {
            name: string;
            slug?: null | string;
            locale?: null | string;
            timezone?: null | string;
            lgpd_consent: boolean;
            usage_mode?: null | string;
            send_mode?: null | string;
            monthly_volume?: null | string;
            intended_plan?: null | string;
            stack?: null | string;
            channels_intent?: null | string[];
            channel_interest?: null | string[];
        };
        OrganizationAbuseHistoryResponse: {
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            summary: components["schemas"]["AbuseHistorySummary"];
            containment: components["schemas"]["AbuseContainmentState"];
            data: components["schemas"]["AbuseFindingItem"][];
            next_cursor?: null | string;
            has_more: boolean;
        };
        OrganizationBriefingRequest: {
            business?: null | string;
            audience?: null | string;
            voice?: null | string;
            never_say?: null | string;
        };
        OrganizationContainmentRequest: {
            sending_paused?: null | boolean;
            requires_campaign_approval?: null | boolean;
            requires_verified_sender_domain?: null | boolean;
            /** Format: int32 */
            max_deliveries_per_hour?: number | null;
            import_quarantine_exempt?: null | boolean;
            /** Format: uuid */
            abuse_finding_id?: null | string;
            reason?: null | string;
        };
        OrganizationContainmentResponse: {
            /** Format: uuid */
            organization_id: string;
            sending_paused: boolean;
            global_paused: boolean;
            requires_campaign_approval: boolean;
            requires_verified_sender_domain: boolean;
            /** Format: int32 */
            max_deliveries_per_hour?: number | null;
            /** Format: int32 */
            deliveries_in_throttle_window?: number | null;
            import_quarantine_exempt: boolean;
        };
        OrganizationDoubleOptInResponse: {
            /** Format: uuid */
            organization_id: string;
            require_marketing_double_opt_in: boolean;
        };
        OrganizationNoteItem: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            body: string;
            /** Format: uuid */
            author_admin_operator_id?: null | string;
            author_label: string;
            /** Format: date-time */
            created_at: string;
        };
        OrganizationOverrideRequest: {
            /** Format: uuid */
            organization_id?: null | string;
            clerk_user_id?: null | string;
            /** Format: int32 */
            max_organizations_per_user?: number | null;
            /** Format: int64 */
            additional_monthly_deliveries?: number | null;
            requires_campaign_approval?: null | boolean;
            sending_suspended?: null | boolean;
            /** Format: date-time */
            expires_at?: null | string;
            reason?: null | string;
        };
        OrganizationReputationTierResponse: {
            /** Format: uuid */
            organization_id: string;
            /** Format: int32 */
            tier: number;
            rise_locked: boolean;
            /** Format: date-time */
            changed_at?: null | string;
        };
        OrganizationTimelineEntry: {
            kind: string;
            /** Format: date-time */
            occurred_at: string;
            code: string;
            detail?: null | string;
            actor_label?: null | string;
            source_id: string;
        };
        OrganizationTimelineResponse: {
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            /** Format: date-time */
            generated_at: string;
            truncated: boolean;
            data: components["schemas"]["OrganizationTimelineEntry"][];
        };
        PickWinnerRequest: {
            /** Format: uuid */
            variant_id: string;
        };
        PickWinnerResponse: {
            /** Format: uuid */
            winner_variant_id: string;
            /** Format: date-time */
            decided_at: string;
        };
        PingRequest: {
            message: string;
        };
        PreservedScope: {
            scope: string;
            reason: string;
        };
        PreviewCampaignRequest: {
            variables?: null | Record<string, unknown>;
        };
        PreviewCampaignResponse: {
            subject: string;
            html: string;
            text?: null | string;
            variables: components["schemas"]["PreviewVariableResponse"][];
        };
        PreviewSegmentResponse: {
            data: components["schemas"]["SegmentRecipientItem"][];
            /** Format: int32 */
            count: number;
        };
        PreviewTemplateRequest: {
            variables?: null | Record<string, unknown>;
        };
        PreviewTemplateResponse: {
            subject: string;
            html: string;
            text?: null | string;
            /** Format: int32 */
            version?: number | null;
        };
        PreviewVariableResponse: {
            name: string;
            value?: null | string;
            origin: string;
            source?: null | string;
            key?: null | string;
        };
        PrintReferenceOptions: {
            /** @default true */
            structure: boolean;
            /** @default true */
            tone: boolean;
            /** @default false */
            palette: boolean;
            /** @default false */
            exact_text: boolean;
        };
        PrintReferenceResult: {
            status: string;
            analysis?: null | components["schemas"]["JsonObject"];
            message?: null | string;
        };
        /**
         * @description Erro no formato Problem Details (RFC 9457). Além dos campos da RFC, a API acrescenta extensões em snake_case; `trace_id` vem em todo erro e identifica a requisição no suporte.
         * @example {
         *       "type": "https://pinga.api.br/errors/validation",
         *       "title": "Validation failed",
         *       "status": 422,
         *       "instance": "/v1/emails",
         *       "errors": {
         *         "to": [
         *           "'to' must be a valid email address."
         *         ]
         *       },
         *       "trace_id": "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"
         *     }
         */
        ProblemDetails: {
            /** @description URI que identifica o tipo do erro, estável entre versões. */
            type?: null | string;
            /** @description Resumo do tipo do erro. */
            title?: null | string;
            /** @description Status HTTP da resposta. */
            status?: null | number;
            /** @description Explicação desta ocorrência. */
            detail?: null | string;
            /** @description Path da requisição que falhou. */
            instance?: null | string;
            /** @description Identificador do trace da requisição. */
            trace_id?: string;
            /** @description Na validação (422), um mapa de campo → mensagens. Na renderização de template, a lista de erros com etapa, linha e coluna. */
            errors?: {
                [key: string]: string[];
            } | {
                stage?: string;
                line?: null | number;
                column?: null | number;
                message?: string;
            }[];
            /** @description Variáveis do template ausentes ou inválidas no envio (`error: template_variables_missing`). */
            variable_errors?: {
                field?: string;
                name?: string;
                code?: string;
                reason?: string;
                message?: string;
            }[];
            /** @description Código legível por máquina, presente em alguns erros (ex.: `template_variables_missing`). */
            error?: string;
        };
        PublishTemplateRequest: {
            change_summary?: null | string;
            variables?: null | components["schemas"]["VariableDeclarationDto"][];
        };
        PublishWhatsAppTemplateRequest: {
            /** Format: uuid */
            whatsapp_business_account_id: string;
            external_name: string;
        };
        ReactivateOrganizationRequest: {
            reason?: null | string;
        };
        RecheckAdminSenderDomainRequest: {
            reason?: null | string;
        };
        RecipientContactPointResponse: {
            /** Format: uuid */
            id: string;
            channel: string;
            masked_value: string;
            is_primary: boolean;
            status: string;
        };
        RecipientDataCampaign: {
            /** Format: uuid */
            campaign_id: string;
            campaign_name: string;
            eligibility: string;
            eligibility_reason?: null | string;
            /** Format: date-time */
            dispatched_at?: null | string;
            /** Format: date-time */
            delivered_at?: null | string;
            /** Format: date-time */
            bounced_at?: null | string;
            /** Format: date-time */
            complained_at?: null | string;
            /** Format: date-time */
            first_opened_at?: null | string;
            /** Format: int32 */
            open_count: number;
            /** Format: date-time */
            first_clicked_at?: null | string;
            /** Format: int32 */
            click_count: number;
            /** Format: date-time */
            unsubscribed_at?: null | string;
        };
        RecipientDataDelivery: {
            /** Format: uuid */
            id: string;
            mode: string;
            status: string;
            subject: string;
            from_address: string;
            from_name?: null | string;
            rendered_html: string;
            rendered_text?: null | string;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            sent_at?: null | string;
            events: components["schemas"]["RecipientDataDeliveryEvent"][];
        };
        RecipientDataDeliveryEvent: {
            type: string;
            /** Format: date-time */
            occurred_at: string;
        };
        RecipientDataEngagement: {
            /** Format: int32 */
            total_sent: number;
            /** Format: int32 */
            total_delivered: number;
            /** Format: int32 */
            total_bounced: number;
            /** Format: int32 */
            total_complained: number;
            /** Format: int32 */
            total_opens: number;
            /** Format: int32 */
            total_clicks: number;
            /** Format: int32 */
            total_unsubscribed: number;
            /** Format: date-time */
            first_sent_at?: null | string;
            /** Format: date-time */
            last_sent_at?: null | string;
            /** Format: date-time */
            last_open_at?: null | string;
            /** Format: date-time */
            last_click_at?: null | string;
            /** Format: date-time */
            last_engagement_at?: null | string;
        };
        RecipientDataExportResponse: {
            recipient: components["schemas"]["RecipientDataProfile"];
            lists: components["schemas"]["RecipientDataListMembership"][];
            preferences: components["schemas"]["RecipientDataPreference"][];
            engagement?: null | components["schemas"]["RecipientDataEngagement"];
            campaigns: components["schemas"]["RecipientDataCampaign"][];
            deliveries: components["schemas"]["RecipientDataDelivery"][];
            /** Format: date-time */
            exported_at: string;
        };
        RecipientDataListMembership: {
            /** Format: uuid */
            list_id: string;
            list_name: string;
            /** Format: date-time */
            added_at: string;
            added_source: string;
        };
        RecipientDataPreference: {
            /** Format: uuid */
            category_id: string;
            category_name: string;
            status: string;
            /** Format: date-time */
            consent_granted_at?: null | string;
            consent_source?: null | string;
            consent_ip?: null | string;
            consent_user_agent?: null | string;
            consent_evidence: {
                [key: string]: string;
            };
            /** Format: date-time */
            opted_out_at?: null | string;
            opted_out_reason?: null | string;
            opted_out_source?: null | string;
            /** Format: date-time */
            last_changed_at: string;
        };
        RecipientDataProfile: {
            /** Format: uuid */
            id: string;
            email?: null | string;
            name?: null | string;
            metadata: {
                [key: string]: string;
            };
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        RecipientEngagementSummary: {
            /** Format: date-time */
            last_sent_at?: null | string;
            /** Format: date-time */
            last_open_at?: null | string;
            /** Format: date-time */
            last_click_at?: null | string;
            /** Format: date-time */
            last_engagement_at?: null | string;
            /** Format: int32 */
            total_opens: number;
            /** Format: int32 */
            total_clicks: number;
        };
        RecipientGlobalSuppressionResponse: {
            channel: string;
            reason: string;
            source: string;
            is_irrevocable_by_admin: boolean;
            /** Format: date-time */
            created_at: string;
        };
        RecipientListItem: {
            /** Format: uuid */
            id: string;
            email?: null | string;
            name?: null | string;
            list_ids: string[];
            engagement?: null | components["schemas"]["RecipientEngagementSummary"];
            /** Format: date-time */
            created_at: string;
        };
        RecipientPreferenceConfirmationResponse: {
            /** Format: int32 */
            sent_count: number;
            /** Format: int32 */
            sends_remaining: number;
            can_resend_now: boolean;
            /** Format: date-time */
            last_sent_at?: null | string;
            /** Format: date-time */
            next_allowed_at?: null | string;
            blocked_reason?: null | string;
        };
        RecipientPreferenceResponse: {
            /** Format: uuid */
            category_id: string;
            channel: string;
            category_slug: string;
            category_name: string;
            category_description?: null | string;
            kind: string;
            is_required: boolean;
            is_explicit: boolean;
            status: string;
            consent_source?: null | string;
            /** Format: date-time */
            consent_granted_at?: null | string;
            /** Format: date-time */
            opted_out_at?: null | string;
            opted_out_source?: null | string;
            /** Format: date-time */
            last_changed_at?: null | string;
            confirmation?: null | components["schemas"]["RecipientPreferenceConfirmationResponse"];
        };
        RecipientPreferencesResponse: {
            data: components["schemas"]["RecipientPreferenceResponse"][];
            next_cursor?: null | string;
            has_more: boolean;
            global_suppressions: components["schemas"]["RecipientGlobalSuppressionResponse"][];
        };
        RecipientResponse: {
            /** Format: uuid */
            id: string;
            email?: null | string;
            external_id?: null | string;
            name?: null | string;
            contact_points: components["schemas"]["RecipientContactPointResponse"][];
            list_ids: string[];
            engagement?: null | components["schemas"]["RecipientEngagementSummary"];
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
            pii_masked: boolean;
        };
        ReconcileWhatsAppBillingRequest: {
            /** Format: uuid */
            connection_id: string;
            /** Format: date */
            period_start: string;
            /** Format: date */
            period_end: string;
            source_reference: string;
            /** Format: int64 */
            client_amount_minor?: number | null;
        };
        RefineDocumentRequest: {
            document: components["schemas"]["JsonObject"];
            instruction: string;
            variables?: null | components["schemas"]["VariableDeclarationDto"][];
            history?: null | components["schemas"]["RefineMessageDto"][];
        };
        RefineDocumentResponse: {
            document: components["schemas"]["JsonObject"];
            message: string;
            changes: string[];
        };
        RefineMessageDto: {
            role: string;
            content: string;
        };
        RegisterFeatureInterestRequest: {
            feature: string;
        };
        RejectCampaignRequest: {
            reason: string;
        };
        ReplayFailedResponse: {
            /** Format: int32 */
            replayed: number;
            /** Format: int32 */
            limit: number;
        };
        ReputationCounts: {
            /** Format: int32 */
            sent: number;
            /** Format: int32 */
            delivered: number;
            /** Format: int32 */
            bounces: number;
            /** Format: int32 */
            complaints: number;
            /** Format: int32 */
            rejects: number;
            /** Format: int32 */
            suppressions: number;
            /** Format: double */
            bounce_rate: number;
            /** Format: double */
            complaint_rate: number;
        };
        ReputationOrganization: {
            /** Format: uuid */
            organization_id: string;
            organization_name: string;
            counts: components["schemas"]["ReputationCounts"];
            bounce_alert: boolean;
            complaint_alert: boolean;
        };
        ReputationResponse: {
            /** Format: date-time */
            since: string;
            /** Format: date-time */
            until: string;
            aggregate: components["schemas"]["ReputationCounts"];
            organizations: components["schemas"]["ReputationOrganization"][];
            /** Format: double */
            bounce_alert_threshold_percent: number;
            /** Format: double */
            complaint_alert_threshold_percent: number;
            data_is_pii_minimized: boolean;
        };
        ReputationTierChangeResponse: {
            /** Format: uuid */
            id: string;
            /** Format: int32 */
            from_tier: number;
            /** Format: int32 */
            to_tier: number;
            source: string;
            reason: string;
            /** Format: date-time */
            created_at: string;
        };
        ReputationTierProgressResponse: {
            /** Format: int32 */
            next_tier: number;
            /** Format: int64 */
            next_tier_limit?: number | null;
            /** Format: int64 */
            accumulated_deliveries: number;
            /** Format: int64 */
            required_deliveries: number;
            /** Format: date-time */
            next_rise_not_before?: null | string;
            /** Format: int32 */
            window_campaigns: number;
            /** Format: double */
            bounce_rate_percent: number;
            /** Format: double */
            complaint_rate_percent: number;
            /** Format: double */
            bounce_rate_limit_percent: number;
            /** Format: double */
            complaint_rate_limit_percent: number;
            hold_reason?: null | string;
            /** Format: uuid */
            blocking_campaign_id?: null | string;
        };
        ReputationTierResponse: {
            /** Format: int32 */
            tier: number;
            /** Format: int64 */
            marketing_limit?: number | null;
            /** Format: int64 */
            marketing_used: number;
            /** Format: int64 */
            plan_limit: number;
            source?: null | string;
            /** Format: date-time */
            changed_at?: null | string;
            rise_locked: boolean;
            progress?: null | components["schemas"]["ReputationTierProgressResponse"];
            history: components["schemas"]["ReputationTierChangeResponse"][];
        };
        RequestRecipientVerificationRequest: {
            email: string;
        };
        RequestRecipientVerificationResponse: {
            email: string;
            verification_status: string;
        };
        ResendConsentConfirmationResponse: {
            /** Format: int32 */
            confirmation_sent_count: number;
            /** Format: date-time */
            next_allowed_at?: null | string;
        };
        ResendDeliveryRecipientOverride: {
            email: string;
            name?: null | string;
        };
        ResendDeliveryRequest: {
            override_recipient?: null | components["schemas"]["ResendDeliveryRecipientOverride"];
            reason?: null | string;
        };
        ResendDeliveryResponse: {
            /** Format: uuid */
            delivery_id: string;
            /** Format: uuid */
            original_delivery_id: string;
            status: string;
            blocked_reason?: null | string;
        };
        RestoreTemplateVersionRequest: {
            change_summary?: null | string;
        };
        RestoreTemplateVersionResponse: {
            version: components["schemas"]["TemplateVersionResponse"];
            /** Format: int32 */
            restored_from_version: number;
            warnings: components["schemas"]["RestoreWarning"][];
        };
        RestoreWarning: {
            code: string;
            message: string;
            details?: null | Record<string, unknown>;
        };
        RevokeAdminOperatorRequest: {
            reason?: null | string;
        };
        RevokeSectorApprovalRequest: {
            reason?: null | string;
        };
        ScheduleCampaignRequest: {
            /** Format: date-time */
            send_at: string;
        };
        SectorApprovalItem: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            organization_id: string;
            sector: string;
            state: string;
            evidence: string;
            /** Format: date-time */
            approved_at: string;
            /** Format: uuid */
            approved_by_admin_operator_id?: null | string;
            approved_by_label: string;
            /** Format: date-time */
            expires_at?: null | string;
            /** Format: date-time */
            revoked_at?: null | string;
            revoked_by_label?: null | string;
            revocation_reason?: null | string;
        };
        SectorApprovalsResponse: {
            data: components["schemas"]["SectorApprovalItem"][];
            sectors: string[];
        };
        SegmentRecipientItem: {
            /** Format: uuid */
            id: string;
            email?: null | string;
            name?: null | string;
        };
        SegmentResponse: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
            description?: null | string;
            base_source: string;
            /** Format: uuid */
            base_contact_list_id?: null | string;
            definition: unknown;
            is_valid?: null | boolean;
            /** Format: int32 */
            estimated_count?: number | null;
            /** Format: date-time */
            last_computed_at?: null | string;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        SendEmailAddressDto: {
            address: string;
            name?: null | string;
        };
        SendEmailRecipientDto: {
            email: string;
            name?: null | string;
        };
        SendEmailRequest: {
            template?: null | components["schemas"]["SendEmailTemplateRef"];
            recipient?: null | components["schemas"]["SendEmailRecipientDto"];
            variables?: null | Record<string, unknown>;
            subject?: null | string;
            from?: null | components["schemas"]["SendEmailAddressDto"];
            to?: null | components["schemas"]["SendEmailAddressDto"];
            html?: null | string;
            text?: null | string;
            headers?: null | {
                [key: string]: string;
            };
            category?: null | string;
        };
        SendEmailResponse: {
            /** Format: uuid */
            delivery_id: string;
            status: string;
            blocked_reason?: null | string;
        };
        SendEmailTemplateRef: {
            /** Format: uuid */
            id?: null | string;
            slug?: null | string;
        };
        SenderDomainDetailResponse: {
            /** Format: uuid */
            id: string;
            domain: string;
            nickname?: null | string;
            status: string;
            managed: boolean;
            /** Format: date-time */
            verified_at?: null | string;
            /** Format: date-time */
            last_checked_at?: null | string;
            /** Format: int32 */
            failed_check_count: number;
            last_check_error?: null | string;
            /** Format: int32 */
            deliveries_last_24h: number;
            dkim: components["schemas"]["DkimStatusResponse"];
            spf?: null | components["schemas"]["DnsCheckBlockResponse"];
            dmarc?: null | components["schemas"]["DnsCheckBlockResponse"];
            mx?: null | components["schemas"]["DnsCheckBlockResponse"];
            dns_records: components["schemas"]["DnsRecordResponse"][];
            identities: components["schemas"]["SenderIdentityQuotaResponse"];
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        SenderDomainListItem: {
            /** Format: uuid */
            id: string;
            domain: string;
            nickname?: null | string;
            status: string;
            managed: boolean;
            /** Format: date-time */
            verified_at?: null | string;
            /** Format: date-time */
            last_checked_at?: null | string;
            /** Format: date-time */
            created_at: string;
            /** Format: int32 */
            deliveries_last_24h: number;
            spf?: null | components["schemas"]["DnsCheckBlockResponse"];
            dmarc?: null | components["schemas"]["DnsCheckBlockResponse"];
            mx?: null | components["schemas"]["DnsCheckBlockResponse"];
        };
        SenderDomainTransferRequest: {
            /** Format: uuid */
            target_organization_id: string;
            reason?: null | string;
        };
        SenderIdentityQuotaResponse: {
            /** Format: int32 */
            used: number;
            /** Format: int32 */
            limit: number;
        };
        SenderIdentityResponse: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            sender_domain_id: string;
            domain: string;
            local_part: string;
            address: string;
            display_name?: null | string;
            reply_to?: null | string;
            is_default: boolean;
            source: string;
            domain_status: string;
            domain_managed: boolean;
            /** Format: date-time */
            created_at: string;
        };
        SendPauseResponse: {
            paused: boolean;
            reason?: null | string;
            /** Format: date-time */
            paused_at?: null | string;
            /** Format: uuid */
            paused_by_admin_operator_id?: null | string;
            /** Format: date-time */
            resumed_at?: null | string;
            /** Format: uuid */
            resumed_by_admin_operator_id?: null | string;
            /** Format: date-time */
            updated_at: string;
            can_edit: boolean;
        };
        SendWhatsAppMessageRequest: {
            /** Format: uuid */
            phone_number_id?: null | string;
            recipient: components["schemas"]["SendWhatsAppRecipient"];
            template: components["schemas"]["SendWhatsAppTemplate"];
            variables?: null | Record<string, unknown>;
            metadata?: null | {
                [key: string]: string;
            };
        };
        SendWhatsAppRealTestRequest: {
            /** Format: uuid */
            publication_id: string;
            phone: string;
            parameters: {
                [key: string]: string;
            };
        };
        SendWhatsAppRecipient: {
            external_id?: null | string;
            phone: string;
            name?: null | string;
        };
        SendWhatsAppSandboxMessageRequest: {
            /** Format: uuid */
            publication_id: string;
            phone: string;
            outcome: string;
            parameters?: null | {
                [key: string]: string;
            };
        };
        SendWhatsAppTemplate: {
            /** Format: uuid */
            id: string;
        };
        SesApprovalRequest: {
            approved: boolean;
            sender_domains: string[];
            use_cases: string[];
            expected_monthly_volume: string;
            responsible: string;
            decision_notes?: null | string;
            reason?: null | string;
        };
        SesApprovalResponse: {
            /** Format: uuid */
            organization_id: string;
            status: string;
            sender_domains: string[];
            use_cases: string[];
            expected_monthly_volume: string;
            responsible: string;
            /** Format: date-time */
            decided_at?: null | string;
            decision_notes?: null | string;
        };
        SetActiveOrganizationRequest: {
            /** Format: uuid */
            organization_id: string;
        };
        SetDeveloperModeRequest: {
            developer_mode: boolean;
        };
        SetOrganizationDoubleOptInRequest: {
            enabled?: null | boolean;
            reason?: null | string;
        };
        SetOrganizationReputationTierRequest: {
            /** Format: int32 */
            tier?: number | null;
            reason?: null | string;
        };
        SetReputationTierRiseLockRequest: {
            locked?: null | boolean;
            reason?: null | string;
        };
        SetSendPauseRequest: {
            paused: boolean;
            reason?: null | string;
        };
        StartWhatsAppSetupRequest: {
            provider: string;
            /** @default customer_owned */
            ownership_mode: string;
            /** @default customer_managed */
            billing_mode: string;
            /** @default existing_cloud_api */
            connection_mode: string;
        };
        SuppressionResponse: {
            /** Format: uuid */
            id: string;
            email: string;
            reason: string;
            source: string;
            /** Format: date-time */
            created_at: string;
        };
        TemplateBlockChange: {
            kind: string;
            category: string;
            block_type: string;
            from_block_id?: null | string;
            to_block_id?: null | string;
            /** Format: int32 */
            from_position?: number | null;
            /** Format: int32 */
            to_position?: number | null;
            label?: null | string;
            matched_heuristically: boolean;
            properties: components["schemas"]["TemplatePropertyChange"][];
            text?: null | components["schemas"]["TemplateWordDiff"];
        };
        TemplateDocumentDiff: {
            changed: boolean;
            truncated: boolean;
            blocks: components["schemas"]["TemplateBlockChange"][];
        };
        TemplateExportEnvelope: {
            version: string;
            /** Format: date-time */
            exported_at: string;
            source: components["schemas"]["TemplateExportSource"];
            template: components["schemas"]["TemplateExportTemplate"];
            version_data: components["schemas"]["TemplateExportVersionData"];
        };
        TemplateExportSource: {
            organization_id_hash?: null | string;
            exported_by_api_key_id_hash?: null | string;
        };
        TemplateExportTemplate: {
            slug: string;
            name: string;
            description?: null | string;
            from_address?: null | string;
        };
        TemplateExportVersionData: {
            /** Format: int32 */
            version?: number | null;
            subject: string;
            mjml: string;
            text_body?: null | string;
            document?: null | components["schemas"]["JsonObject"];
            variables: components["schemas"]["VariableDeclarationDto"][];
            blocks: unknown;
        };
        TemplateFieldDiff: {
            from?: null | string;
            to?: null | string;
            changed: boolean;
        };
        TemplateListItem: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
            description?: null | string;
            from_address?: null | string;
            /** Format: int32 */
            active_version_number?: number | null;
            has_draft: boolean;
            /** Format: date-time */
            archived_at?: null | string;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
            channel?: string;
        };
        TemplatePropertyChange: {
            name: string;
            category: string;
            from?: null | string;
            to?: null | string;
        };
        TemplateResponse: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
            description?: null | string;
            from_address?: null | string;
            kind: string;
            /** Format: date-time */
            archived_at?: null | string;
            active_version?: null | components["schemas"]["TemplateVersionResponse"];
            has_draft: boolean;
            draft?: null | components["schemas"]["TemplateVersionResponse"];
            versions?: null | components["schemas"]["TemplateVersionResponse"][];
            warnings?: null | components["schemas"]["TemplateWarning"][];
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
            channel?: string;
        };
        TemplateTextDiff: {
            changed: boolean;
            diff?: null | string;
            truncated: boolean;
        };
        TemplateTextSegment: {
            kind: string;
            text: string;
        };
        TemplateVariablesDiff: {
            changed: boolean;
            added: string[];
            removed: string[];
            modified: string[];
        };
        TemplateVersionResponse: {
            /** Format: uuid */
            id: string;
            /** Format: int32 */
            version?: number | null;
            status: string;
            kind: string;
            subject: string;
            preheader?: null | string;
            body: string;
            html_body: string;
            text_body?: null | string;
            document?: null | components["schemas"]["JsonObject"];
            variables: components["schemas"]["VariableDeclarationDto"][];
            /** Format: uuid */
            created_by_api_key_id?: null | string;
            is_active: boolean;
            change_summary?: null | string;
            /** Format: date-time */
            published_at?: null | string;
            /** Format: uuid */
            published_by_api_key_id?: null | string;
            /** Format: int32 */
            restored_from_version?: number | null;
            /** Format: date-time */
            created_at: string;
        };
        TemplateWarning: {
            field: string;
            code: string;
            message: string;
        };
        TemplateWordDiff: {
            segments: components["schemas"]["TemplateTextSegment"][];
        };
        TestCampaignRequest: {
            test_emails: string[];
        };
        TestEnvironmentBackfillRequest: {
            reason?: null | string;
        };
        TestEnvironmentResponse: {
            domain: string;
            /** Format: uuid */
            sender_domain_id: string;
            suggested_from: string;
            provider_sandbox: boolean;
            allowed_recipients: components["schemas"]["AllowedTestRecipientResponse"][];
        };
        TestWebhookResponse: {
            message: string;
        };
        TrackingDomainRequest: {
            domain?: null | string;
        };
        TrackingDomainResponse: {
            domain: string;
            cname: string;
            status: string;
        };
        TransferOwnershipRequest: {
            to_clerk_user_id: string;
            /** @default false */
            leave_after_transfer: boolean;
        };
        TriageAbuseFindingRequest: {
            status?: null | string;
            notes?: null | string;
            reason?: null | string;
        };
        TrialDomainReleaseRequest: {
            reason: string;
        };
        TriggerDeliveryResult: {
            channel: string;
            /** Format: uuid */
            delivery_id?: null | string;
            status: string;
            reason?: null | string;
        };
        TriggerNotificationRequest: {
            recipient: components["schemas"]["TriggerRecipientDto"];
            variables?: null | Record<string, unknown>;
            metadata?: null | {
                [key: string]: string;
            };
        };
        TriggerNotificationResponse: {
            /** Format: uuid */
            trigger_id: string;
            deliveries: components["schemas"]["TriggerDeliveryResult"][];
        };
        TriggerRecipientDto: {
            email?: null | string;
            name?: null | string;
            phone?: null | string;
        };
        UpdateCampaignRequest: {
            name: string;
            description?: null | string;
            /** Format: uuid */
            notification_category_id?: null | string;
            audience_kind?: null | string;
            /** Format: uuid */
            audience_id?: null | string;
            from_address?: null | string;
            from_name?: null | string;
            reply_to?: null | string;
            subject_template?: null | string;
            preheader?: null | string;
            /** Format: uuid */
            template_id?: null | string;
            schedule_kind?: null | string;
            /** Format: date-time */
            scheduled_at?: null | string;
            channels?: null | components["schemas"]["CampaignChannelRequest"][];
            variable_bindings?: null | {
                [key: string]: components["schemas"]["VariableBindingRequest"];
            };
        };
        UpdateContactListRequest: {
            name: string;
            description?: null | string;
            /** Format: uuid */
            default_category_id?: null | string;
        };
        UpdateCustomerWebhookRequest: {
            url?: null | string;
            events?: null | string[];
            is_active?: null | boolean;
            description?: null | string;
        };
        UpdateDataSubjectRequest: {
            notes?: null | string;
            reason?: null | string;
        };
        UpdateNotificationCategoryRequest: {
            name?: null | string;
            description?: null | string;
            default_opt_in?: null | boolean;
            /** Format: int32 */
            display_order?: number | null;
            unsubscribe_redirect_url?: null | string;
        };
        UpdateNotificationTypeRequest: {
            name?: null | string;
            description?: null | string;
            is_active?: null | boolean;
            /** Format: uuid */
            notification_category_id?: null | string;
            channels?: null | components["schemas"]["NotificationTypeChannelRequest"][];
        };
        UpdateNotificationTypeResponse: {
            /** Format: uuid */
            id: string;
            slug: string;
            name: string;
            description?: null | string;
            is_active: boolean;
            /** Format: uuid */
            notification_category_id: string;
            channels: components["schemas"]["NotificationTypeChannelResponse"][];
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        UpdateOrganizationRequest: {
            name?: null | string;
            slug?: null | string;
            billing_email?: null | string;
            timezone?: null | string;
            locale?: null | string;
            default_sender_email?: null | string;
            default_api_version?: null | string;
            unsubscribe_return_url?: null | string;
            unsubscribe_page_mode?: null | string;
            intended_plan?: null | string;
            usage_mode?: null | string;
            send_mode?: null | string;
            brand_theme?: null | {
                [key: string]: string;
            };
            brand_profile?: null | {
                [key: string]: string;
            };
            briefing?: null | components["schemas"]["OrganizationBriefingRequest"];
            monthly_volume?: null | string;
            stack?: null | string;
            channels_intent?: null | string[];
            channel_interest?: null | string[];
            require_marketing_double_opt_in?: null | boolean;
        };
        UpdateProfileRequest: {
            first_name?: null | string;
            last_name?: null | string;
        };
        UpdateRecipientGlobalSuppressionRequest: {
            suppressed: boolean;
        };
        UpdateRecipientGlobalSuppressionResponse: {
            channel: string;
            suppressed: boolean;
        };
        UpdateRecipientPreferenceRequest: {
            status: string;
            channel?: null | string;
        };
        UpdateSegmentRequest: {
            name?: null | string;
            description?: null | string;
            definition?: null | components["schemas"]["JsonElement"];
            base_source?: null | string;
            /** Format: uuid */
            base_contact_list_id?: null | string;
        };
        UpdateSenderDomainRequest: {
            nickname?: null | string;
        };
        UpdateSenderIdentityRequest: {
            display_name?: null | string;
            reply_to?: null | string;
        };
        UpdateTemplateRequest: {
            name?: null | string;
            description?: null | string;
            from_address?: null | string;
            subject?: null | string;
            body?: null | string;
            text_body?: null | string;
            document?: null | components["schemas"]["JsonObject"];
            variables?: null | components["schemas"]["VariableDeclarationDto"][];
            set_active?: null | boolean;
            /** Format: date-time */
            expected_updated_at?: null | string;
        };
        UpdateVariantRequest: {
            name?: null | string;
            /** Format: int32 */
            weight?: number | null;
            subject_template?: null | string;
            /** Format: uuid */
            template_version_id?: null | string;
            from_name?: null | string;
            preheader?: null | string;
        };
        UpdateWhatsAppBusinessProfileRequest: {
            about?: null | string;
            description?: null | string;
            address?: null | string;
            email?: null | string;
            website?: null | string;
            website_secondary?: null | string;
            vertical?: null | string;
            profile_picture_media_id?: null | string;
        };
        UpdateWhatsAppNumberAddOnRequest: {
            /** Format: int32 */
            quantity: number;
        };
        UpdateWhatsAppTemplateRequest: {
            name?: null | string;
            category: string;
            language?: null | string;
            components: components["schemas"]["WhatsAppTemplateComponentDto"][];
            variable_examples?: null | {
                [key: string]: string;
            };
        };
        UpsertContactAttributeRequest: {
            attribute_key: string;
            attribute_type: string;
            label?: null | string;
            is_active?: null | boolean;
        };
        ValidateEmailRequest: {
            email: string;
        };
        ValidateEmailResponse: {
            email: string;
            result: string;
            reason?: null | string;
            suggestion?: null | string;
        };
        ValidateExternalMediaUrlRequest: {
            url: string;
        };
        ValidateSegmentRequest: {
            definition: components["schemas"]["JsonElement"];
            base_source?: null | string;
            /** Format: uuid */
            base_contact_list_id?: null | string;
        };
        ValidateSegmentResponse: {
            is_valid: boolean;
            warning?: null | string;
            /** Format: int32 */
            estimated_rows?: number | null;
            preview_timed_out: boolean;
            sample: components["schemas"]["SegmentRecipientItem"][];
        };
        VariableBindingRequest: {
            source?: null | string;
            key?: null | string;
            origin?: null | string;
        };
        VariableBindingResponse: {
            source: string;
            key: string;
            origin: string;
        };
        VariableDeclarationDto: {
            name: string;
            type: string;
            required: boolean;
            ui_subtype?: null | string;
            example?: unknown;
            item_schema?: null | components["schemas"]["VariableDeclarationDto"][];
            fallback?: null | string;
        };
        VariantResponse: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            campaign_id: string;
            key: string;
            name: string;
            /** Format: int32 */
            weight: number;
            is_control: boolean;
            is_winner: boolean;
            subject_template?: null | string;
            /** Format: uuid */
            template_version_id?: null | string;
            from_name?: null | string;
            preheader?: null | string;
            /** Format: int32 */
            sent: number;
            /** Format: int32 */
            delivered: number;
            /** Format: int32 */
            unique_opens: number;
            /** Format: int32 */
            unique_clicks: number;
            /** Format: double */
            open_rate: number;
            /** Format: double */
            click_rate: number;
            /** Format: date-time */
            created_at: string;
            /** Format: date-time */
            updated_at: string;
        };
        VariantResultItem: {
            /** Format: uuid */
            id: string;
            key: string;
            name: string;
            /** Format: int32 */
            weight: number;
            is_control: boolean;
            is_winner: boolean;
            /** Format: int32 */
            sent: number;
            /** Format: int32 */
            delivered: number;
            /** Format: int32 */
            unique_opens: number;
            /** Format: int32 */
            unique_clicks: number;
            /** Format: double */
            open_rate: number;
            /** Format: double */
            click_rate: number;
        };
        WebhookAttemptResponse: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            customer_webhook_id: string;
            /** Format: uuid */
            event_id?: null | string;
            event_type: string;
            /** Format: int32 */
            attempt_number: number;
            /** Format: int32 */
            status_code?: number | null;
            response_body?: null | string;
            response_headers: {
                [key: string]: string;
            };
            /** Format: int32 */
            latency_ms: number;
            error?: null | string;
            succeeded: boolean;
            /** Format: date-time */
            attempted_at: string;
        };
        WeeklyQueueMovement: {
            queue: string;
            /** Format: int32 */
            entered: number;
            /** Format: int32 */
            left?: number | null;
            /** Format: int32 */
            open_now: number;
        };
        WeeklyReportItem: {
            /** Format: uuid */
            id: string;
            /** Format: date-time */
            week_start_at: string;
            /** Format: date-time */
            week_end_at: string;
            /** Format: date-time */
            generated_at: string;
            /** Format: date-time */
            sent_at?: null | string;
            sent_via?: null | string;
            send_error?: null | string;
            queues: components["schemas"]["WeeklyQueueMovement"][];
        };
        WeeklyReportListResponse: {
            data: components["schemas"]["WeeklyReportItem"][];
        };
        WhatsAppRealTestCapabilityResponse: {
            available: boolean;
            business_account_ids: string[];
            unavailable_reason?: null | string;
        };
        WhatsAppTemplateComponentDto: {
            type: string;
            text?: null | string;
            attributes?: null | {
                [key: string]: string;
            };
        };
        WhatsAppTestCapabilitiesResponse: {
            simulated: components["schemas"]["WhatsAppTestEnvironmentCapabilityResponse"];
            real: components["schemas"]["WhatsAppRealTestCapabilityResponse"];
        };
        WhatsAppTestEnvironmentCapabilityResponse: {
            available: boolean;
        };
        WritingAssistRequest: {
            action: string;
            text: string;
            tone?: null | string;
            language?: null | string;
            context?: null | string;
            variables?: null | components["schemas"]["VariableDeclarationDto"][];
        };
        WritingAssistResponse: {
            action: string;
            suggestions: string[];
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    sendEmail: {
        parameters: {
            query?: {
                test?: boolean;
            };
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SendEmailRequest"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SendEmailResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Payment Required */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    validateEmail: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ValidateEmailRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ValidateEmailResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    triggerNotification: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TriggerNotificationRequest"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TriggerNotificationResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Payment Required */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listWebhooks: {
        parameters: {
            query?: {
                status?: string;
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfCustomerWebhookResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createWebhook: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateCustomerWebhookRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCustomerWebhookResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getWebhook: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetCustomerWebhookResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateWebhook: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateCustomerWebhookRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CustomerWebhookResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteWebhook: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    rotateWebhookSecret: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateCustomerWebhookResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    testWebhook: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TestWebhookResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listWebhookAttempts: {
        parameters: {
            query?: {
                event_id?: string;
                status?: string;
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfWebhookAttemptResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    reactivateWebhook: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CustomerWebhookResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    replayFailedWebhookAttempts: {
        parameters: {
            query?: {
                since?: string;
                until?: string;
                max?: number;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReplayFailedResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listTemplates: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
                search?: string;
                is_active?: boolean;
                archived?: boolean;
                include_archived?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfTemplateListItem"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createTemplate: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateTemplateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TemplateResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getTemplate: {
        parameters: {
            query?: {
                version?: string;
                include_versions?: boolean;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TemplateResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateTemplate: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateTemplateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TemplateResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteTemplate: {
        parameters: {
            query?: {
                force?: boolean;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": null | components["schemas"]["DeleteTemplateRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getTemplateBySlug: {
        parameters: {
            query?: {
                version?: string;
                include_versions?: boolean;
            };
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TemplateResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listTemplateVersions: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfTemplateVersionResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    publishTemplate: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": null | components["schemas"]["PublishTemplateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TemplateResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    discardTemplateDraft: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    archiveTemplate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": null | components["schemas"]["ArchiveTemplateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TemplateResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    unarchiveTemplate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TemplateResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getTemplateDeletionPreflight: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeletionPreflightResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    previewTemplate: {
        parameters: {
            query?: {
                version?: number;
                use_draft?: boolean;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PreviewTemplateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PreviewTemplateResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    diffTemplateVersion: {
        parameters: {
            query?: {
                against?: number;
            };
            header?: never;
            path: {
                id: string;
                n: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DiffTemplateVersionResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    restoreTemplateVersion: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
                n: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": null | components["schemas"]["RestoreTemplateVersionRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RestoreTemplateVersionResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    exportTemplate: {
        parameters: {
            query?: {
                as?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TemplateExportEnvelope"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    exportTemplateVersion: {
        parameters: {
            query?: {
                as?: string;
            };
            header?: never;
            path: {
                id: string;
                n: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TemplateExportEnvelope"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    importTemplate: {
        parameters: {
            query?: {
                slug?: string;
                name?: string;
            };
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ImportTemplateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ImportTemplateResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listMediaAssets: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
                search?: string;
                usage?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfMediaAssetListItem"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    uploadMediaAsset: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MediaAssetResponse"];
                };
            };
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MediaAssetResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Payload Too Large */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getMediaAsset: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MediaAssetDetailsResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteMediaAsset: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listSenderDomains: {
        parameters: {
            query?: {
                Cursor?: string;
                Limit?: number;
                Status?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfSenderDomainListItem"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createSenderDomain: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateSenderDomainRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SenderDomainDetailResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getSenderDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SenderDomainDetailResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteSenderDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateSenderDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateSenderDomainRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SenderDomainDetailResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    checkSenderDomainDns: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SenderDomainDetailResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    verifySenderDomain: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SenderDomainDetailResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listSenderIdentities: {
        parameters: {
            query?: {
                Cursor?: string;
                Limit?: number;
                sender_domain_id?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfSenderIdentityResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createSenderIdentity: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateSenderIdentityRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SenderIdentityResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteSenderIdentity: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateSenderIdentity: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateSenderIdentityRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SenderIdentityResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    setDefaultSenderIdentity: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SenderIdentityResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getTestEnvironment: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TestEnvironmentResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createTestRecipientVerification: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RequestRecipientVerificationRequest"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RequestRecipientVerificationResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listDeliveries: {
        parameters: {
            query?: {
                Status?: string;
                Mode?: string;
                Channel?: string;
                template_id?: string;
                notification_type_slug?: string;
                recipient_email?: string;
                recipient_email_contains?: string;
                q?: string;
                created_after?: string;
                created_before?: string;
                Cursor?: string;
                Limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfDeliveryListItem"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getDelivery: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeliveryDetailResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    resendDelivery: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": null | components["schemas"]["ResendDeliveryRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResendDeliveryResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Payment Required */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listDeliveryWebhookAttempts: {
        parameters: {
            query?: {
                event_id?: string;
                event_type?: string;
                status?: string;
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfWebhookAttemptResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listContactLists: {
        parameters: {
            query?: {
                Cursor?: string;
                Limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfContactListResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createContactList: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateContactListRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContactListResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getContactList: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContactListResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateContactList: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateContactListRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContactListResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteContactList: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listContactListMembers: {
        parameters: {
            query?: {
                Cursor?: string;
                Limit?: number;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfContactListMemberItem"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    addContactListMembers: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AddMembersRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AddMembersResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    removeContactListMember: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                recipientId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    importContactList: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ImportJobResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getContactListImport: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                jobId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ImportJobResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listContactListImports: {
        parameters: {
            query?: {
                Cursor?: string;
                Limit?: number;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfImportJobResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getContactListImportErrorReport: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                jobId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/csv": string;
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listCampaigns: {
        parameters: {
            query?: {
                Cursor?: string;
                Limit?: number;
                Status?: string;
                Archived?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfCampaignListItem"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createCampaign: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateCampaignRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateCampaignRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    duplicateCampaign: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    previewCampaign: {
        parameters: {
            query?: {
                recipient_id?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": null | components["schemas"]["PreviewCampaignRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PreviewCampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    pauseCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    resumeCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    cancelCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    archiveCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    unarchiveCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getCampaignStats: {
        parameters: {
            query?: {
                channel?: string;
                status?: string;
                from?: string;
                to?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignStatsResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getCampaignPreflight: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignPreflightResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getReputationTier: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReputationTierResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getCampaignVariables: {
        parameters: {
            query?: {
                template_id?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignVariablesResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listCampaignRecipients: {
        parameters: {
            query?: {
                Cursor?: string;
                Limit?: number;
                Eligibility?: string;
                Channel?: string;
                Result?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfCampaignRecipientItem"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    scheduleCampaign: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ScheduleCampaignRequest"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Payment Required */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    sendCampaign: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Payment Required */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    sendCampaignTest: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TestCampaignRequest"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listCampaignVariants: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VariantResponse"][];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createCampaignVariant: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateVariantRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VariantResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getCampaignVariant: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                variantId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VariantResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateCampaignVariant: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                variantId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateVariantRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VariantResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteCampaignVariant: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                variantId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    makeCampaignRecurring: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MakeRecurringRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    pauseCampaignRecurrence: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    resumeCampaignRecurrence: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    endCampaignRecurrence: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listCampaignOccurrences: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"][];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getCampaignAbResults: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AbResultsResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    pickCampaignWinner: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PickWinnerRequest"];
            };
        };
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PickWinnerResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateCampaignAbConfig: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AbConfigRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    approveCampaign: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Payment Required */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    rejectCampaign: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RejectCampaignRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CampaignResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listSegments: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ListSegmentsResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createSegment: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateSegmentRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getSegment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateSegment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateSegmentRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SegmentResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteSegment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    validateSegment: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ValidateSegmentRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ValidateSegmentResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    previewSegment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PreviewSegmentResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    countSegment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CountSegmentResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listContactAttributes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContactAttributeListResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Payment Required */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    upsertContactAttribute: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpsertContactAttributeRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContactAttributeResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Payment Required */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteContactAttribute: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Payment Required */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    discoverContactAttributes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Payment Required */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listNotificationCategories: {
        parameters: {
            query?: {
                kind?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfNotificationCategoryResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createNotificationCategory: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateNotificationCategoryRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotificationCategoryResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getNotificationCategory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotificationCategoryResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateNotificationCategory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateNotificationCategoryRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotificationCategoryResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteNotificationCategory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listRecipients: {
        parameters: {
            query?: {
                Cursor?: string;
                Limit?: number;
                Q?: string;
                Email?: string;
                list_id?: string;
                Engaged?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfRecipientListItem"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getRecipient: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecipientResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    eraseRecipient: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EraseRecipientResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getRecipientData: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecipientDataExportResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listRecipientPreferences: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecipientPreferencesResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateRecipientCategoryPreference: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                categoryId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateRecipientPreferenceRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecipientPreferenceResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    resendRecipientConsentConfirmation: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                id: string;
                categoryId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Accepted */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResendConsentConfirmationResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    setRecipientGlobalPreference: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
                channel: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateRecipientGlobalSuppressionRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateRecipientGlobalSuppressionResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listSuppressions: {
        parameters: {
            query?: {
                reason?: string;
                source?: string;
                search?: string;
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfSuppressionResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createSuppression: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateSuppressionRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SuppressionResponse"];
                };
            };
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SuppressionResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteSuppression: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                email: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    listNotificationTypes: {
        parameters: {
            query?: {
                Cursor?: string;
                Limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPageOfNotificationTypeListItem"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    createNotificationType: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateNotificationTypeRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CreateNotificationTypeResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    getNotificationType: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GetNotificationTypeBySlugResponse"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    updateNotificationType: {
        parameters: {
            query?: never;
            header: {
                /** @description Chave única da operação. Repetir a mesma chave com o mesmo corpo devolve a resposta original por 24h; com corpo diferente devolve 422. */
                "Idempotency-Key": string;
            };
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateNotificationTypeRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UpdateNotificationTypeResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Unprocessable Entity */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
    deleteNotificationType: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Forbidden */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Not Found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Conflict */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
            /** @description Too Many Requests */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/problem+json": components["schemas"]["ProblemDetails"];
                };
            };
        };
    };
}
