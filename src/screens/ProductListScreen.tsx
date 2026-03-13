import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, SafeAreaView, Text, View } from 'react-native';

import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { products } from '../data/products';
import { ProductsStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<ProductsStackParamList, 'ProductList'>;

export function ProductListScreen({ navigation }: Props) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="px-4 pb-3 pt-2">
        <Text className="text-2xl font-black text-slate-900">Products</Text>
        <Text className="mt-1 text-sm text-slate-500">
          Explore trending items and tap a product for full details.
        </Text>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetails', { productId: item.id })}
            onAddToCart={() => addToCart(item)}
            onToggleWishlist={() =>
              isInWishlist(item.id) ? removeFromWishlist(item.id) : addToWishlist(item)
            }
            isInWishlist={isInWishlist(item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
}
