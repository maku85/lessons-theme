# lessons-theme

Shared theme and configuration for every repo in the lessons series.

- `index.js`: Starlight plugin (styles, languages, last-updated date, "edit page" link)
- `styles.css`: shared colors and styling
- `.github/workflows/deploy.yml`: reusable GitHub Pages deploy workflow

## Options

```js
lessons({ repo: 'https://github.com/user/topic', it: false })
```

- `repo`: enables the "edit page" and GitHub links.
- `it`: enables the Italian version under `/it/`. English stays at the root, so existing URLs never change.

## Updating every topic

1. Change this repo and push to `main`.
2. In each topic repo: `npm update lessons-theme`, then commit `package-lock.json`.

The deploy workflow needs no step 2: topics read it from `@main`.
