/**
 * ===========================================================
 * AppScreen.tsx
 * -----------------------------------------------------------
 * Contenedor base de todas las pantallas de la aplicación.
 *
 * Proporciona:
 * - Safe Area.
 * - Fondo oficial.
 * - Padding configurable.
 * ===========================================================
 */

import React from "react";
import {
    SafeAreaViewBase,
    StyleSheet,
    View,
    ViewStyle
} from "react-native";

import Theme from "../theme/theme";

interface AppScreenProps {

    children: React.ReactNode;

    padding?: boolean;

    style?: ViewStyle;

}

export default function AppScreen({

    children,

    padding = true,

    style

}: AppScreenProps) {

    return (

        <SafeAreaViewBase style={styles.safeArea}>

            <View
                style={[
                    styles.container,
                    padding && styles.padding,
                    style
                ]}
            >

                {children}

            </View>

        </SafeAreaViewBase>

    );

}

const styles = StyleSheet.create({

    safeArea: {

        flex: 1,

        backgroundColor: Theme.colors.background

    },

    container: {

        flex: 1,

        backgroundColor: Theme.colors.background

    },

    padding: {

        paddingHorizontal: Theme.spacing.xxl

    }

});