import { clsx } from 'clsx';
import { useRouter } from 'expo-router';
import { Calendar as CalendarIcon, ChevronLeft, MapPin } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Mock Data
const EVENTS = [
    {
        id: '1',
        title: 'The Wonder of Christmas',
        type: 'church',
        date: '2025-12-07',
        time: '9:00 AM',
        location: 'Main Sanctuary',
        description: 'Join us for our special Christmas series services.',
    },
    {
        id: '2',
        title: 'Community Group: North Side',
        type: 'group',
        date: '2025-12-09',
        time: '6:30 PM',
        location: 'The Smith Home',
        description: 'Weekly bible study and fellowship.',
    },
    {
        id: '3',
        title: 'Worship Team Rehearsal',
        type: 'group',
        date: '2025-12-11',
        time: '7:00 PM',
        location: 'Auditorium',
        description: 'Preparing for Sunday service.',
    },
    {
        id: '4',
        title: 'Ladies Christmas Brunch',
        type: 'church',
        date: '2025-12-13',
        time: '10:00 AM',
        location: 'Fellowship Hall',
        description: 'A time of fellowship and celebration for all women.',
    },
    {
        id: '5',
        title: 'Coffee with Pastor Steve',
        type: 'personal',
        date: '2025-12-15',
        time: '8:00 AM',
        location: 'Ironclad Coffee',
        description: 'Mentorship meeting.',
    },
];

const FILTERS = [
    { id: 'all', label: 'All Events' },
    { id: 'church', label: 'Church' },
    { id: 'group', label: 'My Groups' },
    { id: 'personal', label: 'Personal' },
];

