# @urlsten/veribig

A small TypeScript package with a `Lofasz` class, two size options, and a horse-themed console message. The package ships CommonJS JavaScript and TypeScript declarations. It has no runtime dependencies.

## Install

Once the release is live on [npm](https://www.npmjs.com/package/@urlsten/veribig), install it with:

```sh
npm install @urlsten/veribig
```

If npm shows `0.0.0-stage`, that is a placeholder for a staged release. Use the [local tarball instructions](#try-a-local-build) until a maintainer approves the release.

## Quick start

```ts
import { Lofasz, LofaszSize } from "@urlsten/veribig";

const lofasz = new Lofasz();
console.log(lofasz.getSize()); // Big

lofasz.setSize(LofaszSize.VERY_BIG);
console.log(lofasz.getSize()); // Very Big

lofasz.insert();
```

The call to `insert()` prints:

```text
🐴 Very?
https://www.youtube.com/watch?v=uFil9Vrzo9Y
```

In a CommonJS project, use `require`:

```js
const { Lofasz, LofaszSize } = require("@urlsten/veribig");

const lofasz = new Lofasz(LofaszSize.VERY_BIG);
lofasz.insert();
```

## API

Import both `Lofasz` and `LofaszSize` from the package root.

### `Lofasz`

| Signature | Behavior |
| --- | --- |
| `new Lofasz(size?: LofaszSize)` | Creates an instance. If you omit `size`, it defaults to `LofaszSize.BIG`. |
| `getSize(): LofaszSize` | Returns the instance's current size. |
| `setSize(size: LofaszSize): void` | Changes the size for that instance. |
| `insert(): void` | Calls `console.info` once with the horse message and the YouTube URL on a separate line. It prints the link without opening it or making a network request. |

### `LofaszSize`

| Member | String value |
| --- | --- |
| `LofaszSize.BIG` | `"Big"` |
| `LofaszSize.VERY_BIG` | `"Very Big"` |

## Development

Use Node.js 24 LTS and npm to work on the repo:

```sh
npm ci
npm test
npm run build
```

`npm test` runs Vitest once. The tests cover the default size, an explicit constructor size, size changes, and the console message. `npm run build` compiles `src/` into `dist/` and emits the declaration files alongside the JavaScript.

### Try a local build

From a clean checkout, run `npm ci` and then:

```sh
npm pack --dry-run  # List the files npm would include
npm pack            # Create urlsten-veribig-1.0.0.tgz for version 1.0.0
```

The `prepack` script builds the package before npm packages it. Install the resulting archive in another project and use the same imports as above:

```sh
npm install /path/to/urlsten-veribig-1.0.0.tgz
```

## Publish a release

From a clean checkout, check the version in `package.json`, run `npm ci` and `npm test`, and review the file list with `npm pack --dry-run`. Then sign in with an npm account that can publish under `@urlsten`:

```sh
npm login --registry=https://registry.npmjs.org
npm publish --access public --registry=https://registry.npmjs.org
```

Complete the 2FA prompt. If you submitted the version through [staged publishing](https://docs.npmjs.com/staged-publishing), approve that version under **Staged Packages** on npmjs.com or run `npm stage list @urlsten/veribig` followed by `npm stage approve <stage-id>`. Approving the release also requires 2FA.

Check which version npm serves to consumers:

```sh
npm view @urlsten/veribig dist-tags --registry=https://registry.npmjs.org
```
