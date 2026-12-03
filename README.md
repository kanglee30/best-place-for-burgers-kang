# Burge'R'Us

Burger menu with search, filters and a cart.

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4.

Inspired by - https://www.mcmaster.com/

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Scripts

| Command             | Does             |
| ------------------- | ---------------- |
| `npm run dev`       | dev server       |
| `npm run build`     | production build |
| `npm start`         | serve the build  |
| `npm test`          | tests (Vitest)   |
| `npm run lint`      | ESLint           |
| `npm run typecheck` | type check       |
| `npm run format`    | Prettier         |
| `npm run check`     | all checks (CI)  |

## Layout

```
src/
  app/          routes: menu, /products/[slug], /cart
  components/   cart, layout, menu, ui
  lib/
    menu/             products, filters, fake items
    cart/             cart logic, cookie, queries (reads), actions (changes)
    utils/            generic helpers, no app knowledge (format, validate, action-result)
    env.ts            server config from environment variables
    routes.ts         menu filters <-> URL params
    image-loader.ts   next/image sizes via Unsplash's CDN
```

## Notes

- Menu data: [mcd-burger-api](https://mcd-burger-api.github.io/data/products.json) + fake items in `src/lib/menu/fake-products.ts`. Set `MENU_URL` to use another feed
- Import rules in `eslint.config.mjs` keep the layers apart: components read the cart through `queries`, `utils/` never imports app code
- Filters live in the URL, e.g. `/?search=cheese&protein=beef&caloriesUnder=800`
- Search filters as you type on the menu, Enter elsewhere
- Cart is saved in a cookie. Clear all keeps a copy the cart page offers back
