/**
 * ===========================================================
 * AppFooter.styles.ts
 * ===========================================================
 */

import { StyleSheet } from "react-native";

export default StyleSheet.create({

    wrapper: {

        position: "absolute",

        bottom: 0,

        left: 0,

        right: 0,

        backgroundColor: "#111111",

        height: 90,

        borderTopLeftRadius: 30,

        borderTopRightRadius: 30,

        borderTopWidth: 1,

        borderColor: "#1D1D1D",

        justifyContent: "flex-start",

        alignItems: "center",

        paddingTop: 10

    },

    container: {

        width: "100%",

        flexDirection: "row",

        justifyContent: "space-evenly",

        alignItems: "center"

    },

    item: {

        width: 58,

        height: 58,

        justifyContent: "center",

        alignItems: "center"

    },

    activeButton: {

        width: 52,

        height: 52,

        borderRadius: 18,

        backgroundColor: "#2A2A2A",

        justifyContent: "center",

        alignItems: "center"

    },

    inactiveButton: {

        width: 52,

        height: 52,

        borderRadius: 18,

        justifyContent: "center",

        alignItems: "center"
    },
    icon: {

        textAlign: "center"

    },

    activeIcon: {

        textAlign: "center"

    },

});