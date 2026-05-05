export const SLOT_IDS = ["slot-1", "slot-2", "slot-3", "slot-4"] as const;

export type SlotId = (typeof SLOT_IDS)[number];

export type CommandBaseId =
  | "door"
  | "collect"
  | "fan"
  | "carpet"
  | "gas"
  | "sprinkler";

export type CommandVariant = "normal" | "kai";

export type Command = {
  id: string;
  baseId: CommandBaseId;
  name: string;
  description: string;
  iconKey: CommandBaseId;
  variant: CommandVariant;
};

export type BoardState = Record<SlotId, string | null>;

export type CommandInputValues = Record<string, string>;

export type BoardInputState = Record<SlotId, CommandInputValues>;

export type BoardData = {
  slots: BoardState;
  inputs: BoardInputState;
};

export type CommandVisibilityState = Record<string, boolean>;

export function isSlotId(value: unknown): value is SlotId {
  return typeof value === "string" && SLOT_IDS.includes(value as SlotId);
}
