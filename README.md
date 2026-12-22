# findImagesFrom

> [!WARNING]
> **This project is no longer maintained.** It is kept here for reference only: no new features, bug fixes or security updates will be released. Feel free to fork it.

Get images urls from a given DOM Element

## Installation

The package is no longer published on npm. Install it directly from GitHub:

```sh
    npm i github:JBassx/dom-images-extractor
```

On npm 12 or later, git dependencies are disabled by default: add `--allow-git=all` to the command.

Import as es module
```js   
    import findImagesFrom from 'dom-images-extractor'
```

or for browser use:
```html   
    <script src="dist/dom-images-extractor.min.js"></script>
```

___

## Usage - Example

```js   
    const images = findImagesFrom(document.body);
```

___

# License

MIT © [Giuseppe Ciullo](mailto:code@giuseppeciullo.it)