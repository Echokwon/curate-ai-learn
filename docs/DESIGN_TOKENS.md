# KAEC Design Tokens — Single Source of Truth

> **Site is light-only.** The `dark` toggle is hard-locked off in `useTheme.ts`. The `.dark`
> selector in `index.css` mirrors the light tokens as a safety net only.

---

## Palette (HSL → hex)

| Token                  | HSL                    | Hex       | Role                                |
| ---------------------- | ---------------------- | --------- | ----------------------------------- |
| `--background`         | `40 33% 96%`           | `#F8F6F1` | Page background (Warm Ivory)        |
| `--foreground`         | `222 28% 14%`          | `#1A1F2E` | Primary body text                   |
| `--card`               | `0 0% 100%`            | `#FFFFFF` | Cards, dialogs, popovers            |
| `--card-foreground`    | `222 28% 14%`          | `#1A1F2E` | Text on cards                       |
| `--primary`            | `40 53% 47%`           | `#B8923A` | Brand gold — CTAs, accents          |
| `--primary-foreground` | `0 0% 100%`            | `#FFFFFF` | Text on primary                     |
| `--secondary`          | `42 28% 92%`           | `#F0EBDC` | Soft chips, tag pills, subtle bg    |
| `--muted`              | `42 25% 94%`           | —         | Subtle surface (form rest, hover)   |
| `--muted-foreground`   | `222 12% 42%`          | `#5A6478` | Captions, helper text               |
| `--accent`             | `40 53% 47%`           | `#B8923A` | Same as primary (no separate accent)|
| `--border`             | `38 25% 86%`           | `#E8E2D2` | Hairlines, dividers, input borders  |
| `--input`              | `38 25% 86%`           | `#E8E2D2` | Form field borders                  |
| `--ring`               | `40 53% 47%`           | `#B8923A` | Focus rings                         |
| `--destructive`        | `0 72% 51%`            | —         | Errors, delete actions              |

Difficulty scale (legacy, used only in course/video meta):

| Token                       | Hex hint  |
| --------------------------- | --------- |
| `--difficulty-beginner`     | gold      |
| `--difficulty-basic`        | blue      |
| `--difficulty-practical`    | purple    |
| `--difficulty-advanced`     | red       |

---

## Usage Rules

1. **Never hardcode brand hex values.** Always use the semantic Tailwind class.

   ```tsx
   // ❌ Bad
   <div className="bg-[#F8F6F1] text-[#1A1F2E] border-[#E8E2D2]" />

   // ✅ Good
   <div className="bg-background text-foreground border-border" />
   ```

2. **Surfaces & text pairing**

   | Surface          | Background    | Default text       | Border         |
   | ---------------- | ------------- | ------------------ | -------------- |
   | Page             | `bg-background` | `text-foreground`  | `border-border`|
   | Card / dialog    | `bg-card`     | `text-card-foreground` | `border-border` |
   | Subtle chip      | `bg-secondary` | `text-muted-foreground` | none         |
   | Primary CTA      | `bg-primary`  | `text-primary-foreground` (or `text-white`) | none |
   | Outlined CTA     | `bg-white`    | `text-primary`     | `border-primary` |

3. **CTA visibility (see `mem://style/cta-visibility-standards`)**: priority CTAs on
   ivory backgrounds use `bg-white text-primary border-primary` — the solid white
   surface is what makes them pop on the warm-ivory page.

4. **Glassmorphism**: use the `.glass` utility (white @ 70% + 12px blur). The legacy
   `.glass-dark` and `.gradient-navy` classes still exist for backwards compatibility
   but now render light — prefer `.glass` and `bg-gradient-to-b from-background to-card`
   for new code.

5. **Hover & active**: tint the token, don't swap palettes.

   ```tsx
   "hover:bg-primary/90 active:bg-primary/80"
   "hover:text-foreground" // for muted-foreground links
   ```

6. **Focus**: rely on shadcn defaults (`focus-visible:ring-2 focus-visible:ring-ring`).

7. **Functional colors** (success / warning / info) are not yet tokenized. If you need
   them, use Tailwind's `green-*` / `amber-*` / `blue-*` directly **without** `dark:`
   variants — the site has no dark mode.

---

## Off-brand Audit (run before each release)

```bash
# Should return zero matches outside index.css and the BlogRichEditor color palette.
rg -n '#[0-9A-Fa-f]{6}' src/ -g '!*.svg' -g '!src/integrations/**'
```

Currently allowed exceptions:
- `src/index.css` — token definitions and gradient stops.
- `src/components/blog/BlogRichEditor.tsx` — TipTap text/highlight color palette
  (these are user-pickable content colors, not brand chrome).

---

## What NOT to do

- ❌ Don't add `dark:` variants — they are dead code on a light-only site.
- ❌ Don't reintroduce the deep-navy `#0A1628` / `#1B3A5C` / `#153050` palette.
- ❌ Don't store roles, themes, or other state as raw hex in component classes.
- ❌ Don't edit `src/integrations/supabase/*` — auto-generated.
