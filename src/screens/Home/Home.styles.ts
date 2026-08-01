/**
 * ===========================================================
 * Home.styles.ts
 * -----------------------------------------------------------
 * Estilos de la pantalla Home.
 * Inspirado en interfaces modernas tipo Fintech.
 * ===========================================================
 */

import { StyleSheet } from "react-native";
import Theme from "../../theme/theme";

export default StyleSheet.create({

    /* =======================================================
       Pantalla
    ======================================================= */

    container: {

        flex: 1,

        backgroundColor: Theme.colors.background,

        paddingHorizontal: 24,

        paddingTop: 65,
        borderWidth: 2

    },

    /* =======================================================
       Header
    ======================================================= */

    header: {

        marginBottom: 36,
        borderWidth: 2

    },

    greeting: {

        color: Theme.colors.subtitle,

        marginBottom: 8

    },

    username: {

        color: Theme.colors.text

    },

    /* =======================================================
       Conversor
    ======================================================= */

    converterCard: {

        backgroundColor: "#17112B",

        borderRadius: 32,

        padding: 24,

        shadowColor: "#000",

        shadowOpacity: 0.30,

        shadowRadius: 20,

        shadowOffset: {

            width: 0,

            height: 12

        },

        elevation: 18

    },

    sectionLabel: {

        color: Theme.colors.subtitle,

        marginBottom: 12,

        letterSpacing: 1

    },

    currencyButton: {

        height: 60,

        backgroundColor: "#241B40",

        borderRadius: 20,

        paddingHorizontal: 20,

        flexDirection: "row",

        justifyContent: "space-between",

        alignItems: "center",

        marginBottom: 20

    },

    currencyLeft: {

        flexDirection: "row",

        alignItems: "center"

    },

    flag: {

        fontSize: 20,

        marginRight: 12

    },

    currencyText: {

        color: Theme.colors.text

    },

    amountInput: {

        color: "#FFFFFF",

        fontSize: 42,

        fontFamily: "NunitoSans-Bold",

        textAlign: "center",

        marginBottom: 24

    },

    separator: {

        height: 1,

        backgroundColor: "#2C234A",

        marginVertical: 20

    },

    swapContainer: {

        alignItems: "center",

        marginVertical: 6

    },

    swapButton: {

        width: 60,

        height: 60,

        borderRadius: 30,

        backgroundColor: Theme.colors.primary,

        justifyContent: "center",

        alignItems: "center",

        shadowColor: Theme.colors.primary,

        shadowOpacity: 0.45,

        shadowRadius: 16,

        shadowOffset: {

            width: 0,

            height: 6

        },

        elevation: 10

    },

    resultContainer: {

        marginTop: 24,

        alignItems: "center"

    },

    resultLabel: {

        color: Theme.colors.subtitle,

        marginBottom: 6

    },

    resultText: {

        color: Theme.colors.text

    },

    /* =======================================================
       Tasas
    ======================================================= */

    ratesContainer: {

        marginTop: 36,

        marginBottom: 120

    },

    ratesTitle: {

        color: Theme.colors.text,

        marginBottom: 18

    },

    rateCard: {

        backgroundColor: "#17112B",

        borderRadius: 22,

        paddingHorizontal: 22,

        paddingVertical: 18,

        marginBottom: 14,

        flexDirection: "row",

        justifyContent: "space-between",

        alignItems: "center"

    },

    rateLeft: {

        flexDirection: "row",

        alignItems: "center"

    },

    rateFlag: {

        fontSize: 18,

        marginRight: 10

    },

    rateCurrency: {

        color: Theme.colors.text

    },

    rateValue: {

        color: Theme.colors.primary,

        fontFamily: "NunitoSans-Bold"

    },

    /* =======================================================
       Footer
    ======================================================= */

    footerContainer: {

        position: "absolute",

        left: 0,

        right: 0,

        bottom: 0,

        backgroundColor: "#141023",

        paddingTop: 16,

        paddingBottom: 34,

        borderTopLeftRadius: 32,

        borderTopRightRadius: 32,

        borderTopWidth: 1,

        borderColor: "#21193C"

    },

    footerContent: {

        flexDirection: "row",

        justifyContent: "space-around",

        alignItems: "center"

    },

    footerItem: {

        alignItems: "center"

    },

    footerIconActive: {

        width: 52,

        height: 52,

        borderRadius: 26,

        backgroundColor: Theme.colors.primary,

        justifyContent: "center",

        alignItems: "center",

        marginBottom: 6

    },

    footerIcon: {

        width: 52,

        height: 52,

        borderRadius: 26,

        justifyContent: "center",

        alignItems: "center",

        marginBottom: 6

    },

    footerTextActive: {

        color: Theme.colors.primary,

        fontSize: 12,

        fontFamily: "NunitoSans-SemiBold"

    },

    footerText: {

        color: "#8E8AA7",

        fontSize: 12,

        fontFamily: "NunitoSans-Regular"

    }

});