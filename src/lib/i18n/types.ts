import type { pt } from "./pt";

type Mutable<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends readonly (infer U)[]
    ? Mutable<U>[]
    : T extends object
      ? { -readonly [K in keyof T]: Mutable<T[K]> }
      : T;

/** Shape shared by every language dictionary. */
export type Dict = Mutable<typeof pt>;
