import { useRouter } from 'expo-router';
import { ChevronRight, Clock, Globe, Lock, MapPin, Search, Users } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Mock Data
const MY_GROUPS = [
    {
        id: '1',
        name: 'North Side Community',
        role: 'Member',
        nextMeeting: 'Tue, 6:30 PM',
        image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
        isPrivate: true,
    },
    {
        id: '2',
        name: 'Worship Team',
        role: 'Leader',
        nextMeeting: 'Thu, 7:00 PM',
        image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
        isPrivate: true,
    },
];

const BROWSE_GROUPS = [
    {
        id: '3',
        name: 'Men\'s Bible Study',
        category: 'Bible Study',
        location: 'Church Library',
        time: 'Wed, 6:00 AM',
        members: 12,
        isPrivate: false,
    },
    {
        id: '4',
        name: 'Women\'s Prayer Group',
        category: 'Prayer',
        location: 'Room 204',
        time: 'Mon, 10:00 AM',
        members: 8,
        isPrivate: false,
    },
    {
        id: '5',
        name: 'Youth Ministry (High School)',
        category: 'Youth',
        location: 'Youth Hall',
        time: 'Sun, 6:00 PM',
        members: 45,
        isPrivate: false,
    },
    {
        id: '6',
        name: 'Welcome Team',
        category: 'Service',
        location: 'Lobby',
        time: 'Sun, 8:30 AM',
        members: 20,
        isPrivate: false,
    },
    {
        id: '7',
        name: 'Elders Meeting',
        category: 'Leadership',
        location: 'Conference Room',
        time: 'Tue, 7:00 PM',
        members: 5,
        isPrivate: true,
    },
];

export default function GroupsScreen() {
    const router = useRouter();
    const { colorScheme } = useColorScheme();

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-950">
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
                {/* Header */}
                <View className="px-6 pt-4 pb-2 bg-white dark:bg-slate-900">
                    <Text className="text-3xl font-bold text-gray-900 dark:text-white">Groups</Text>
                    <Text className="text-gray-500 dark:text-gray-400 mt-1">Find community and grow together.</Text>

                    {/* Search Bar */}
                    <View className="mt-4 mb-4 flex-row items-center bg-gray-100 dark:bg-slate-800 rounded-xl px-4 py-3">
                        <Search size={20} color="#9CA3AF" />
                        <TextInput
                            placeholder="Search groups..."
                            className="flex-1 ml-3 text-base text-gray-900 dark:text-white"
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>
                </View>

                {/* My Groups */}
                <View className="mt-6">
                    <View className="px-6 flex-row justify-between items-center mb-3">
                        <Text className="text-lg font-bold text-gray-900 dark:text-white">My Groups</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 12 }}>
                        {MY_GROUPS.map((group) => (
                            <TouchableOpacity
                                key={group.id}
                                className="w-64 bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-800"
                                onPress={() => router.push(`/group/${group.id}`)}
                            >
                                <View className="h-32 bg-slate-200 dark:bg-slate-800 relative">
                                    <Image source={{ uri: group.image }} className="w-full h-full" resizeMode="cover" />
                                    <View className="absolute top-2 right-2 bg-white/90 dark:bg-slate-900/90 px-2 py-1 rounded-md">
                                        <Text className="text-xs font-bold text-slate-900 dark:text-white">{group.role}</Text>
                                    </View>
                                    <View className="absolute top-2 left-2 bg-black/50 p-1.5 rounded-full">
                                        {group.isPrivate ? <Lock size={12} color="white" /> : <Globe size={12} color="white" />}
                                    </View>
                                </View>
                                <View className="p-4">
                                    <Text className="font-bold text-gray-900 dark:text-white text-lg mb-1" numberOfLines={1}>{group.name}</Text>
                                    <View className="flex-row items-center text-gray-500 dark:text-gray-400">
                                        <Clock size={14} color="#6B7280" />
                                        <Text className="text-gray-500 dark:text-gray-400 text-xs ml-1 font-medium">{group.nextMeeting}</Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Browse Groups */}
                <View className="mt-8 px-6">
                    <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">Browse Groups</Text>
                    <View className="gap-3">
                        {BROWSE_GROUPS.map((group) => (
                            <TouchableOpacity
                                key={group.id}
                                className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm flex-row items-center"
                                onPress={() => router.push(`/group/${group.id}`)}
                            >
                                <View className="h-12 w-12 bg-blue-50 dark:bg-blue-900/20 rounded-full items-center justify-center mr-4">
                                    <Users size={24} color="#2563EB" />
                                </View>
                                <View className="flex-1">
                                    <View className="flex-row items-center">
                                        <Text className="font-bold text-gray-900 dark:text-white text-base mr-2">{group.name}</Text>
                                        {group.isPrivate && <Lock size={14} color="#9CA3AF" />}
                                    </View>
                                    <Text className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider mt-0.5">{group.category}</Text>
                                    <View className="flex-row items-center mt-2">
                                        <MapPin size={12} color="#6B7280" />
                                        <Text className="text-gray-500 dark:text-gray-400 text-xs ml-1 mr-3">{group.location}</Text>
                                        <Users size={12} color="#6B7280" />
                                        <Text className="text-gray-500 dark:text-gray-400 text-xs ml-1">{group.members} members</Text>
                                    </View>
                                </View>
                                <ChevronRight size={20} color="#D1D5DB" />
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
