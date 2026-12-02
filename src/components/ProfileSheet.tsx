import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

import { openInstagramProfile } from '../lib/share';
import { useAppStore } from '../store';
import { colors, fonts, radius } from '../theme';
import { Button } from './ui/Button';
import { Sheet } from './ui/Sheet';

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function ProfileSheet({ visible, onClose }: Props) {
  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title="Your signature"
      subtitle="Sign the stories you make with your Instagram handle."
    >
      {visible ? <ProfileBody onClose={onClose} /> : null}
    </Sheet>
  );
}

function ProfileBody({ onClose }: { onClose: () => void }) {
  const handle = useAppStore((state) => state.handle);
  const showHandle = useAppStore((state) => state.showHandle);
  const setHandle = useAppStore((state) => state.setHandle);
  const setShowHandle = useAppStore((state) => state.setShowHandle);

  const [draft, setDraft] = useState(handle);
  const [sign, setSign] = useState(showHandle);

  const clean = draft.replace(/^@+/, '').replace(/\s+/g, '').trim();
  const signature = clean ? `@${clean}` : 'no handle yet';

  const save = () => {
    setHandle(clean);
    setShowHandle(sign);
    onClose();
  };

  return (
    <View style={styles.body}>
      <View style={styles.field}>
        <Text style={styles.label}>INSTAGRAM HANDLE</Text>
        <View style={styles.inputRow}>
          <Text style={styles.at}>@</Text>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="yourhandle"
            placeholderTextColor={colors.lineDark}
            style={styles.input}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="username"
            returnKeyType="done"
            maxLength={40}
          />
        </View>
        <Text style={styles.preview}>Signs your stories as {signature}</Text>
      </View>

      <View style={styles.toggleRow}>
        <View style={styles.toggleText}>
          <Text style={styles.toggleTitle}>Show handle on stories</Text>
          <Text style={styles.toggleBody}>A small credit in the corner of every design.</Text>
        </View>
        <Switch
          value={sign}
          onValueChange={setSign}
          trackColor={{ false: colors.line, true: colors.ink }}
          thumbColor={colors.paper}
          ios_backgroundColor={colors.line}
        />
      </View>

      <View style={styles.note}>
        <View style={styles.noteHeader}>
          <Ionicons name="information-circle-outline" size={17} color={colors.inkSoft} />
          <Text style={styles.noteTitle}>A note about Instagram</Text>
        </View>
        <Text style={styles.noteBody}>
          Instagram does not let apps read personal profiles or post stories for you. ThatDay keeps
          your handle on this device, prints it on your designs, and hands the finished image to
          Instagram so you can tap to publish.
        </Text>
        <Pressable
          style={styles.openRow}
          onPress={() => openInstagramProfile(clean).catch(() => {})}
          accessibilityRole="link"
        >
          <Text style={styles.openText}>
            {clean ? `Open @${clean} in Instagram` : 'Open Instagram'}
          </Text>
          <Ionicons name="arrow-forward" size={14} color={colors.accent} />
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Button label="Save" icon="checkmark" onPress={save} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
  field: {
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    marginBottom: 14,
  },
  label: {
    fontFamily: fonts.mono,
    fontSize: 8,
    letterSpacing: 1.4,
    color: colors.muted,
    marginBottom: 6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    paddingBottom: 6,
  },
  at: {
    fontFamily: fonts.serifSemi,
    fontSize: 22,
    color: colors.accent,
    marginRight: 2,
  },
  input: {
    flex: 1,
    fontFamily: fonts.sansMedium,
    fontSize: 19,
    color: colors.ink,
    paddingVertical: 4,
  },
  preview: {
    fontFamily: fonts.sans,
    fontSize: 11.5,
    color: colors.muted,
    marginTop: 8,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 16,
    paddingVertical: 13,
    marginBottom: 14,
  },
  toggleText: {
    flex: 1,
  },
  toggleTitle: {
    fontFamily: fonts.sansSemi,
    fontSize: 14,
    color: colors.ink,
  },
  toggleBody: {
    fontFamily: fonts.sans,
    fontSize: 11.5,
    color: colors.muted,
    marginTop: 2,
    lineHeight: 16,
  },
  note: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: 16,
  },
  noteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  noteTitle: {
    fontFamily: fonts.sansSemi,
    fontSize: 12.5,
    color: colors.inkSoft,
  },
  noteBody: {
    fontFamily: fonts.sans,
    fontSize: 12,
    lineHeight: 18,
    color: colors.inkSoft,
  },
  openRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  openText: {
    fontFamily: fonts.sansSemi,
    fontSize: 12.5,
    color: colors.accent,
  },
  footer: {
    paddingTop: 14,
  },
});
