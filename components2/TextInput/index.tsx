import React from 'react';
import {View, Text, TextInput, StyleSheet} from 'react-native';

interface CustomTextInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: 'default' | 'numeric';
  style?: any;
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  style,
}) => {
  const handleChange = (inputValue: string) => {
    if (keyboardType === 'numeric') {
      const numericValue = inputValue.replace(/[^0-9]/g, '');
      onChangeText(numericValue);
    } else {
      onChangeText(inputValue);
    }
  };

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={handleChange}
        keyboardType={keyboardType === 'numeric' ? 'numeric' : 'default'}
        style={styles.input}
        placeholderTextColor="#9ca3af"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 12,
  },
  input: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    backgroundColor: '#f9fafb',
    color: '#374151',
    fontSize: 16,
  },
});

export default TextInput;
