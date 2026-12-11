import { useRef } from "react";
import type { ViewInstance } from "react-native";
import {
  KeyboardAvoidingView,
  KeyboardEffects,
  KeyboardStickyView,
} from "react-native-keyboard-controller";

// React Native 0.87+ default (Strict TypeScript API):
// https://reactnative.dev/docs/strict-typescript-api
export default function App() {
  const avoidingViewRef = useRef<ViewInstance>(null);
  const stickyViewRef = useRef<ViewInstance>(null);
  const effectsRef = useRef<ViewInstance>(null);

  return (
    <>
      <KeyboardAvoidingView ref={avoidingViewRef} behavior="padding" />
      <KeyboardStickyView ref={stickyViewRef} />
      <KeyboardEffects ref={effectsRef} />
      <KeyboardAvoidingView ref={(view) => view?.measure(() => {})} />
    </>
  );
}
