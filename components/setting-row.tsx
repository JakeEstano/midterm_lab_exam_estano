import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { useAppState, type AppColors } from '@/contexts/app-state';

type SettingRowColors = Pick<AppColors, 'text' | 'mutedText' | 'border' | 'primary'>;

type SettingRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  label: string;
  valueText?: string;
  type?: 'switch' | 'link';
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
  onPress?: () => void;
  colorsOverride?: SettingRowColors;
};

export function SettingRow({
  icon,
  iconColor,
  label,
  valueText,
  type = 'link',
  switchValue,
  onSwitchChange,
  onPress,
  colorsOverride,
}: SettingRowProps) {
  const { colors: defaultColors } = useAppState();
  const colors = colorsOverride ?? {
    text: defaultColors.text,
    mutedText: defaultColors.mutedText,
    border: defaultColors.border,
    primary: defaultColors.primary,
  };

  const content = (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={styles.leftRow}>
        <View style={[styles.iconBubble, { backgroundColor: (iconColor ?? colors.primary) + '22' }]}>
          <Ionicons name={icon} size={18} color={iconColor ?? colors.primary} />
        </View>
        <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      </View>

      {type === 'switch' ? (
        <Switch
          value={Boolean(switchValue)}
          onValueChange={onSwitchChange}
          trackColor={{ false: '#B4C3DC', true: colors.primary }}
          thumbColor="#FFFFFF"
        />
      ) : (
        <View style={styles.rightRow}>
          {valueText ? <Text style={[styles.valueText, { color: colors.mutedText }]}>{valueText}</Text> : null}
          <Ionicons name="chevron-forward" size={18} color={colors.mutedText} />
        </View>
      )}
    </View>
  );

  if (onPress) {
    return <Pressable onPress={onPress}>{content}</Pressable>;
  }

  return content;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBubble: {
    width: 28,
    height: 28,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  valueText: {
    fontSize: 15,
    fontWeight: '500',
  },
});
