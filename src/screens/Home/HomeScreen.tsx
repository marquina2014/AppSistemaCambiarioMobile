import React from "react";
import { View } from "react-native";
import AppScreen from "../../components/AppScreen";

import styles from "./Home.styles";
import AppFooter from "../../components/AppFooter/AppFooter";

export default function HomeScreen() {

    return (

        <AppScreen>

            <View style={styles.container}>

                {/* ===================================================
                   Contenido
                =================================================== */}

            </View>

            <AppFooter active="home" />

        </AppScreen>

    );

}