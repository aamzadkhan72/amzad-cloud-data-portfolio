<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- All portfolio content lives in `src/data/profile.ts`; unconfirmed values are `null` and render via `Placeholder`/`Field` — keeps edits in one place and prevents invented details.
- Each content section (about, projects, resume, contact) is its own route sharing the header/footer in `__root.tsx` — so every page has its own SEO metadata.
