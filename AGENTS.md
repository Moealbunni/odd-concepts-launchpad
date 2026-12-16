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

- Keep shared page, card, and button gradient/shadow treatments in global semantic CSS tokens; shared primitives consume them so colour refreshes remain consistent across all routes.
- All service cards use the same click-only expand/collapse control and hide details initially, including services with dedicated pages, so one card cannot stretch a row with permanently visible details.
- Keep the shared header in compact navigation below the full desktop breakpoint, with a shrinkable logo and fixed controls; shared CTAs wrap naturally and the phone assistant launcher stays icon-only to prevent crowding across routes.
- Render decorative background media once in SiteLayout at its natural aspect ratio with document-scrolling, four-edge feathered masking, seamless CSS linework and globally tokenized intensity, so every route stays sharp and continuous without a visible image rectangle or blocked interaction.
- Keep the Work automation capability section in a dedicated component with bilingual copy in the existing translation dictionary, separate from client proof so capabilities are not mistaken for shipped case studies.
- Keep Studio Output media, category ordering and grouping in one typed dataset with format derived from aspect ratio; render compact expandable category sections through the shared player so matching work stays together without duplicated galleries.
- Keep Apps work in a dedicated bilingual section using imported phone mockups, separate from website links and automation capabilities so supplied app imagery is not presented as an invented live launch.
- The Oddy assistant builds its knowledge from the bilingual translations dictionary and siteConfig at request time, so website copy changes automatically reach its answers.
- Oddy calls OpenAI directly with OPENAI_API_KEY when set (falls back to Lovable AI Gateway); the run-id header wrapper is Lovable-only because it blocks until a gateway run id arrives.
- Every route builds its head tags through pageHead in src/config/seo.ts, so title, description, absolute canonical, og:url and a 1200x630 share image stay consistent and self-referencing on the public domain.
- Sitemap lastmod is a hand-maintained fixed date, never derived from build or request time, so crawlers only see a new date when pages really change.
