/**
 * ===========================================================
 * LoginCard.tsx
 * -----------------------------------------------------------
 * Tarjeta principal del Login.
 * ===========================================================
 */

import React from "react";

import {
    TouchableOpacity,
    View
} from "react-native";

import AppText from "../AppText";

import styles from "./LoginCard.styles";

interface LoginCardProps {

    onSwitch: () => void;

}

export default function LoginCard({

    onSwitch

}: LoginCardProps) {

    return (

        <View style={styles.container}>

            {/* ==========================================
                Título
            ========================================== */}

            <AppText
                variant="h2"
                style={styles.title}
            >

                Bienvenido

            </AppText>

            <AppText
                variant="body"
                style={styles.subtitle}
            >

                Inicia sesión para acceder a tu cuenta.

            </AppText>

            {/* ==========================================
                Usuario
            ========================================== */}

            <View style={styles.group}>

                <AppText style={styles.label}>

                    Usuario

                </AppText>

                <View style={styles.input} />

            </View>

            {/* ==========================================
                Contraseña
            ========================================== */}

            <View style={styles.group}>

                <AppText style={styles.label}>

                    Contraseña

                </AppText>

                <View style={styles.input} />

            </View>

            {/* ==========================================
                Recuperar contraseña
            ========================================== */}

            <TouchableOpacity>

                <AppText style={styles.forgotPassword}>

                    ¿Olvidaste tu contraseña?

                </AppText>

            </TouchableOpacity>

            {/* ==========================================
                Botón Login (Mock)
            ========================================== */}

            <TouchableOpacity
                activeOpacity={0.85}
            >

                <View style={styles.button}>

                    <AppText
                        variant="button"
                        style={styles.buttonText}
                    >

                        Iniciar sesión

                    </AppText>

                </View>

            </TouchableOpacity>

            {/* ==========================================
                Cambiar a Registro
            ========================================== */}

            <TouchableOpacity
                activeOpacity={0.8}
                onPress={onSwitch}
            >

                <AppText style={styles.register}>

                    Crear una cuenta

                </AppText>

            </TouchableOpacity>

        </View>

    );

}