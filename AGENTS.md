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

- Keep the matcha film in a self-contained additive section with requestAnimationFrame-driven, metadata-gated seeking and native playback fallback, so existing café sections remain independent and scroll updates do not re-render React.
- Menu filter chips come from `menu-tags.ts`, which derives labels only from words already in the menu copy; never hand-add dietary tags (why: no invented claims).
- Render site imagery through the shared `PhotoImage` component with asynchronous decoding, lazy loading by default, and an accessible failure state; mark only above-the-fold critical imagery eager/high priority.
- Keep the café-atmosphere video as a self-contained muted loop above the signature best sellers, separate from the scroll-controlled matcha film, so the two clips remain independent.
