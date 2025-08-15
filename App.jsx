import React, { useState } from 'react';
import {
  SafeAreaView,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

import ShoppingList from './src/components/ShoppingList';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';

const MainApp = () => {
  const { theme, toggleTheme, isDarkMode } = useTheme();

  const [text, setText] = useState('');
  const [items, setItems] = useState([]);
  const [price, setPrice] = useState('');

  const handleAddItem = () => {
    if (text.trim() === '') return;
    setItems([
      ...items,
      { id: Date.now(), text, price: parseFloat(price) || 0 },
    ]);
    setText('');
    setPrice('');
  };

  const handleDeleteItem = id => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <SafeAreaView
      style={[styles.safecontainer, { backgroundColor: theme.background }]}
    >
      <View style={styles.container}>
        {/* Tema geçiş butonu */}
        <TouchableOpacity
          onPress={toggleTheme}
          style={[styles.toggleBtn, { backgroundColor: theme.secondary }]}
        >
          <Text style={{ color: 'white' }}>
            {isDarkMode ? '☀ Light Mode' : '🌙 Dark Mode'}
          </Text>
        </TouchableOpacity>

        <Text style={[styles.title, { color: theme.text }]}>Shopping List</Text>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="enter item"
            value={text}
            onChangeText={setText}
            style={[
              styles.input,
              {
                backgroundColor: theme.inputBackground,
                color: theme.text,
                borderColor: theme.border,
              },
            ]}
            placeholderTextColor={theme.text}
          />
          <TextInput
            placeholder="price"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
            style={[
              styles.inputprice,
              {
                backgroundColor: theme.inputBackground,
                color: theme.text,
                borderColor: theme.border,
              },
            ]}
            placeholderTextColor={theme.text}
          />
          <TouchableOpacity
            onPress={handleAddItem}
            style={[styles.addbtn, { backgroundColor: theme.secondary }]}
          >
            <Text style={styles.addbtnText}>✚</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <ShoppingList
              item={item}
              deleteItem={() => handleDeleteItem(item.id)}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  safecontainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  toggleBtn: {
    alignSelf: 'flex-end',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
  },
  input: {
    fontSize: 18,
    padding: 10,
    flex: 5,
    borderWidth: 1,
    borderRadius: 10,
  },
  inputprice: {
    fontSize: 18,
    padding: 10,
    flex: 1,
    marginLeft: 10,
    borderWidth: 1,
    borderRadius: 10,
  },
  addbtn: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    borderRadius: 40,
    width: 50,
  },
  addbtnText: {
    fontSize: 20,
    color: 'white',
  },
});
