import React from 'react';
import {Text, StyleSheet} from 'react-native';

interface TitleProps {
  children: React.ReactNode;
  style?: any;
}

const Title: React.FC<TitleProps> = ({children, style}) => {
  return <Text style={[styles.title, style]}>{children}</Text>;
};

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 32,
    textAlign: 'left',
  },
});

export default Title;
