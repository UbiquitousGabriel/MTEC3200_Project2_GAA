import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { RequestCard } from '@/components/RequestCard';
import { Body, Button, Card, Chip, EmptyState, ErrorBanner, IconButton, Screen, images } from '@/components/ui';
import { reportReasons } from '@/constants/report';
import { useApp } from '@/lib/store';

/** One request in full. Others can offer help or report it; the owner can mark it done or remove it. */
export default function RequestDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, currentUser, getUser, offerHelp, reportUser, markDone, deleteRequest } = useApp();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [reporting, setReporting] = useState(false);
  const [reason, setReason] = useState<string | null>(null);
  const [reported, setReported] = useState(false);
  if (!data || !currentUser) return null;

  const back = () => (router.canGoBack() ? router.back() : router.replace('/near-you'));
  const request = data.requests.find((r) => r.id === id);

  if (!request) {
    return (
      <Screen>
        <IconButton icon="arrow-back" label="Back" onPress={back} />
        <EmptyState image={images.buddyClipboard} title="This request is gone" body="The person who posted it removed it, or it was already finished." action={<Button label="See other requests" onPress={() => router.replace('/requests')} style={{ alignSelf: 'stretch' }} />} />
      </Screen>
    );
  }

  const mine = request.ownerId === currentUser.id;
  const myThread = data.threads.find((t) => t.requestId === request.id && (t.helperId === currentUser.id || t.askerId === currentUser.id));

  async function run(action: () => Promise<{ ok: true; value?: unknown } | { ok: false; error: string }>, after?: (value: unknown) => void) {
    setBusy(true);
    setError(null);
    const result = await action();
    setBusy(false);
    if (!result.ok) return setError(result.error);
    after?.(result.value);
  }

  return (
    <Screen>
      <IconButton icon="arrow-back" label="Back" onPress={back} />
      <RequestCard request={request} owner={getUser(request.ownerId)} />
      {error ? <ErrorBanner message={error} /> : null}

      {mine ? (
        <View style={{ gap: 10 }}>
          <Body muted>
            {request.status === 'open' && 'This is your request. It shows on the map until someone offers to help.'}
            {request.status === 'matched' && `${getUser(request.helperId ?? '')?.name ?? 'A neighbor'} offered to help.`}
            {request.status === 'done' && 'This request is done. Thank you for asking!'}
          </Body>
          {myThread ? <Button label="Open chat" variant="trust" icon="chatbubble-outline" onPress={() => router.push(`/chat/${myThread.id}`)} /> : null}
          {request.status === 'matched' ? <Button label="Mark done" variant="secondary" onPress={() => run(() => markDone(request.id))} loading={busy} /> : null}
          {request.status === 'open' ? <Button label="Remove request" variant="danger" icon="trash-outline" onPress={() => run(() => deleteRequest(request.id), back)} loading={busy} /> : null}
        </View>
      ) : reported ? (
        <Card>
          <Body bold>Thanks for telling us.</Body>
          <Body muted size={14}>You won&apos;t see requests or messages from {getUser(request.ownerId)?.name ?? 'this person'} anymore.</Body>
          <Button label="Back to requests" variant="secondary" onPress={() => router.replace('/requests')} />
        </Card>
      ) : (
        <View style={{ gap: 10 }}>
          {myThread ? (
            <Button label="Open chat" icon="chatbubble-outline" onPress={() => router.push(`/chat/${myThread.id}`)} />
          ) : request.status === 'open' ? (
            <>
              <Button label="I can help" icon="heart" onPress={() => run(() => offerHelp(request.id), (threadId) => router.replace(`/chat/${threadId as string}`))} loading={busy} />
              {/* Added after testing (T2): say where the conversation happens before they tap. */}
              <Body muted size={13}>This opens a private chat with {getUser(request.ownerId)?.name ?? 'them'}. Only the two of you can see it.</Body>
            </>
          ) : (
            <Body muted>Someone else is already helping with this one.</Body>
          )}
          {reporting ? (
            <Card>
              <Body bold>What&apos;s wrong with this request?</Body>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {reportReasons.map((r) => <Chip key={r} label={r} selected={reason === r} onPress={() => setReason(r)} />)}
              </View>
              <Body muted size={13}>Reporting also blocks this person for you.</Body>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Button label="Cancel" variant="secondary" onPress={() => setReporting(false)} style={{ flex: 1, minHeight: 46 }} />
                <Button label="Report" variant="danger" onPress={() => run(() => reportUser(request.ownerId, reason ?? '', request.id), () => setReported(true))} style={{ flex: 1, minHeight: 46 }} />
              </View>
            </Card>
          ) : (
            <Button label="Report this request" variant="danger" icon="flag-outline" onPress={() => setReporting(true)} />
          )}
        </View>
      )}
    </Screen>
  );
}
