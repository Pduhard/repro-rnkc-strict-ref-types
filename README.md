# react-native-keyboard-controller: `View` refs rejected under the Strict TypeScript API

React Native 0.87 made the [Strict TypeScript API](https://reactnative.dev/docs/strict-typescript-api) the default.
Under it, `View` is a function component and refs are typed with `ViewInstance`
(or `React.ComponentRef<typeof View>`).

`KeyboardAvoidingView`, `KeyboardStickyView` and `KeyboardEffects` (1.25.0) type their ref as
`React.RefAttributes<View>`, so they expect a ref to the `View` *function*.

## Steps

```sh
pnpm install --ignore-scripts
pnpm test   # tsc -p tsconfig.json && tsc -p tsconfig.legacy.json
```

- `App.tsx`: RN 0.89 default types, `useRef<ViewInstance>` and a callback ref.
- `App.legacy.tsx`: same code with `useRef<View>`, compiled with the legacy-types opt-out
  (`customConditions: ["react-native", "react-native-legacy-deep-imports"]`).

## Expected

Both compile. The RN docs: "`React.ComponentRef<typeof View>` remains valid and produces the same type as `ViewInstance`."

## Actual (branch `main`, 1.25.0)

```text
App.tsx(18,29): error TS2322: Type 'RefObject<ReactNativeElement | null>' is not assignable to type 'Ref<(props: Omit<ViewProps, "ref"> & { ref?: Ref<ReactNativeElement> | undefined; }) => ReactNode> | undefined'.
App.tsx(19,27): error TS2322: ... (KeyboardStickyView)
App.tsx(20,24): error TS2322: ... (KeyboardEffects)
App.tsx(21,50): error TS2339: Property 'measure' does not exist on type '(props: Omit<ViewProps, "ref"> & { ref?: Ref<ReactNativeElement> | undefined; }) => ReactNode'.
```

`App.legacy.tsx` compiles.

## With the fix (branch `with-fix`)

`patches/react-native-keyboard-controller@1.25.0.patch` changes the three declarations to
`React.RefAttributes<React.ComponentRef<typeof View>>`. Both `App.tsx` and `App.legacy.tsx` compile.

## Cause

`forwardRef<View, …>` in
[KeyboardAvoidingView](https://github.com/kirillzyusko/react-native-keyboard-controller/blob/06a7d1f2701eb8e37c6193f124af4da8f3b2506c/src/components/KeyboardAvoidingView/index.tsx#L75-L78),
[KeyboardStickyView](https://github.com/kirillzyusko/react-native-keyboard-controller/blob/06a7d1f2701eb8e37c6193f124af4da8f3b2506c/src/components/KeyboardStickyView/index.tsx#L41-L44),
[KeyboardEffects](https://github.com/kirillzyusko/react-native-keyboard-controller/blob/06a7d1f2701eb8e37c6193f124af4da8f3b2506c/src/components/KeyboardEffects/index.tsx#L78-L81).

Versions: react-native 0.89.0, react-native-keyboard-controller 1.25.0, typescript 5.8.3, @types/react 19.3.3.
