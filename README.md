## Basis Theory Elements – Styling Demo

This project showcases how to style Basis Theory Web Elements using your own design system. It uses Material UI (MUI) theming to drive an Elements Style object, demonstrating dark/light mode, typography, and color integration.

For complete Element component options and styling capabilities, see the official docs: [Basis Theory Web Elements Components](https://developers.basistheory.com/docs/sdks/web/web-elements/components).

![screen cap](/resources/screen.gif)

> 💡 Notice how Elements inputs and regular inputs are undistinguishable.

### What this demo includes

- **Theme-driven styling**: A hook that maps your app theme to an Elements Style object.
- **Card inputs**: `CardNumberElement`, `CardVerificationCodeElement`, `CardExpirationDateElement` wired into MUI inputs.
- **Text inputs**: `TextElement` with example mask/transform for bank details.
- **Color schemes**: Dark/light mode flows through to Elements automatically.

### How styling works

- The file `src/checkout/components/useElementsStyles.js` reads the MUI theme and color scheme and returns an Elements Style object with `base`, `invalid`, `complete`, and `empty` states.
- That object is passed to Elements via the `style` prop through MUI's `OutlinedInput` `inputProps`.

Example usage (excerpt):

```jsx
// src/checkout/components/CardForm.jsx
<OutlinedInput
  id="card-number"
  size="small"
  inputRef={cardNumberRef}
  inputComponent={CardNumberElement}
  inputProps={{
    style: elementStyles, // from useElementsStyles()
  }}
  placeholder="0000 0000 0000 0000"
  sx={{ '& *': { width: '100%' } }}
  onChange={handleCardNumberChange}
/>
```

```jsx
// src/checkout/components/BankForm.jsx
<OutlinedInput
  id="routing-number"
  size="small"
  inputRef={routingNumberRef}
  inputComponent={TextElement}
  inputProps={{
    style: elementStyles,
    mask: [
      /\d/u, /\d/u, /\d/u, /\d/u, ' ', /\d/u, /\d/u, /\d/u, /\d/u, ' ', /\d/u,
    ],
    transform: /\s/u,
  }}
  placeholder="1234 5678 9"
  sx={{ '& *': { width: '100%' } }}
/>
```

You can customize fonts, sizes, colors, and state styles in `useElementsStyles.js`. If you are not using MUI, you can create your own hook or function that returns an Elements Style object with the same shape.

### Where to customize

- `src/checkout/components/useElementsStyles.js`: Map your design tokens to the Elements Style object.
- `src/checkout/components/CardForm.jsx`: See how `CardNumberElement`, `CardVerificationCodeElement`, and `CardExpirationDateElement` consume `style`.
- `src/checkout/components/BankForm.jsx`: See `TextElement` usage with `style`, `mask` and `transform`.

### Refer to the docs for advanced options

- **Components and props**: `CardElement`, `TextElement`, and individual card fields support additional props like `placeholder`, `validation`, `mask`, `transform`, `enableCopy`, `cardBrands`, and more.
- **Style object details**: Full style API, font support, and state-specific styling.
- **Validation & tokenization**: Behavior when using masks and `transform`.

See: [Basis Theory Web Elements Components](https://developers.basistheory.com/docs/sdks/web/web-elements/components).

### Getting started

```bash
yarn install
yarn dev
```

Then open the local dev URL printed by Vite. Toggle color mode and tweak `useElementsStyles.js` to see live updates in Elements.

### Notes

- This repo uses MUI as an example only. You can use any styling solution as long as you provide a valid Elements Style object.
- Avoid copying sensitive data into your app code. Elements securely collect input without exposing raw values to your application.
