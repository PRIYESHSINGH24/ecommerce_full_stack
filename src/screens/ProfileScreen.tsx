import { SafeAreaView, Text, View } from 'react-native';

import { useStore } from '../context/StoreContext';

export function ProfileScreen() {
  const { cartCount, wishlistCount } = useStore();

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="px-4 pt-4">
        <Text className="text-2xl font-black text-slate-900">Profile</Text>
        <Text className="mt-1 text-sm text-slate-500">Manage your account and activity.</Text>

        <View className="mt-5 rounded-2xl bg-white p-5">
          <Text className="text-xl font-bold text-slate-900">Priyesh Singh</Text>
          <Text className="mt-1 text-sm text-slate-500">priyesh@example.com</Text>
        </View>

        <View className="mt-4 flex-row gap-3">
          <View className="flex-1 rounded-2xl bg-emerald-100 p-4">
            <Text className="text-sm font-semibold text-emerald-700">Cart Items</Text>
            <Text className="mt-1 text-2xl font-black text-emerald-800">{cartCount}</Text>
          </View>

          <View className="flex-1 rounded-2xl bg-rose-100 p-4">
            <Text className="text-sm font-semibold text-rose-700">Wishlist</Text>
            <Text className="mt-1 text-2xl font-black text-rose-800">{wishlistCount}</Text>
          </View>
        </View>

        <View className="mt-4 rounded-2xl bg-white p-5">
          <Text className="text-base font-bold text-slate-900">Recent Orders</Text>
          <Text className="mt-2 text-sm text-slate-500">1. #14320 - Delivered</Text>
          <Text className="mt-1 text-sm text-slate-500">2. #14302 - In Transit</Text>
          <Text className="mt-1 text-sm text-slate-500">3. #14290 - Delivered</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
