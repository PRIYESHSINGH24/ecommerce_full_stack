import { Image, Pressable, Text, View } from 'react-native';

import { Product } from '../types';

type ProductCardProps = {
  product: Product;
  onPress: () => void;
  onAddToCart: () => void;
  onToggleWishlist: () => void;
  isInWishlist: boolean;
};

export function ProductCard({
  product,
  onPress,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
}: ProductCardProps) {
  return (
    <View className="mb-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <Pressable onPress={onPress}>
        <Image source={{ uri: product.image }} className="h-44 w-full" />
        <View className="p-4">
          <Text className="text-xs font-semibold uppercase tracking-wider text-orange-500">
            {product.category}
          </Text>
          <Text className="mt-1 text-lg font-bold text-slate-800">{product.name}</Text>
          <Text className="mt-1 text-sm text-slate-500" numberOfLines={2}>
            {product.description}
          </Text>
          <View className="mt-3 flex-row items-center justify-between">
            <Text className="text-base font-bold text-emerald-600">${product.price.toFixed(2)}</Text>
            <Text className="text-sm text-slate-500">Rating {product.rating.toFixed(1)}</Text>
          </View>
        </View>
      </Pressable>

      <View className="flex-row gap-2 px-4 pb-4">
        <Pressable
          onPress={onAddToCart}
          className="flex-1 items-center rounded-xl bg-emerald-600 px-3 py-3"
        >
          <Text className="font-semibold text-white">Add to Cart</Text>
        </Pressable>
        <Pressable
          onPress={onToggleWishlist}
          className={`flex-1 items-center rounded-xl px-3 py-3 ${
            isInWishlist ? 'bg-rose-100' : 'bg-slate-200'
          }`}
        >
          <Text className={`font-semibold ${isInWishlist ? 'text-rose-600' : 'text-slate-700'}`}>
            {isInWishlist ? 'In Wishlist' : 'Add Wishlist'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
