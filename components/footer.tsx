import { StyleSheet, Text, View } from 'react-native';
import { useAppState } from '@/contexts/app-state';

export function Footer() {
  const { colors } = useAppState();

  return (
    <View style={[styles.wrapper, { borderTopColor: colors.border }]}>
      <Text style={[styles.text, { color: colors.mutedText }]}>© 2026 Midterm Lab Exam. React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 'auto',
    paddingVertical: 14,
    alignItems: 'center',
    borderTopWidth: 1,
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
  },
});
