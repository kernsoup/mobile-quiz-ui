import { useRef } from "react";
import { Animated, TextStyle, TouchableOpacity, ViewStyle, Text } from "react-native";


type ButtonProps = {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  styleText?: TextStyle;
};

export default function Button({title, onPress, style, styleText}: ButtonProps) {

    const scale = useRef(new Animated.Value(1)).current;

      const onPressIn = () => {
        Animated.spring(scale, {
          toValue: 0.8,
          useNativeDriver: true
        }).start();
      };

      const onPressOut = () => {
        Animated.spring(scale, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true
        }).start();
      };

    return (<TouchableOpacity
            activeOpacity={1}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            onPress={onPress}
        >
            <Animated.View
            style={[
                style,
                {
                    transform: [{ scale }],
                    opacity: scale.interpolate({
                    inputRange: [0.94, 1],
                    outputRange: [0.9, 1]
                    })
                }
            ]}
            >
            <Text style={styleText}>{title}</Text>
            </Animated.View>
        </TouchableOpacity>)
}