import { router } from 'expo-router';
import { useState } from 'react';
import { Image, View } from 'react-native';

import { Body, Button, Chip, ErrorBanner, Field, Hand, Screen, Title, categoryArt, images } from '@/components/ui';
import { Colors } from '@/constants/theme';
import { useApp } from '@/lib/store';
import type { Category, When } from '@/lib/types';

const categories: Category[] = ['Errands', 'Moving', 'Tech', 'Pets', 'Rides', 'Other'];
const whens: When[] = ['Now', 'Today', 'This week'];

/** Ask for a hand: the form that creates a request (input → validate → save → shows on the map). */
export default function Ask() {
  const { createRequest, currentUser } = useApp();
  const [category, setCategory] = useState<Category | null>(null);
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [when, setWhen] = useState<When | null>('Today');
  const [area, setArea] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit() {
    setSaving(true);
    setError(null);
    const result = await createRequest({ title, details, category, when, area });
    setSaving(false);
    if (!result.ok) return setError(result.error);
    // Clear the form for next time, then show the new request.
    setCategory(null);
    setTitle('');
    setDetails('');
    setWhen('Today');
    setArea('');
    router.push(`/request/${result.value}`);
  }

  return (
    <Screen>
      <Title>Ask for a hand</Title>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.mint, borderRadius: 24, padding: 8 }}>
        <Image source={images.buddyClipboard} style={{ width: 72, height: 72 }} resizeMode="contain" accessibilityIgnoresInvertColors />
        <View style={{ flex: 1 }}>
          <Hand size={18}>No ask is too small. Your neighbors want to help!</Hand>
        </View>
      </View>

      <Body bold size={14}>What kind of help?</Body>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {categories.map((c) => (
          <Chip key={c} label={c} image={categoryArt[c]} selected={category === c} onPress={() => setCategory(c)} />
        ))}
      </View>

      <Field label="What do you need?" value={title} onChangeText={setTitle} placeholder="e.g. Carry groceries upstairs" maxLength={80} />
      <Field label="Details (optional)" value={details} onChangeText={setDetails} placeholder="Anything a helper should know" multiline maxLength={500} />

      <Body bold size={14}>When?</Body>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {whens.map((w) => (
          <Chip key={w} label={w} selected={when === w} onPress={() => setWhen(w)} />
        ))}
      </View>

      <Field label="General area (optional)" value={area} onChangeText={setArea} placeholder={`e.g. Near Fulton St (default: ${currentUser?.neighborhood ?? 'your neighborhood'})`} />
      <Body muted size={13}>Your pin goes near where you are now (or the area you type), blurred to about a block. Never put your exact address here; share it in chat once you trust the helper.</Body>

      {error ? <ErrorBanner message={error} /> : null}
      <Button label="Post request" onPress={submit} loading={saving} />
    </Screen>
  );
}
