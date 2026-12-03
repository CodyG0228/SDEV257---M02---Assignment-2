import React, { useRef } from "react";
import { View, PanResponder } from "react-native";

export default function SwipeableItem({ children, onSwipe, style }) {
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 10,
      onPanResponderRelease: (_, gestureState) => {
        if (Math.abs(gestureState.dx) > 60) {
          onSwipe();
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
