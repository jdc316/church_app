import { useRouter } from 'expo-router';
import { Calendar, ChevronRight, Heart, MapPin, Play, Users } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();
  const { colorScheme } = useColorScheme();

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-950">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header */}
        <View className="px-6 pt-4 pb-6 bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800">
          <Text className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider">Welcome back</Text>
          <Text className="text-3xl font-bold text-gray-900 dark:text-white mt-1">Joshua</Text>
          <Text className="text-gray-600 dark:text-gray-300 mt-1">Village Church</Text>
        </View>

        {/* Featured / Latest Sermon */}
        <View className="mt-6 px-6">
          <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">Latest Sermon</Text>
          <TouchableOpacity
            className="bg-slate-900 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm"
            onPress={() => router.push('/(tabs)/sermons')}
          >
            <View className="h-40 bg-slate-800 dark:bg-slate-700 relative">
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' }}
                className="w-full h-full opacity-80"
                resizeMode="cover"
              />
              <View className="absolute inset-0 items-center justify-center">
                <View className="w-12 h-12 bg-white/20 rounded-full items-center justify-center backdrop-blur-sm">
                  <Play size={24} color="white" fill="white" />
                </View>
              </View>
            </View>
            <View className="p-4">
              <Text className="text-white font-bold text-lg">Christmas Calls You to Faith</Text>
              <Text className="text-slate-400 text-sm mt-1">Dr. Steve Gentry • The Wonder of Christmas</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View className="mt-8 px-6">
          <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">Quick Actions</Text>
          <View className="flex-row flex-wrap justify-between">
            <QuickAction
              icon={Users}
              label="Groups"
              color="bg-blue-100 dark:bg-blue-900/30"
              iconColor="#2563EB"
              onPress={() => router.push('/(tabs)/groups')}
            />
            <QuickAction
              icon={Heart}
              label="Give"
              color="bg-red-100 dark:bg-red-900/30"
              iconColor="#DC2626"
              onPress={() => router.push('/(tabs)/giving')}
            />
            <QuickAction
              icon={Calendar}
              label="Events"
              color="bg-orange-100 dark:bg-orange-900/30"
              iconColor="#EA580C"
              onPress={() => router.push('/calendar')}
            />
            <QuickAction
              icon={MapPin}
              label="Check-in"
              color="bg-green-100 dark:bg-green-900/30"
              iconColor="#16A34A"
              onPress={() => { }}
            />
          </View>
        </View>

        {/* Announcements / Updates */}
        <View className="mt-8 px-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-bold text-gray-900 dark:text-white">Happening Now</Text>
            <TouchableOpacity>
              <Text className="text-blue-600 dark:text-blue-400 font-medium">View all</Text>
            </TouchableOpacity>
          </View>

          <View className="gap-3">
            <AnnouncementCard
              title="The Wonder of Christmas"
              subtitle="Join us for our special Christmas series services."
              date="Dec 7"
            />
            <AnnouncementCard
              title="Ladies Christmas Brunch"
              subtitle="A time of fellowship and celebration for all women."
              date="Dec 13"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function QuickAction({ icon: Icon, label, color, iconColor, onPress }: any) {
  return (
    <TouchableOpacity
      className="w-[48%] bg-white dark:bg-slate-900 p-4 rounded-xl mb-4 border border-gray-100 dark:border-slate-800 items-center shadow-sm"
      onPress={onPress}
    >
      <View className={`p-3 rounded-full ${color} mb-2`}>
        <Icon size={24} color={iconColor} />
      </View>
      <Text className="font-semibold text-gray-900 dark:text-white">{label}</Text>
    </TouchableOpacity>
  );
}

function AnnouncementCard({ title, subtitle, date }: any) {
  return (
    <TouchableOpacity className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-100 dark:border-slate-800 flex-row items-center shadow-sm">
      <View className="flex-1">
        <View className="flex-row justify-between items-start">
          <Text className="font-bold text-gray-900 dark:text-white text-base mb-1">{title}</Text>
          <Text className="text-xs text-gray-500 dark:text-gray-400 font-medium bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded-full">{date}</Text>
        </View>
        <Text className="text-gray-600 dark:text-gray-400 text-sm leading-5">{subtitle}</Text>
      </View>
      <ChevronRight size={20} color="#9CA3AF" className="ml-2" />
    </TouchableOpacity>
  );
}
