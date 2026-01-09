# @mwguerra/npm-public-test

A public test NPM package for PackGrid NPM registry testing.

## Installation

```bash
npm install @mwguerra/npm-public-test --registry=https://your-packgrid-url/npm
```

## Usage

```javascript
const { greet, getPackageInfo } = require('@mwguerra/npm-public-test');

console.log(greet('World'));
console.log(getPackageInfo());
```

## License

MIT
