import { clsx } from 'clsx';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Calendar, ChevronLeft, FileText, MessageCircle, MoreHorizontal, Users } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useState } from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function GroupDetailsScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('feed');
    const { colorScheme } = useColorScheme();

    // Mock Data (In real app, fetch based on ID)
    const group = {
        name: 'North Side Community',
        image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
        members: 14,
        nextMeeting: 'Tue, 6:30 PM',
        location: 'The Smith Home',
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-950">
            {/* Header with Image Background */}
            <View className="h-48 bg-slate-900 relative">
                <Image source={{ uri: group.image }} className="w-full h-full opacity-60" resizeMode="cover" />
                <View className="absolute top-0 left-0 right-0 p-4 flex-row justify-between items-center">
                    <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 bg-black/30 rounded-full items-center justify-center backdrop-blur-md">
                        <ChevronLeft size={24} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity className="w-10 h-10 bg-black/30 rounded-full items-center justify-center backdrop-blur-md">
                        <MoreHorizontal size={24} color="white" />
                    </TouchableOpacity>
                </View>
                <View className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <Text className="text-white text-2xl font-bold">{group.name}</Text>
                    <Text className="text-gray-300 text-sm font-medium mt-1">{group.members} Members • {group.location}</Text>
                </View>
            </View>

            {/* Tabs */}
            <View className="flex-row bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-4">
                <TabButton label="Feed" icon={MessageCircle} active={activeTab === 'feed'} onPress={() => setActiveTab('feed')} />
                <TabButton label="Events" icon={Calendar} active={activeTab === 'events'} onPress={() => setActiveTab('events')} />
                <TabButton label="Members" icon={Users} active={activeTab === 'members'} onPress={() => setActiveTab('members')} />
                <TabButton label="Resources" icon={FileText} active={activeTab === 'resources'} onPress={() => setActiveTab('resources')} />
            </View>

            {/* Content */}
            <ScrollView className="flex-1 p-4">
                {activeTab === 'feed' && (
                    <View className="gap-4">
                        <Post
                            author="Sarah Smith"
                            time="2 hours ago"
                            content="Hey everyone! Looking forward to seeing you all on Tuesday. We're doing a potluck, so please bring a side dish!"
                            likes={5}
                            comments={2}
                        />
                        <Post
                            author="Mike Johnson"
                            time="Yesterday"
                            content="Can anyone recommend a good commentary on Romans? I want to dig deeper into this week's study."
                            likes={3}
                            comments={4}
                        />
                    </View>
                )}

                {activeTab === 'events' && (
                    <View className="gap-3">
                        <EventCard title="Weekly Meeting" date="Tue, Dec 12 • 6:30 PM" location="The Smith Home" />
                        <EventCard title="Christmas Party" date="Sat, Dec 23 • 5:00 PM" location="Community Center" />
                    </View>
                )}

                {activeTab === 'members' && (
                    <View className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-gray-100 dark:border-slate-800">
                        <Text className="text-gray-500 dark:text-gray-400 text-center">Member list would go here.</Text>
                    </View>
                )}

                {activeTab === 'resources' && (
                    <View className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-gray-100 dark:border-slate-800">
                        <Text className="text-gray-500 dark:text-gray-400 text-center">Study guides and files would go here.</Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

function TabButton({ label, icon: Icon, active, onPress }: any) {
    return (
        <TouchableOpacity
            onPress={onPress}
            className={clsx(
                "flex-1 items-center py-3 border-b-2",
                active ? "border-slate-900 dark:border-white" : "border-transparent"
            )}
        >
            <Icon size={20} className={clsx(active ? "text-slate-900 dark:text-white" : "text-gray-500 dark:text-gray-400")} />
            <Text className={clsx("text-xs mt-1 font-medium", active ? "text-slate-900 dark:text-white" : "text-gray-500 dark:text-gray-400")}>
                {label}
            </Text>
        </TouchableOpacity>
    );
}

function Post({ author, time, content, likes, comments }: any) {
    return (
        <View className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm">
            <View className="flex-row items-center mb-3">
                <View className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full items-center justify-center mr-3">
                    <Text className="text-blue-600 dark:text-blue-400 font-bold text-lg">{author[0]}</Text>
                </View>
                <View>
                    <Text className="font-bold text-gray-900 dark:text-white">{author}</Text>
                    <Text className="text-xs text-gray-500 dark:text-gray-400">{time}</Text>
                </View>
            </View>
            <Text className="text-gray-800 dark:text-gray-200 leading-relaxed mb-3">{content}</Text>
            <View className="flex-row border-t border-gray-50 dark:border-slate-800 pt-3">
                <Text className="text-gray-500 dark:text-gray-400 text-xs font-medium mr-4">{likes} Likes</Text>
                <Text className="text-gray-500 dark:text-gray-400 text-xs font-medium">{comments} Comments</Text>
            </View>
        </View>
    );
}

function EventCard({ title, date, location }: any) {
    return (
        <View className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm flex-row items-center">
            <View className="bg-orange-50 dark:bg-orange-900/20 w-12 h-12 rounded-lg items-center justify-center mr-4">
                <Calendar size={24} color="#EA580C" />
            </View>
            <View>
                <Text className="font-bold text-gray-900 dark:text-white text-base">{title}</Text>
                <Text className="text-gray-600 dark:text-gray-400 text-sm">{date}</Text>
                <Text className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">{location}</Text>
            </View>
        </View>
    )
}
