import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useTheme } from '../theme/ThemeContext';

const ShoppingList = ({ item, deleteItem }) => {
  const { theme } = useTheme();

  return (
    <View style={styles.itemContainer}>
      <View
        style={[
          styles.textContainer,
          { backgroundColor: theme.itemBackground },
        ]}
      >
        <Text style={[styles.title, { color: theme.text }]}>{item.text}</Text>
        <Text style={[styles.price, { color: theme.price }]}>
          ${item.price?.toFixed(2)}
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.deleteButton, { backgroundColor: theme.delete }]}
        onPress={deleteItem}
      >
        <Text style={styles.deletetext}>⊖</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ShoppingList;

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    marginTop: 20,
  },
  textContainer: {
    flex: 1,
    padding: 10,
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  price: {
    fontSize: 16,
    fontWeight: '500',
  },
  deleteButton: {
    marginLeft: 10,
    padding: 10,
    borderRadius: 5,
  },
  deletetext: {
    fontSize: 20,
    color: 'white',
  },
});
