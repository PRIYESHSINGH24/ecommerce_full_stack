import { Image, Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';

import { useStore } from '../context/StoreContext';

export function WishlistScreen() {
  const { wishlistItems, removeFromWishlist, addToCart } = useStore();

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 24 }}>
        <Text className="text-2xl font-black text-slate-900">Wishlist</Text>
        <Text className="mt-1 text-sm text-slate-500">Save your favorites for later.</Text>

        {wishlistItems.length === 0 ? (
          <View className="mt-10 rounded-2xl bg-white p-6">
            <Text className="text-base font-semibold text-slate-700">Your wishlist is empty.</Text>
            <Text className="mt-1 text-sm text-slate-500">
              Browse products and tap add to wishlist.
            </Text>
          </View>
        ) : (
          wishlistItems.map((item) => (
            <View
              key={item.id}
              className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <Image source={{ uri: item.image }} className="h-40 w-full" />
              <View className="p-4">
                <Text className="text-lg font-bold text-slate-900">{item.name}</Text>
                <Text className="mt-1 text-sm text-slate-500" numberOfLines={2}>
                  {item.description}
                </Text>
                <Text className="mt-2 text-base font-bold text-emerald-600">
                  ${item.price.toFixed(2)}
                </Text>

                <View className="mt-4 flex-row gap-2">
                  <Pressable
                    onPress={() => addToCart(item)}
                    className="flex-1 items-center rounded-xl bg-emerald-600 px-4 py-3"
                  >
                    <Text className="font-semibold text-white">Add to Cart</Text>
                  </Pressable>

                  <Pressable
                    onPress={() => removeFromWishlist(item.id)}
                    className="flex-1 items-center rounded-xl bg-rose-100 px-4 py-3"
                  >
                    <Text className="font-semibold text-rose-600">Remove</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
