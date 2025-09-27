import type { WebContainer } from '@webcontainer/api';
import type { Message } from 'ai';

type HelixDebug = {
  messages?: Message[];
  parsedMessages?: Message[];
  webcontainer?: WebContainer;
  setLogLevel?: (level: any) => void;
  chatInitialId?: string;
  sessionId?: string;
};

export function setHelixDebugProperty(key: keyof HelixDebug, value: HelixDebug[keyof HelixDebug]) {
  if (typeof window === 'undefined') {
    console.warn('setHelixDebugProperty called on server, ignoring');
    return;
  }
  (window as any).__HELIX_DEBUG = (window as any).__HELIX_DEBUG || {};
  (window as any).__HELIX_DEBUG[key] = value;
}
