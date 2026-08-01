/**
 * ===========================================================
 * LoginCard.tsx
 * -----------------------------------------------------------
 * Tarjeta principal del Login.
 * Contendrá el formulario de autenticación.
 * ===========================================================
 */

import React from "react";

import {
    View
} from "react-native";

import styles from "./LoginCard.styles";

interface LoginCardProps {

    children: React.ReactNode;

}

export default function LoginCard({

    children

}: LoginCardProps) {

    return (

        <View style={styles.container}>

            {children}

        </View>

    );

}