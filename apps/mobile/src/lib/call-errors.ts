import * as Effect from 'effect/Effect';
import * as Schema from 'effect/Schema';

/** A call into the native SSH module rejected. `cause` is the original uniffi
 *  `SshError`, which is what user-facing messages are derived from. */
export class SshCallError extends Schema.TaggedError<
  SshCallError,
  { readonly brand: unique symbol }
>()('SshCallError', { cause: Schema.Defect() }) {}

export const sshCall = <A>(call: () => Promise<A>) =>
  Effect.tryPromise({
    try: call,
    catch: (cause) => SshCallError.make({ cause }),
  });

/** A promise awaited by a UI handler (atom mutation, clipboard, file picker)
 *  rejected. */
export class UiActionError extends Schema.TaggedError<
  UiActionError,
  { readonly brand: unique symbol }
>()('UiActionError', { cause: Schema.Defect() }) {}

export const uiAction = <A>(action: () => Promise<A>) =>
  Effect.tryPromise({
    try: action,
    catch: (cause) => UiActionError.make({ cause }),
  });
