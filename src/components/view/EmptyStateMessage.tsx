import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';

interface EmptyStateMessageProps {
  title: string;
  description?: string;
  iconUri?: string;
}

export default function EmptyStateMessage({
  title,
  description,
  iconUri = 'https://cdn-icons-png.flaticon.com/512/3774/3774299.png', // 👨‍⚕️ Icon bác sĩ soi kính lúp
}: EmptyStateMessageProps) {
  return (
    <View style={styles.container}>
      <Image source={{uri: iconUri}} style={styles.icon} />
      <Text style={styles.title}>{title}</Text>
      {description ? (
        <Text style={styles.description}>{description}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
    paddingHorizontal: 24,
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    marginVertical: 20,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  icon: {
    width: 100,
    height: 100,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
});
