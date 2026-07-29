/**
 * ===========================================================
 * AppButton.tsx
 * -----------------------------------------------------------
 * Botón principal reutilizable de la aplicación.
 * ===========================================================
 */

import React from "react";
import {
    ActivityIndicator,
    Pressable,
    StyleProp,
    StyleSheet,
    TextStyle,
    ViewStyle
} from "react-native";

import AppText from "./AppText";
import Theme from "../theme/theme";

interface AppButtonProps {

    title: string;

    onPress: () => void;

    disabled?: boolean;

    loading?: boolean;

    style?: StyleProp<ViewStyle>;

    textStyle?: StyleProp<TextStyle>;

}

export default function AppButton({

    title,

    onPress,

    disabled = false,

    loading = false,

    style,

    textStyle

}: AppButtonProps) {

    return (

        <Pressable

            onPress={onPress}

            disabled={disabled || loading}

            style={({ pressed }) => [

                styles.button,

                pressed && styles.pressed,

                disabled && styles.disabled,

                style

            ]}

        >

            {

                loading ?

                    <ActivityIndicator color={Theme.colors.text} />

                    :

                    <AppText

                        variant="button"

                        style={textStyle}

                    >

                        {title}

                    </AppText>

            }

        </Pressable>

    );

}

const styles = StyleSheet.create({

    button: {

        backgroundColor: Theme.colors.primary,

        height: 56,

        borderRadius: Theme.radius.lg,

        justifyContent: "center",

        alignItems: "center",

        marginTop: Theme.spacing.xxl

    },

    pressed: {

        opacity: 0.8,

        transform: [

            {

                scale: 0.98

            }

        ]

    },

    disabled: {

        opacity: 0.5

    }

});