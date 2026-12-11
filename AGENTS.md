<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project architecture

- Keep the shared Vibhar navigation and footer in `src/components/site.tsx`, rendered by the root layout, so every content page has consistent navigation.
- Keep form schemas in `src/lib/enrollment-schema.ts` and validate them in the browser before handing submissions to the fixed-recipient FormSubmit delivery in `src/lib/form-delivery.ts`; do not add a form backend or database storage.
- Keep every public route in the static prerender list in `vite.config.ts` and the export check in `scripts/export-static.mjs`; export `dist/client/` to the isolated `dist/static/` nginx directory to preserve framework publishing output.
- Preserve trailing slashes in the router so nginx directory URLs render without prerender redirect loops and existing links remain valid.
- Keep static educational content in `src/lib/site-content.ts`; health cards link to authoritative sources and do not assert live local outbreaks.
- Reuse the shared health ticker in `HealthUpdatesScroll` at the top of the home page and in `AlertCards` on the alerts page; keep pause/play and reduced-motion behavior consistent.
