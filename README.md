[![npm (scoped)](https://img.shields.io/npm/v/@xstd/primite-value.svg)](https://www.npmjs.com/package/@xstd/primite-value)
![npm](https://img.shields.io/npm/dm/@xstd/primite-value.svg)
![NPM](https://img.shields.io/npm/l/@xstd/primite-value.svg)
![npm type definitions](https://img.shields.io/npm/types/@xstd/primite-value.svg)
![coverage](https://img.shields.io/badge/coverage-100%25-green)

<picture>
  <source height="64" media="(prefers-color-scheme: dark)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-dark.png?raw=true">
  <source height="64" media="(prefers-color-scheme: light)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
  <img height="64" alt="Shows a black logo in light color mode and a white one in dark color mode." src="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
</picture>

## @xstd/primite-value

Primitive value type.

## 📦 Installation

```shell
yarn add @xstd/primite-value
# or
npm install @xstd/primite-value --save
```

## 📜 Documentation

```ts
type PrimitiveValue = boolean | number | bigint | string | null | undefined;
```


```ts
declare function isPrimitiveValue(input: unknown): input is PrimitiveValue;
```
