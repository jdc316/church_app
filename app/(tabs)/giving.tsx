import { clsx } from 'clsx';
import { ChevronRight, CreditCard, Gift } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function GivingScreen() {
    const [amount, setAmount] = useState('');
    const [frequency, setFrequency] = useState<'one-time' | 'recurring'>('one-time');
    const [selectedFund, setSelectedFund] = useState('Tithes & Offerings');

    const FUNDS = ['Tithes & Offerings', 'Missions', 'Building Fund', 'Benevolence'];

    const RECENT_GIVING = [
        { id: '1', date: 'Nov 24, 2025', amount: '$150.00', fund: 'Tithes & Offerings' },
        { id: '2', date: 'Nov 17, 2025', amount: '$150.00', fund: 'Tithes & Offerings' },
        { id: '3', date: 'Nov 10, 2025', amount: '$50.00', fund: 'Missions' },
    ];

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-950">
            <ScrollView className="flex-1 p-6">
                {/* Header */}
                <View className="mb-8">
                    <Text className="text-3xl font-bold text-gray-900 dark:text-white">Giving</Text>
                    <Text className="text-gray-500 dark:text-gray-400 mt-1">Support the mission and ministry.</Text>
                </View>

                {/* Main Giving Card */}
                <View className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-800 mb-8">
                    {/* Amount Input */}
                    <View className="mb-6">
                        <Text className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">I want to give</Text>
                        <View className="flex-row items-center border-b-2 border-slate-900 dark:border-white pb-2">
                            <Text className="text-4xl font-bold text-gray-900 dark:text-white mr-2">$</Text>
                            <TextInput
                                value={amount}
                                onChangeText={setAmount}
                                placeholder="0.00"
                                placeholderTextColor="#9CA3AF"
                                keyboardType="numeric"
                                className="flex-1 text-4xl font-bold text-gray-900 dark:text-white"
                            />
                        </View>
                    </View>

                    {/* Frequency Toggle */}
                    <View className="flex-row bg-gray-100 dark:bg-slate-800 p-1 rounded-xl mb-6">
                        <TouchableOpacity
                            onPress={() => setFrequency('one-time')}
                            className={clsx(
                                "flex-1 py-3 rounded-lg items-center",
                                frequency === 'one-time' ? "bg-white dark:bg-slate-700 shadow-sm" : ""
                            )}
                        >
                            <Text className={clsx(
                                "font-bold",
                                frequency === 'one-time' ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
                            )}>One-Time</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setFrequency('recurring')}
                            className={clsx(
                                "flex-1 py-3 rounded-lg items-center",
                                frequency === 'recurring' ? "bg-white dark:bg-slate-700 shadow-sm" : ""
                            )}
                        >
                            <Text className={clsx(
                                "font-bold",
                                frequency === 'recurring' ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
                            )}>Recurring</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Fund Selection */}
                    <View className="mb-8">
                        <Text className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">To Fund</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-3">
                            {FUNDS.map(fund => (
                                <TouchableOpacity
                                    key={fund}
                                    onPress={() => setSelectedFund(fund)}
                                    className={clsx(
                                        "px-4 py-2 rounded-full border",
                                        selectedFund === fund
                                            ? "bg-slate-900 border-slate-900 dark:bg-white dark:border-white"
                                            : "bg-white border-gray-200 dark:bg-slate-800 dark:border-slate-700"
                                    )}
                                >
                                    <Text className={clsx(
                                        "font-medium",
                                        selectedFund === fund
                                            ? "text-white dark:text-slate-900"
                                            : "text-gray-600 dark:text-gray-300"
                                    )}>{fund}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>

                    {/* Give Button */}
                    <TouchableOpacity className="bg-blue-600 py-4 rounded-xl items-center shadow-lg shadow-blue-200 dark:shadow-none">
                        <Text className="text-white font-bold text-lg">Give Now</Text>
                    </TouchableOpacity>

                    <View className="flex-row justify-center items-center mt-4">
                        <CreditCard size={14} color="#9CA3AF" className="mr-1" />
                        <Text className="text-gray-400 text-xs">Secure Payment via Stripe</Text>
                    </View>
                </View>

                {/* Recent History */}
                <View>
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-lg font-bold text-gray-900 dark:text-white">Recent History</Text>
                        <TouchableOpacity className="flex-row items-center">
                            <Text className="text-blue-600 dark:text-blue-400 font-medium mr-1">View All</Text>
                            <ChevronRight size={16} className="text-blue-600 dark:text-blue-400" />
                        </TouchableOpacity>
                    </View>

                    <View className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-800">
                        {RECENT_GIVING.map((item, index) => (
                            <View
                                key={item.id}
                                className={clsx(
                                    "p-4 flex-row items-center justify-between",
                                    index !== RECENT_GIVING.length - 1 ? "border-b border-gray-100 dark:border-slate-800" : ""
                                )}
                            >
                                <View className="flex-row items-center">
                                    <View className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-full items-center justify-center mr-3">
                                        <Gift size={20} color="#16A34A" />
                                    </View>
                                    <View>
                                        <Text className="font-bold text-gray-900 dark:text-white">{item.fund}</Text>
                                        <Text className="text-gray-500 dark:text-gray-400 text-xs">{item.date}</Text>
                                    </View>
                                </View>
                                <Text className="font-bold text-gray-900 dark:text-white">{item.amount}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View className="h-10" />
            </ScrollView>
        </SafeAreaView>
    );
}
