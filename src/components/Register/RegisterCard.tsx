/**
 * ===========================================================
 * RegisterCard.tsx
 * -----------------------------------------------------------
 * Tarjeta principal del Registro.
 * ===========================================================
 */

import React from "react";

import {
    TouchableOpacity,
    View
} from "react-native";

import AppText from "../AppText";

import styles from "./RegisterCard.styles";

interface RegisterCardProps {

    onSwitch: () => void;

}

export default function RegisterCard({

    onSwitch

}: RegisterCardProps) {

    return (

        <View style={styles.container}>

            {/* ==========================================
                Título
            ========================================== */}

            <AppText
                variant="h2"
                style={styles.title}
            >

                Crear cuenta

            </AppText>

            <AppText
                variant="body"
                style={styles.subtitle}
            >

                Completa los datos para registrarte.

            </AppText>

            {/* ==========================================
                Nombre
            ========================================== */}

            <View style={styles.group}>

                <AppText style={styles.label}>

                    Nombre

                </AppText>

                <View style={styles.input} />

            </View>

            {/* ==========================================
                Correo
            ========================================== */}

            <View style={styles.group}>

                <AppText style={styles.label}>

                    Correo electrónico

                </AppText>

                <View style={styles.input} />

            </View>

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
                Confirmar contraseña
            ========================================== */}

            <View style={styles.group}>

                <AppText style={styles.label}>

                    Confirmar contraseña

                </AppText>

                <View style={styles.input} />

            </View>

            {/* ==========================================
                Botón Registro (Mock)
            ========================================== */}

            <TouchableOpacity
                activeOpacity={0.85}
            >

                <View style={styles.button}>

                    <AppText
                        variant="button"
                        style={styles.buttonText}
                    >

                        Crear cuenta

                    </AppText>

                </View>

            </TouchableOpacity>

            {/* ==========================================
                Volver al Login
            ========================================== */}

            <TouchableOpacity
                activeOpacity={0.8}
                onPress={onSwitch}
            >

                <AppText style={styles.login}>

                    Ya tengo una cuenta

                </AppText>

            </TouchableOpacity>

        </View>

    );

}