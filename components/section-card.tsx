import { StyleSheet, View, type ViewProps } from 'react-native';
import { useAppState } from '@/contexts/app-state';

type SectionCardProps = ViewProps;

export function SectionCard({ style, ...props }: SectionCardProps) {
  const { colors, isDarkMode } = useAppState();

  return (
    <View
      {...props}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          shadowColor: isDarkMode ? '#000000' : '#2462D0',
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
});
