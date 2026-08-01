/**
 * ===========================================================
 * LoginScreen.tsx
 * -----------------------------------------------------------
 * Primera versión del Login.
 * ===========================================================
 */

import { StatusBar } from "expo-status-bar";
import {
    StyleSheet,
    View,
    TextInput,
    TouchableOpacity
} from "react-native";

import AppScreen from "../../components/AppScreen";
import AppText from "../../components/AppText";
import Theme from "../../theme/theme";

export default function LoginScreen() {

    return (

        <AppScreen>

            <StatusBar
                style="light"
                backgroundColor={Theme.colors.background}
            />

            <View style={styles.container}>

                {/* Logo */}

                <View style={styles.logo}>

                    <AppText variant="h1">

                        💱

                    </AppText>

                </View>

                {/* Título */}

                <AppText
                    variant="h1"
                    style={styles.title}
                >

                    CasaDeCambio

                </AppText>

                {/* Subtítulo */}

                <AppText
                    variant="body"
                    color={Theme.colors.subtitle}
                    style={styles.subtitle}
                >

                    Convierte divisas de forma
                    {"\n"}
                    rápida y segura.

                </AppText>

                {/* Usuario */}

                <TextInput
                    placeholder="Usuario"
                    placeholderTextColor="#777"
                    style={styles.input}
                />

                {/* Contraseña */}

                <TextInput
                    placeholder="Contraseña"
                    placeholderTextColor="#777"
                    secureTextEntry
                    style={styles.input}
                />

                {/* Recuperar contraseña */}

                <TouchableOpacity>

                    <AppText
                        style={styles.forgotPassword}
                    >

                        ¿Olvidaste tu contraseña?

                    </AppText>

                </TouchableOpacity>

                {/* Botón */}

                <TouchableOpacity style={styles.button}>

                    <AppText
                        variant="button"
                        style={styles.buttonText}
                    >

                        Iniciar sesión

                    </AppText>

                </TouchableOpacity>

                {/* Registro */}

                <TouchableOpacity>

                    <AppText
                        color={Theme.colors.primary}
                        style={styles.register}
                    >

                        Crear una cuenta

                    </AppText>

                </TouchableOpacity>

            </View>

        </AppScreen>

    );

}

const styles = StyleSheet.create({

    container: {

        flex: 1,

        justifyContent: "center",

        alignItems: "center"

    },

    logo: {

        width: 100,

        height: 100,

        borderRadius: 50,

        backgroundColor: Theme.colors.primary,

        justifyContent: "center",

        alignItems: "center",

        marginBottom: Theme.spacing.xxl

    },

    title: {

        marginBottom: Theme.spacing.sm

    },

    subtitle: {

        textAlign: "center",

        marginBottom: Theme.spacing.xxxl

    },

    input: {

        width: "100%",

        height: 55,

        backgroundColor: Theme.colors.surface,

        borderRadius: Theme.radius.lg,

        paddingHorizontal: 18,

        color: Theme.colors.text,

        marginBottom: Theme.spacing.md,

        borderWidth: 1,

        borderColor: Theme.colors.border

    },

    forgotPassword: {

        alignSelf: "flex-end",

        marginBottom: Theme.spacing.xxl

    },

    button: {

        width: "100%",

        height: 55,

        backgroundColor: Theme.colors.primary,

        justifyContent: "center",

        alignItems: "center",

        borderRadius: Theme.radius.lg

    },

    buttonText: {

        color: "#FFFFFF"

    },

    register: {

        marginTop: Theme.spacing.xl

    }

});