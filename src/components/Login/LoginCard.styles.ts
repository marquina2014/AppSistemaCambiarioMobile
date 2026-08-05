/**
 * ===========================================================
 * LoginCard.styles.ts
 * -----------------------------------------------------------
 * Estilos de la tarjeta principal del Login.
 * ===========================================================
 */

import { StyleSheet } from "react-native";

export default StyleSheet.create({

    container: {

        width: "100%",

        backgroundColor: "#141414",

        borderRadius: 30,

        paddingHorizontal: 28,

        paddingVertical: 32,

        borderWidth: 1,

        borderColor: "#1F1F1F",
        

    },

    title: {

        textAlign: "center",

        marginBottom: 10

    },

    subtitle: {

        textAlign: "center",

        color: "#8A8A8A",

        marginBottom: 36

    },

    group: {

        marginBottom: 22

    },

    label: {

        marginBottom: 10,

        color: "#FFFFFF"

    },

    input: {

        height: 58,

        borderRadius: 16,

        backgroundColor: "#1E1E1E",

        borderWidth: 1,

        borderColor: "#2A2A2A"

    },

    forgotPassword: {

        alignSelf: "flex-end",

        color: "#9C9C9C",

        marginBottom: 28

    },

    button: {

        height: 58,

        borderRadius: 18,

        backgroundColor: "#FFFFFF",

        justifyContent: "center",

        alignItems: "center",

        marginBottom: 28

    },

    buttonText: {

        color: "#000000"

    },

    register: {

        textAlign: "center",

        color: "#A5A5A5"

    }

});