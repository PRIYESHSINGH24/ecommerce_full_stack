import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';

import { useStore } from '../context/StoreContext';
import { products } from '../data/products';
import { ProductsStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<ProductsStackParamList, 'ProductDetails'>;

export function ProductDetailsScreen({ route }: Props) {
  const { productId } = route.params;
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-slate-50 px-6">
        <Text className="text-lg font-bold text-slate-800">Product not found</Text>
      </SafeAreaView>
    );
  }

  const wishlistActive = isInWishlist(product.id);

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <Image source={{ uri: product.image }} className="h-80 w-full" />

        <View className="px-4 pt-4">
          <Text className="text-xs font-semibold uppercase tracking-wider text-orange-500">
            {product.category}
          </Text>
          <Text className="mt-1 text-3xl font-black text-slate-900">{product.name}</Text>
          <Text className="mt-2 text-sm text-slate-600">{product.description}</Text>

          <View className="mt-4 rounded-2xl bg-white p-4">
            <Text className="text-sm text-slate-500">Price</Text>
            <Text className="text-2xl font-black text-emerald-600">${product.price.toFixed(2)}</Text>
            <Text className="mt-1 text-sm text-slate-500">Rating {product.rating.toFixed(1)} / 5</Text>
          </View>

          <Pressable
            onPress={() => addToCart(product)}
            className="mt-6 items-center rounded-2xl bg-emerald-600 px-4 py-4"
          >
            <Text className="text-base font-bold text-white">Add to Cart</Text>
          </Pressable>

          <Pressable
            onPress={() =>
              wishlistActive ? removeFromWishlist(product.id) : addToWishlist(product)
            }
            className={`mt-3 items-center rounded-2xl px-4 py-4 ${
              wishlistActive ? 'bg-rose-100' : 'bg-slate-200'
            }`}
          >
            <Text className={`text-base font-bold ${wishlistActive ? 'text-rose-600' : 'text-slate-700'}`}>
              {wishlistActive ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
