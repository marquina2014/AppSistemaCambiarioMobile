/**
 * ===========================================================
 * AuthScreen.tsx
 * -----------------------------------------------------------
 * Pantalla principal de autenticación.
 * Controla el Login y el Registro.
 * ===========================================================
 */

import React, { useState } from "react";

import { StatusBar } from "expo-status-bar";

import { View } from "react-native";

import AppScreen from "../../components/AppScreen";
import AppText from "../../components/AppText";

import LoginCard from "../../components/Login/LoginCard";
import RegisterCard from "../../components/Register/RegisterCard";

import styles from "./AuthScreen.styles";

type AuthMode = "login" | "register";

export default function AuthScreen() {

    const [mode, setMode] = useState<AuthMode>("login");

    return (

        <AppScreen>

            <StatusBar style="light" />

            <View style={styles.container}>

                <AppText
                    variant="h1"
                    style={styles.title}
                >

                    CasaDeCambio

                </AppText>

                {

                    mode === "login"

                        ? (

                            <LoginCard
                                onSwitch={() => setMode("register")}
                            />

                        )

                        : (

                            <RegisterCard
                                onSwitch={() => setMode("login")}
                            />

                        )

                }

            </View>

        </AppScreen>

    );

}