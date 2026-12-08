import { Image, View } from 'react-native';

import { timeAgo } from '@/lib/store';
import type { HelpRequest, User } from '@/lib/types';

import { Avatar, Body, Card, LabelPill, Tag, Title, categoryArt } from './ui';

/** One request: who asked, what they need, and when. Used on Requests and the request page. */
export function RequestCard({ request, owner, raised = true, compact = false }: { request: HelpRequest; owner?: User; raised?: boolean; compact?: boolean }) {
  return (
    <Card raised={raised} style={{ gap: 12, padding: compact ? 14 : 20 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Avatar name={owner?.name ?? '?'} id={request.ownerId} size={compact ? 42 : 54} />
        <View style={{ flex: 1 }}>
          <Body bold>{owner?.name ?? 'A neighbor'}</Body>
          <Body muted size={14}>{request.area} · posted {timeAgo(request.createdAt)}</Body>
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Image source={categoryArt[request.category]} style={{ width: compact ? 32 : 40, height: compact ? 32 : 40 }} resizeMode="contain" accessibilityIgnoresInvertColors />
        <LabelPill>{request.category}</LabelPill>
      </View>
      <Title size={compact ? 22 : 28}>{request.title}</Title>
      {!compact && request.details ? <Body muted>{request.details}</Body> : null}
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <Tag label={request.when} tone={request.when === 'This week' ? 'sun' : 'coral'} />
        <Tag label={request.area} tone="mint" />
      </View>
    </Card>
  );
}
