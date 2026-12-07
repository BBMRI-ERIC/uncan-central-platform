# UNCAN Central Platform

Central platform of the [UNCAN.eu](https://uncan.eu) project, developed by BBMRI-ERIC.

Built with Vue 3, TypeScript, Vite, Vue Router, Pinia and Tailwind CSS v4.

## Design system

Brand tokens, fonts and logos are wired into Tailwind; see [`design-system/README.md`](design-system/README.md).

## Development

Requires Node.js `^22.18.0` or `>=24.12.0`.

```sh
npm install
npm run dev        # dev server with hot reload
npm run build      # type-check and production build
npm run test:unit  # unit tests (Vitest)
npm run lint       # oxlint + ESLint
npm run format     # Prettier
```

## License

[GNU Affero General Public License v3.0](LICENSE)
