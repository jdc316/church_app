import { useLocalSearchParams, useRouter } from 'expo-router';
import { Calendar, ChevronLeft, MapPin, Share, UserPlus } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EventDetailsScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { colorScheme } = useColorScheme();

    // Mock Data (In real app, fetch based on ID)
    const event = {
        id,
        title: 'The Wonder of Christmas',
        type: 'church',
        date: 'Sunday, Dec 7, 2025',
        time: '9:00 AM - 10:30 AM',
        location: 'Main Sanctuary',
        description: 'Join us for our special Christmas series services. We will be exploring the themes of hope, peace, joy, and love as we anticipate the celebration of our Savior\'s birth. Bring your family and friends!',
        image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-950">
            <ScrollView className="flex-1">
                {/* Header Image */}
                <View className="h-64 bg-slate-200 dark:bg-slate-800 relative">
                    <Image source={{ uri: event.image }} className="w-full h-full" resizeMode="cover" />
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="absolute top-4 left-4 w-10 h-10 bg-black/30 rounded-full items-center justify-center backdrop-blur-md"
                    >
                        <ChevronLeft size={24} color="white" />
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <View className="px-6 py-6">
                    <View className="flex-row justify-between items-start mb-4">
                        <View className="bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-full">
                            <Text className="text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider">Church Event</Text>
                        </View>
                    </View>

                    <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{event.title}</Text>

                    <View className="gap-4 mt-4">
                        <View className="flex-row items-center">
                            <View className="w-10 h-10 bg-orange-50 dark:bg-orange-900/20 rounded-full items-center justify-center mr-4">
                                <Calendar size={20} color="#EA580C" />
                            </View>
                            <View>
                                <Text className="text-gray-900 dark:text-white font-semibold text-base">{event.date}</Text>
                                <Text className="text-gray-500 dark:text-gray-400 text-sm">{event.time}</Text>
                            </View>
                        </View>

                        <View className="flex-row items-center">
                            <View className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-full items-center justify-center mr-4">
                                <MapPin size={20} color="#16A34A" />
                            </View>
                            <View>
                                <Text className="text-gray-900 dark:text-white font-semibold text-base">{event.location}</Text>
                                <Text className="text-gray-500 dark:text-gray-400 text-sm">233 N. Courthouse Road</Text>
                            </View>
                        </View>
                    </View>

                    <View className="mt-8">
                        <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">About</Text>
                        <Text className="text-gray-600 dark:text-gray-300 text-base leading-7">
                            {event.description}
                        </Text>
                    </View>
                </View>
            </ScrollView>

            {/* Footer Actions */}
            <View className="p-4 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 flex-row gap-3">
                <TouchableOpacity className="flex-1 bg-slate-900 dark:bg-white py-4 rounded-xl items-center justify-center flex-row">
                    <UserPlus size={20} className="text-white dark:text-slate-900 mr-2" />
                    <Text className="text-white dark:text-slate-900 font-bold text-base">Register / RSVP</Text>
                </TouchableOpacity>
                <TouchableOpacity className="w-14 bg-gray-100 dark:bg-slate-800 rounded-xl items-center justify-center">
                    <Share size={24} className="text-gray-900 dark:text-white" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
