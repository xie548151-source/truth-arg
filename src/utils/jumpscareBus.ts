export interface JumpscarePayload {
  caption?: string;
  durationMs?: number;
}

type JumpscareListener = (payload: JumpscarePayload) => void;

const listeners = new Set<JumpscareListener>();

export function subscribeJumpscare(listener: JumpscareListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function triggerJumpscare(payload: JumpscarePayload = {}) {
  listeners.forEach((fn) => fn(payload));
}
