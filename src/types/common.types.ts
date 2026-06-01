/** Identifier used by persisted API entities. */
export type EntityId = string;

/** Lifecycle state used by asynchronous application processes. */
export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

/** Generic label and value pair for selectable controls. */
export interface SelectOption<TValue extends string> {
  label: string;
  value: TValue;
}
