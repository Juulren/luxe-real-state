'use client';

import { useEffect, useCallback, useRef } from 'react';

type SyncEventType = 'favorites_updated' | 'auth_state_changed';

interface SyncMessage {
  type: SyncEventType;
  payload?: any;
}

/**
 * Hook to synchronize state across multiple browser tabs using BroadcastChannel.
 * 
 * @param onMessage - Callback function to handle incoming sync messages.
 * @returns An object with a sendMessage function to broadcast updates.
 */
export function useTabSync(onMessage?: (type: SyncEventType, payload?: any) => void) {
  const channelRef = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    // Initialize BroadcastChannel
    const channel = new BroadcastChannel('luxe_estate_sync');
    channelRef.current = channel;

    const handleMessage = (event: MessageEvent<SyncMessage>) => {
      if (onMessage) {
        onMessage(event.data.type, event.data.payload);
      }
    };

    channel.addEventListener('message', handleMessage);

    return () => {
      channel.removeEventListener('message', handleMessage);
      channel.close();
    };
  }, [onMessage]);

  const sendMessage = useCallback((type: SyncEventType, payload?: any) => {
    if (channelRef.current) {
      channelRef.current.postMessage({ type, payload });
    }
  }, []);

  return { sendMessage };
}
