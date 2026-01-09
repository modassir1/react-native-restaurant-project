import { Tabs } from "expo-router"
import { Colors } from "../../assets/color"
import { Ionicons } from "@expo/vector-icons"
const TabLayout = () => {
    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: Colors.PRIMARY,
            tabBarInactiveTintColor: Colors.dark.text,
            tabBarStyle: { // this is tab bar like navbar background color and height
                backgroundColor: Colors.SECONDARY,
                height: 70,
                paddingBottom: 30
            },
            tabBarLabelStyle: { // this is label style like font size and margin bottom
                fontSize: 14,
                fontWeight: "bold"
            }
        }}>
            <Tabs.Screen name="home"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color }) =>
                        <Ionicons name="home" size={24} color={color} />
                }}
            />
            <Tabs.Screen name="setting"
                options={{
                    title: "Setting",
                    tabBarIcon: ({ color }) =>
                        <Ionicons name="settings" size={24} color={color} />
                }}
            />

            <Tabs.Screen name='profile'
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color }) =>
                        <Ionicons name="person" size={24} color={color} />
                }}
            />
        </Tabs>
    )

}
export default TabLayout