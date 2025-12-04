import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Login() {
    const router = useRouter();

    const handleLogin = async () => {
        // Placeholder for PCO OAuth
        // For now, just navigate to tabs
        router.replace('/(tabs)');
    };

    return (
        <View className="flex-1 justify-center items-center bg-white p-4">
            <Text className="text-2xl font-bold mb-8">Welcome to Church App</Text>
            <TouchableOpacity
                className="bg-blue-600 px-6 py-3 rounded-lg"
                onPress={handleLogin}
            >
                <Text className="text-white font-semibold">Sign in with Planning Center</Text>
            </TouchableOpacity>
        </View>
    );
}
