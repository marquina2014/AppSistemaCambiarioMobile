import { StatusBar } from "expo-status-bar";

import LoginScreen from "./src/screens/Login/LoginScreen";
import Theme from "./src/theme/theme";
import AppFooter from "./src/components/AppFooter/AppFooter";
import HomeScreen from "./src/screens/Home/HomeScreen";

export default function App() {
    return <HomeScreen />;
    //return <AppFooter/>;
}