import { useRouter } from 'expo-router';
import { Clock, Download, Play, Search } from 'lucide-react-native';
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Mock Data
const SERMONS = [
    {
        id: '1',
        title: 'Christmas Calls You to Faith',
        series: 'The Wonder of Christmas',
        speaker: 'Dr. Steve Gentry',
        date: 'Nov 30, 2025',
        duration: '42 min',
        image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    },
    {
        id: '2',
        title: 'The Promise of Hope',
        series: 'The Wonder of Christmas',
        speaker: 'Dr. Steve Gentry',
        date: 'Nov 23, 2025',
        duration: '38 min',
        image: 'https://images.unsplash.com/photo-1544427920-c49ccfb85579?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    },
    {
        id: '3',
        title: 'Living with Gratitude',
        series: 'Thanksgiving Special',
        speaker: 'Pastor Mike Johnson',
        date: 'Nov 16, 2025',
        duration: '45 min',
        image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    },
    {
        id: '4',
        title: 'Walking in the Spirit',
        series: 'Galatians',
        speaker: 'Dr. Steve Gentry',
        date: 'Nov 9, 2025',
        duration: '40 min',
        image: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    },
];

export default function SermonsScreen() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-950">
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
                {/* Header */}
                <View className="px-6 pt-4 pb-2 bg-white dark:bg-slate-900">
                    <Text className="text-3xl font-bold text-gray-900 dark:text-white">Sermons</Text>
                    <Text className="text-gray-500 dark:text-gray-400 mt-1">Watch or listen to recent messages.</Text>

                    {/* Search Bar */}
                    <View className="mt-4 mb-4 flex-row items-center bg-gray-100 dark:bg-slate-800 rounded-xl px-4 py-3">
                        <Search size={20} color="#9CA3AF" />
                        <TextInput
                            placeholder="Search sermons, series, speakers..."
                            className="flex-1 ml-3 text-base text-gray-900 dark:text-white"
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>
                </View>

                {/* Featured Sermon */}
                <View className="mt-6 px-6">
                    <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">Latest Message</Text>
                    <TouchableOpacity
                        className="bg-slate-900 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm"
                        onPress={() => router.push(`/sermon/${SERMONS[0].id}`)}
                    >
                        <View className="h-48 bg-slate-800 relative">
                            <Image source={{ uri: SERMONS[0].image }} className="w-full h-full opacity-80" resizeMode="cover" />
                            <View className="absolute inset-0 items-center justify-center">
                                <View className="w-16 h-16 bg-white/20 rounded-full items-center justify-center backdrop-blur-sm">
                                    <Play size={32} color="white" fill="white" />
                                </View>
                            </View>
                            <View className="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded">
                                <Text className="text-white text-xs font-medium">{SERMONS[0].duration}</Text>
                            </View>
                        </View>
                        <View className="p-4">
                            <Text className="text-blue-400 text-xs font-bold uppercase tracking-wider mb-1">{SERMONS[0].series}</Text>
                            <Text className="text-white font-bold text-xl mb-1">{SERMONS[0].title}</Text>
                            <Text className="text-slate-400 text-sm">{SERMONS[0].speaker} • {SERMONS[0].date}</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Recent Sermons */}
                <View className="mt-8 px-6">
                    <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">Recent Messages</Text>
                    <View className="gap-4">
                        {SERMONS.slice(1).map((sermon) => (
                            <TouchableOpacity
                                key={sermon.id}
                                className="flex-row bg-white dark:bg-slate-900 p-3 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm"
                                onPress={() => router.push(`/sermon/${sermon.id}`)}
                            >
                                <View className="w-24 h-24 bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden relative mr-4">
                                    <Image source={{ uri: sermon.image }} className="w-full h-full" resizeMode="cover" />
                                    <View className="absolute inset-0 items-center justify-center bg-black/10">
                                        <Play size={20} color="white" fill="white" />
                                    </View>
                                </View>
                                <View className="flex-1 justify-center">
                                    <Text className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-1">{sermon.series}</Text>
                                    <Text className="text-gray-900 dark:text-white font-bold text-base mb-1" numberOfLines={2}>{sermon.title}</Text>
                                    <Text className="text-gray-500 dark:text-gray-400 text-xs mb-2">{sermon.speaker} • {sermon.date}</Text>

                                    <View className="flex-row gap-4">
                                        <View className="flex-row items-center">
                                            <Clock size={12} color="#9CA3AF" />
                                            <Text className="text-gray-400 text-xs ml-1">{sermon.duration}</Text>
                                        </View>
                                    </View>
                                </View>
                                <TouchableOpacity className="p-2">
                                    <Download size={20} color="#9CA3AF" />
                                </TouchableOpacity>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
