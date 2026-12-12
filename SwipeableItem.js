import React, { useRef } from "react";
import { View, PanResponder } from "react-native";

export default function SwipeableItem({ children, onSwipeLeft, onSwipeRight, style }) {
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 10,
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -60) {
          onSwipeLeft?.();
        } else if (gestureState.dx > 60) {
          onSwipeRight?.();
        }
      },
    })
  ).current;

  return (
    <View style={style} {...panResponder.panHandlers}>
      {children}
    </View>
  );
}
