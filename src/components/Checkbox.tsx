import { Pressable, StyleSheet, View } from 'react-native';
import { radius, space, useTheme } from '../theme';
import { Icon } from './Icon';
import { Check } from './icons/ongdal';
import { Text } from './Text';

const BOX = 18;

/**
 * Checkbox 1366:905 — 18 square, radius xs, 1.5 border. Off = bg/default + border/strong · On = bg/inverse (border too)
 * + `check` 14 fg/inverse. Row (1.2 Agreements): box → 8 → Caption fg/secondary, centred; the whole row is the target.
 */
export function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  const { color } = useTheme();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
      hitSlop={{ top: space[4], bottom: space[4] }}
      onPress={() => onChange(!checked)}
      style={styles.row}
    >
      <View
        style={[
          styles.box,
          checked
            ? { backgroundColor: color('bg/inverse'), borderColor: color('bg/inverse') }
            : { backgroundColor: color('bg/default'), borderColor: color('border/strong') },
        ]}
      >
        {checked ? <Icon icon={Check} size={14} color="fg/inverse" /> : null}
      </View>
      <Text variant="Caption" color="fg/secondary" style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[8] },
  box: { width: BOX, height: BOX, borderRadius: radius.xs, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  label: { flexShrink: 1 },
});
