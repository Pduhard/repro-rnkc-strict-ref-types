import { useRef } from "react";
import type { View } from "react-native";
import {
  KeyboardAvoidingView,
  KeyboardEffects,
  KeyboardStickyView,
} from "react-native-keyboard-controller";

// Apps that opted out of the Strict TypeScript API keep `useRef<View>`.
export default function LegacyApp() {
  const avoidingViewRef = useRef<View>(null);
  const stickyViewRef = useRef<View>(null);
  const effectsRef = useRef<View>(null);

  return (
    <>
      <KeyboardAvoidingView ref={avoidingViewRef} behavior="padding" />
      <KeyboardStickyView ref={stickyViewRef} />
      <KeyboardEffects ref={effectsRef} />
      <KeyboardAvoidingView ref={(view) => view?.measure(() => {})} />
    </>
  );
}
