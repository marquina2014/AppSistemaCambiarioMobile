/**
 * ===========================================================
 * AppScreen.tsx
 * -----------------------------------------------------------
 * Contenedor base de todas las pantallas.
 *
 * Responsabilidades:
 * • Safe Area superior.
 * • Fondo de la aplicación.
 * • Ocupar toda la pantalla.
 * ===========================================================
 */

import React from "react";
import {
    StyleProp,
    StyleSheet,
    View,
    ViewStyle
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import Theme from "../theme/theme";

interface AppScreenProps {

    children: React.ReactNode;

    style?: StyleProp<ViewStyle>;

}

export default function AppScreen({

    children,

    style

}: AppScreenProps) {

    return (

        <SafeAreaView
            style={styles.safeArea}
            edges={["top"]}
        >

            <View
                style={[
                    styles.container,
                    style
                ]}
            >

                {children}

            </View>

        </SafeAreaView>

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

    }

});