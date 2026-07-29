/**
 * ===========================================================
 * AppText.tsx
 * -----------------------------------------------------------
 * Componente reutilizable para mostrar texto en toda
 * la aplicación.
 * ===========================================================
 */

import React from "react";
import {
    StyleSheet,
    Text,
    TextProps,
    TextStyle
} from "react-native";

import Theme from "../theme/theme";

type Variant =
    | "h1"
    | "h2"
    | "h3"
    | "body"
    | "caption"
    | "button";

interface AppTextProps extends TextProps {

    children: React.ReactNode;

    variant?: Variant;

    color?: string;

    style?: TextStyle;

}

export default function AppText({

    children,

    variant = "body",

    color = Theme.colors.text,

    style,

    ...props

}: AppTextProps) {

    return (

        <Text
            {...props}
            style={[
                styles.text,
                Theme.typography[variant],
                { color },
                style
            ]}
        >

            {children}

        </Text>

    );

}

const styles = StyleSheet.create({

    text: {

        color: Theme.colors.text

    }

});