export default function CalendarScreen() {
    const router = useRouter();
    const [activeFilter, setActiveFilter] = useState('all');
    const [viewMode, setViewMode] = useState<'agenda' | 'month'>('agenda');
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const { colorScheme } = useColorScheme();

    const filteredEvents = EVENTS.filter(event => {
        if (selectedDate && event.date !== selectedDate) return false;
        if (activeFilter === 'all') return true;
        return event.type === activeFilter;
    });

    // Group by Date
    const groupedEvents = filteredEvents.reduce((acc, event) => {
        const date = event.date;
        if (!acc[date]) acc[date] = [];
        acc[date].push(event);
        return acc;
    }, {} as Record<string, typeof EVENTS>);

    const sortedDates = Object.keys(groupedEvents).sort();

    const handleDateSelect = (date: string) => {
        setSelectedDate(date);
        setViewMode('agenda');
    };

    const clearDateSelection = () => {
        setSelectedDate(null);
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-950">
            {/* Header */}
            <View className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 flex-row items-center justify-between">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <ChevronLeft size={24} className="text-gray-900 dark:text-white" />
                </TouchableOpacity>
                <Text className="text-xl font-bold text-gray-900 dark:text-white">
                    {viewMode === 'month' ? 'December 2025' : 'Calendar'}
                </Text>
                <TouchableOpacity
                    className={clsx("p-2 -mr-2 rounded-full", viewMode === 'month' ? "bg-gray-100 dark:bg-slate-800" : "")}
                    onPress={() => setViewMode(prev => prev === 'agenda' ? 'month' : 'agenda')}
                >
                    <CalendarIcon size={24} className="text-gray-900 dark:text-white" />
                </TouchableOpacity>
            </View>

            {/* Filters (Only show in Agenda Mode) */}
            {viewMode === 'agenda' && (
                <View className="bg-white dark:bg-slate-900 pb-4">
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: 24, gap: 8, paddingTop: 12 }}
                    >
                        {FILTERS.map((filter) => (
                            <TouchableOpacity
                                key={filter.id}
                                onPress={() => setActiveFilter(filter.id)}
                                className={clsx(
                                    "px-4 py-2 rounded-full border",
                                    activeFilter === filter.id
                                        ? "bg-slate-900 border-slate-900 dark:bg-white dark:border-white"
                                        : "bg-white border-gray-200 dark:bg-slate-800 dark:border-slate-700"
                                )}
                            >
                                <Text className={clsx(
                                    "font-medium",
                                    activeFilter === filter.id
                                        ? "text-white dark:text-slate-900"
                                        : "text-gray-600 dark:text-gray-300"
                                )}>
                                    {filter.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            )}

            {/* Content */}
            <ScrollView className="flex-1 px-6 pt-4">
                {viewMode === 'month' ? (
                    <MonthView
                        events={EVENTS}
                        onSelectDate={handleDateSelect}
                        onSelectEvent={(eventId) => router.push(`/event/${eventId}`)}
                    />
                ) : (
                    <>
                        {selectedDate && (
                            <View className="flex-row justify-between items-center mb-4 bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl">
                                <Text className="text-blue-700 dark:text-blue-300 font-medium">
                                    Showing events for {new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </Text>
                                <TouchableOpacity onPress={clearDateSelection}>
                                    <Text className="text-blue-700 dark:text-blue-300 font-bold">Clear</Text>
                                </TouchableOpacity>
                            </View>
                        )}

                        {sortedDates.length > 0 ? (
                            sortedDates.map((date) => (
                                <View key={date} className="mb-6">
                                    <Text className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider mb-3 text-sm">
                                        {new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                                    </Text>
                                    <View className="gap-3">
                                        {groupedEvents[date].map((event) => (
                                            <TouchableOpacity key={event.id} onPress={() => router.push(`/event/${event.id}`)}>
                                                <EventCard event={event} />
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                </View>
                            ))
                        ) : (
                            <View className="items-center justify-center py-10">
                                <Text className="text-gray-400 dark:text-gray-500 font-medium">No events found.</Text>
                            </View>
                        )}
                        <View className="h-10" />
                    </>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

function MonthView({ events, onSelectDate, onSelectEvent }: { events: typeof EVENTS, onSelectDate: (date: string) => void, onSelectEvent: (id: string) => void }) {
    // Simple implementation for December 2025
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const emptySlots = Array.from({ length: 1 }, (_, i) => i); // Dec 1 is Monday

    const getDayEvents = (day: number) => {
        const dateStr = `2025-12-${day.toString().padStart(2, '0')}`;
        return events.filter(e => e.date === dateStr);
    };

    const getEventColor = (type: string) => {
        switch (type) {
            case 'church': return 'bg-blue-500';
            case 'group': return 'bg-orange-500';
            case 'personal': return 'bg-purple-500';
            default: return 'bg-gray-500';
        }
    };

    return (
        <View className="pb-10">
            {/* Weekday Headers */}
            <View className="flex-row justify-between mb-2 px-2 pt-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                    <Text key={d} className="w-[14.28%] text-center text-gray-400 font-medium text-xs uppercase">{d}</Text>
                ))}
            </View>

            {/* Calendar Grid */}
            <View className="flex-row flex-wrap border-t border-l border-gray-200 dark:border-slate-800 mx-2">
                {emptySlots.map((_, i) => (
                    <View key={`empty-${i}`} className="w-[14.28%] min-h-[80px] border-r border-b border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900" />
                ))}
                {days.map((day) => {
                    const dayEvents = getDayEvents(day);
                    return (
                        <TouchableOpacity
                            key={day}
                            className="w-[14.28%] min-h-[80px] border-r border-b border-gray-200 dark:border-slate-800 p-1 active:bg-gray-100 dark:active:bg-slate-800"
                            onPress={() => onSelectDate(`2025-12-${day.toString().padStart(2, '0')}`)}
                        >
                            <Text className={clsx(
                                "text-xs font-medium mb-1 text-center",
                                day === 7
                                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full w-5 h-5 text-center leading-5 mx-auto"
                                    : "text-gray-900 dark:text-white"
                            )}>{day}</Text>

                            {/* Event Labels */}
                            <View className="gap-1">
                                {dayEvents.map((event, i) => (
                                    <TouchableOpacity
                                        key={i}
                                        className={`${getEventColor(event.type)} rounded px-1 py-0.5`}
                                        onPress={(e) => {
                                            e.stopPropagation(); // Prevent triggering day click
                                            onSelectEvent(event.id);
                                        }}
                                    >
                                        <Text className="text-[8px] text-white font-bold" numberOfLines={1}>
                                            {event.title}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}

function EventCard({ event }: { event: typeof EVENTS[0] }) {
    const getTypeColor = (type: string) => {
        switch (type) {
            case 'church': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
            case 'group': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300';
            case 'personal': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300';
            default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
        }
    };

    const getTypeLabel = (type: string) => {
        switch (type) {
            case 'church': return 'Church';
            case 'group': return 'Group';
            case 'personal': return 'Personal';
            default: return 'Event';
        }
    };

    return (
        <View className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm">
            <View className="flex-row justify-between items-start mb-2">
                <View className={`px-2 py-1 rounded-md self-start ${getTypeColor(event.type).split(' ').filter(c => c.startsWith('bg')).join(' ')}`}>
                    <Text className={`text-xs font-bold ${getTypeColor(event.type).split(' ').filter(c => c.startsWith('text')).join(' ')}`}>
                        {getTypeLabel(event.type)}
                    </Text>
                </View>
                <Text className="text-gray-400 text-xs font-medium">{event.time}</Text>
            </View>

            <Text className="text-lg font-bold text-gray-900 dark:text-white mb-1">{event.title}</Text>
            <Text className="text-gray-600 dark:text-gray-400 text-sm mb-3">{event.description}</Text>

            <View className="flex-row items-center text-gray-500 dark:text-gray-400">
                <MapPin size={14} color="#6B7280" />
                <Text className="text-gray-500 dark:text-gray-400 text-xs ml-1 font-medium">{event.location}</Text>
            </View>
        </View>
    );
}
