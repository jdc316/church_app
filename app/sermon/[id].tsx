import { clsx } from 'clsx';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Book, BookOpen, ChevronLeft, Download, FileText, Info, Play, Share2 } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useState } from 'react';
import { Image, Linking, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SermonScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('guide');
    const { colorScheme } = useColorScheme();

    // Mock Data
    const sermon = {
        id,
        title: 'Christmas Calls You to Faith',
        series: 'The Wonder of Christmas',
        speaker: 'Dr. Steve Gentry',
        date: 'Nov 30, 2025',
        description: 'In this message, Dr. Steve Gentry explores how the Christmas story challenges us to step out in faith, trusting in God\'s promises even when the path ahead is unclear.',
        scripture: 'Luke 1:26-38',
        image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    };

    // Mock Guide Data
    const GUIDE_DATA = [
        { type: 'header', content: 'Introduction' },
        { type: 'text', content: 'Welcome to week 1 of our Christmas series. Today we look at Mary\'s response to the angel Gabriel. As we study this passage, consider how God might be interrupting your life with His plans.' },
        { type: 'question', content: 'What is one area of your life where you feel God calling you to trust Him more?' },
        { type: 'scripture', content: 'Luke 1:38', text: 'And Mary said, "Behold, I am the servant of the Lord; let it be to me according to your word." And the angel departed from her.' },
        { type: 'text', content: 'Mary\'s response was one of humble submission. She didn\'t have all the answers, but she trusted the One who did.' },
        { type: 'question', content: 'How can you practice submission to God\'s will this week? Be specific.' },
        { type: 'link', content: 'Read full commentary', url: 'https://www.biblegateway.com' },
    ];

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-950">
            <ScrollView stickyHeaderIndices={[2]} className="flex-1">
                {/* Video Player Placeholder */}
                <View className="w-full aspect-video bg-black relative">
                    <Image source={{ uri: sermon.image }} className="w-full h-full opacity-60" resizeMode="cover" />
                    <View className="absolute inset-0 items-center justify-center">
                        <View className="w-16 h-16 bg-white/20 rounded-full items-center justify-center backdrop-blur-sm">
                            <Play size={32} color="white" fill="white" />
                        </View>
                    </View>

                    {/* Overlay Controls */}
                    <View className="absolute top-0 left-0 right-0 p-4 flex-row justify-between items-center">
                        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 bg-black/30 rounded-full items-center justify-center backdrop-blur-md">
                            <ChevronLeft size={24} color="white" />
                        </TouchableOpacity>
                        <View className="flex-row gap-3">
                            <TouchableOpacity className="w-10 h-10 bg-black/30 rounded-full items-center justify-center backdrop-blur-md">
                                <Download size={20} color="white" />
                            </TouchableOpacity>
                            <TouchableOpacity className="w-10 h-10 bg-black/30 rounded-full items-center justify-center backdrop-blur-md">
                                <Share2 size={20} color="white" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Info Header */}
                <View className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800">
                    <Text className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-1">{sermon.series}</Text>
                    <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{sermon.title}</Text>
                    <Text className="text-gray-500 dark:text-gray-400 text-sm">{sermon.speaker} • {sermon.date}</Text>
                </View>

                {/* Tabs */}
                <View className="flex-row bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-4 shadow-sm z-10">
                    <TabButton label="Guide" icon={Book} active={activeTab === 'guide'} onPress={() => setActiveTab('guide')} />
                    <TabButton label="Notes" icon={FileText} active={activeTab === 'notes'} onPress={() => setActiveTab('notes')} />
                    <TabButton label="Scripture" icon={BookOpen} active={activeTab === 'scripture'} onPress={() => setActiveTab('scripture')} />
                    <TabButton label="Details" icon={Info} active={activeTab === 'details'} onPress={() => setActiveTab('details')} />
                </View>

                {/* Content */}
                <View className="p-4 min-h-[500px]">
                    {activeTab === 'guide' && (
                        <View className="gap-6 pb-10">
                            {GUIDE_DATA.map((item, index) => (
                                <View key={index}>
                                    {item.type === 'header' && (
                                        <Text className="text-xl font-bold text-gray-900 dark:text-white mt-2">{item.content}</Text>
                                    )}

                                    {item.type === 'text' && (
                                        <Text className="text-gray-700 dark:text-gray-300 text-base leading-7">{item.content}</Text>
                                    )}

                                    {item.type === 'question' && (
                                        <View className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-200 dark:border-slate-800">
                                            <Text className="font-bold text-gray-900 dark:text-white mb-3">{item.content}</Text>
                                            <TextInput
                                                multiline
                                                placeholder="Your answer..."
                                                placeholderTextColor="#9CA3AF"
                                                className="bg-gray-50 dark:bg-slate-800 p-3 rounded-lg text-gray-900 dark:text-white min-h-[100px]"
                                                textAlignVertical="top"
                                            />
                                        </View>
                                    )}

                                    {item.type === 'scripture' && (
                                        <View className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border-l-4 border-blue-500">
                                            <Text className="text-blue-800 dark:text-blue-300 font-bold mb-1">{item.content}</Text>
                                            <Text className="text-gray-800 dark:text-gray-200 italic leading-6">"{item.text}"</Text>
                                        </View>
                                    )}

                                    {item.type === 'link' && (
                                        <TouchableOpacity onPress={() => Linking.openURL(item.url!)}>
                                            <Text className="text-blue-600 dark:text-blue-400 font-medium underline">{item.content}</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            ))}
                        </View>
                    )}

                    {activeTab === 'notes' && (
                        <View className="flex-1">
                            <Text className="text-gray-500 dark:text-gray-400 text-sm mb-2 italic">Take personal notes here...</Text>
                            <TextInput
                                multiline
                                className="flex-1 bg-white dark:bg-slate-900 p-4 rounded-xl text-gray-900 dark:text-white text-base leading-relaxed min-h-[300px] border border-gray-100 dark:border-slate-800"
                                placeholder="Start typing..."
                                placeholderTextColor="#9CA3AF"
                                textAlignVertical="top"
                            />
                        </View>
                    )}

                    {activeTab === 'scripture' && (
                        <View className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800">
                            <Text className="text-xl font-serif font-bold text-gray-900 dark:text-white mb-4 text-center">{sermon.scripture}</Text>
                            <Text className="text-gray-800 dark:text-gray-200 text-lg leading-8 font-serif">
                                In the sixth month the angel Gabriel was sent from God to a city of Galilee named Nazareth, to a virgin betrothed to a man whose name was Joseph, of the house of David. And the virgin's name was Mary. And he came to her and said, "Greetings, O favored one, the Lord is with you!"
                            </Text>
                            <Text className="text-gray-400 dark:text-gray-500 text-xs mt-4 text-center">English Standard Version (ESV)</Text>
                        </View>
                    )}

                    {activeTab === 'details' && (
                        <View className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800">
                            <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">About this Message</Text>
                            <Text className="text-gray-600 dark:text-gray-300 text-base leading-7 mb-6">
                                {sermon.description}
                            </Text>

                            <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">Series</Text>
                            <View className="flex-row items-center bg-gray-50 dark:bg-slate-800 p-3 rounded-lg">
                                <Image source={{ uri: sermon.image }} className="w-12 h-12 rounded-md mr-3" />
                                <View>
                                    <Text className="font-bold text-gray-900 dark:text-white">{sermon.series}</Text>
                                    <Text className="text-xs text-gray-500 dark:text-gray-400">4 Messages</Text>
                                </View>
                            </View>
                        </View>
                    )}
                </View>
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
