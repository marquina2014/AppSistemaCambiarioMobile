/**
 * ===========================================================
 * AppFooter.tsx
 * -----------------------------------------------------------
 * Barra de navegación inferior.
 * ===========================================================
 */

import React from "react";

import {
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import styles from "./AppFooter.styles";

interface AppFooterProps {

    active?:
        | "home"
        | "rates"
        | "history"
        | "profile";

}

interface ButtonProps {

    icon: keyof typeof Ionicons.glyphMap;

    active: boolean;

}

const ICON_SIZE = 26;
const ICON_COLOR = "#FFFFFF";

export default function AppFooter({

    active = "home"

}: AppFooterProps) {

    return (

        <View style={styles.wrapper}>

            <View style={styles.container}>

                <Button
                    icon="home"
                    active={active === "home"}
                />

                <Button
                    icon="stats-chart"
                    active={active === "rates"}
                />

                <Button
                    icon="time"
                    active={active === "history"}
                />

                <Button
                    icon="person"
                    active={active === "profile"}
                />

            </View>

        </View>

    );

}

function Button({

    icon,

    active

}: ButtonProps) {

    return (

        <TouchableOpacity
            activeOpacity={0.8}
            style={styles.item}
        >

            <View
                style={
                    active
                        ? styles.activeButton
                        : styles.inactiveButton
                }
            >

                <Ionicons
                    name={icon}
                    size={ICON_SIZE}
                    color={ICON_COLOR}
                    style={
                        active
                            ? styles.activeIcon
                            : styles.icon
                    }
                />

            </View>

        </TouchableOpacity>

    );

}