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
- Long-form institutional copy (menus, tech pages, privacy, whistleblower, jobs, service columns) lives in `src/lib/content/{pt,en,es}.ts`, read via `useExtra()`; EN/ES are typed against PT so missing keys fail typecheck.
- Header menus are driven by `menuGroups`/`directLinks` in `src/lib/site-data.ts`; add a route file for every link listed there.
- Per-page head metadata uses `pageHead()` from `src/lib/seo.ts` (sets canonical/og:url on the leaf route).
