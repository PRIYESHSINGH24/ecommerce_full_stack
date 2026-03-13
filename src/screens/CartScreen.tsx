import { Alert, Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';

import { useStore } from '../context/StoreContext';

export function CartScreen() {
  const { cartItems, cartTotal, increaseQty, decreaseQty, removeFromCart, clearCart } = useStore();

  const handleCheckout = () => {
    Alert.alert('Order placed', 'Your checkout is successful.', [
      {
        text: 'OK',
        onPress: clearCart,
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 24 }}>
        <Text className="text-2xl font-black text-slate-900">Cart</Text>
        <Text className="mt-1 text-sm text-slate-500">Review your selected products.</Text>

        {cartItems.length === 0 ? (
          <View className="mt-10 rounded-2xl bg-white p-6">
            <Text className="text-base font-semibold text-slate-700">Your cart is empty.</Text>
            <Text className="mt-1 text-sm text-slate-500">Add items from the products section.</Text>
          </View>
        ) : (
          <>
            {cartItems.map((item) => (
              <View
                key={item.product.id}
                className="mt-4 rounded-2xl border border-slate-200 bg-white p-4"
              >
                <Text className="text-base font-bold text-slate-900">{item.product.name}</Text>
                <Text className="mt-1 text-sm text-slate-500">${item.product.price.toFixed(2)} each</Text>

                <View className="mt-4 flex-row items-center justify-between">
                  <View className="flex-row items-center gap-2">
                    <Pressable
                      onPress={() => decreaseQty(item.product.id)}
                      className="h-9 w-9 items-center justify-center rounded-lg bg-slate-200"
                    >
                      <Text className="text-lg font-bold text-slate-700">-</Text>
                    </Pressable>
                    <Text className="w-7 text-center text-base font-bold text-slate-900">
                      {item.quantity}
                    </Text>
                    <Pressable
                      onPress={() => increaseQty(item.product.id)}
                      className="h-9 w-9 items-center justify-center rounded-lg bg-slate-200"
                    >
                      <Text className="text-lg font-bold text-slate-700">+</Text>
                    </Pressable>
                  </View>

                  <Pressable onPress={() => removeFromCart(item.product.id)}>
                    <Text className="font-semibold text-rose-600">Remove</Text>
                  </Pressable>
                </View>
              </View>
            ))}

            <View className="mt-6 rounded-2xl bg-slate-900 p-5">
              <Text className="text-sm text-slate-300">Total</Text>
              <Text className="mt-1 text-3xl font-black text-white">${cartTotal.toFixed(2)}</Text>
              <Pressable
                onPress={handleCheckout}
                className="mt-4 items-center rounded-xl bg-emerald-500 py-3"
              >
                <Text className="font-bold text-slate-900">Checkout</Text>
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
