# ts-package-boilerplate

A minimal boilerplate for ESM TypeScript packages

## Development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm dev` starts a minimal demo page.

Main commands:

```bash
pnpm typecheck       # type checking
pnpm lint            # ESLint
pnpm format:check    # formatting check
pnpm test:run        # single test run
pnpm test:coverage   # tests and coverage report
pnpm build           # ESM build and declarations in dist
pnpm package:check   # build and validation with publint and Are The Types Wrong
pnpm check           # all required checks
```

## Package archive

Run `pnpm check`, then `pnpm pack`. The archive contains only `dist` and the npm-included
files: `package.json`, README, and LICENSE.

## Runtime dependencies

The boilerplate has no runtime dependencies.
