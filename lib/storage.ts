import {
  SLOT_IDS,
  type BoardData,
  type BoardInputState,
  type BoardState,
  type Command,
  type CommandVisibilityState
} from "@/types/command";

export const STORAGE_KEY = "despairline-command-board:v1";
export const GM_STORAGE_KEY = "despairline-command-board:gm:v1";

export function createEmptyBoardState(): BoardState {
  return {
    "slot-1": null,
    "slot-2": null,
    "slot-3": null,
    "slot-4": null
  };
}

export function createEmptyBoardInputs(): BoardInputState {
  return {
    "slot-1": {},
    "slot-2": {},
    "slot-3": {},
    "slot-4": {}
  };
}

function getSlotSource(value: unknown): unknown {
  if (value && typeof value === "object" && "slots" in value) {
    return (value as { slots?: unknown }).slots;
  }

  return value;
}

function getInputSource(value: unknown): unknown {
  if (value && typeof value === "object" && "inputs" in value) {
    return (value as { inputs?: unknown }).inputs;
  }

  return undefined;
}

export function normalizeBoardState(value: unknown, commands: Command[]): BoardState {
  const next = createEmptyBoardState();
  const slotSource = getSlotSource(value);

  if (!slotSource || typeof slotSource !== "object") {
    return next;
  }

  const commandIds = new Set(commands.map((command) => command.id));
  const usedCommandIds = new Set<string>();
  const source = slotSource as Partial<Record<string, unknown>>;

  for (const slotId of SLOT_IDS) {
    const commandId = source[slotId];

    if (
      typeof commandId === "string" &&
      commandIds.has(commandId) &&
      !usedCommandIds.has(commandId)
    ) {
      next[slotId] = commandId;
      usedCommandIds.add(commandId);
    }
  }

  return next;
}

export function normalizeBoardInputs(value: unknown): BoardInputState {
  const next = createEmptyBoardInputs();
  const inputSource = getInputSource(value);

  if (!inputSource || typeof inputSource !== "object") {
    return next;
  }

  const source = inputSource as Partial<Record<string, unknown>>;

  for (const slotId of SLOT_IDS) {
    const slotInputs = source[slotId];

    if (!slotInputs || typeof slotInputs !== "object") {
      continue;
    }

    const normalizedInputs: Record<string, string> = {};

    for (const [fieldId, fieldValue] of Object.entries(slotInputs)) {
      if (typeof fieldValue === "string") {
        normalizedInputs[fieldId] = fieldValue;
      }
    }

    next[slotId] = normalizedInputs;
  }

  return next;
}

export function loadBoardData(commands: Command[]): BoardData {
  if (typeof window === "undefined") {
    return {
      slots: createEmptyBoardState(),
      inputs: createEmptyBoardInputs()
    };
  }

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);

    if (!rawValue) {
      return {
        slots: createEmptyBoardState(),
        inputs: createEmptyBoardInputs()
      };
    }

    const parsedValue = JSON.parse(rawValue);

    return {
      slots: normalizeBoardState(parsedValue, commands),
      inputs: normalizeBoardInputs(parsedValue)
    };
  } catch {
    return {
      slots: createEmptyBoardState(),
      inputs: createEmptyBoardInputs()
    };
  }
}

export function saveBoardData(slots: BoardState, inputs: BoardInputState): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      slots,
      inputs
    })
  );
}

export function createDefaultCommandVisibility(commands: Command[]): CommandVisibilityState {
  return Object.fromEntries(commands.map((command) => [command.id, false]));
}

export function normalizeCommandVisibility(
  value: unknown,
  commands: Command[]
): CommandVisibilityState {
  const next = createDefaultCommandVisibility(commands);

  if (!value || typeof value !== "object") {
    return next;
  }

  const source = value as Partial<Record<string, unknown>>;

  for (const command of commands) {
    next[command.id] = source[command.id] === true;
  }

  return next;
}

export function loadCommandVisibility(commands: Command[]): CommandVisibilityState {
  if (typeof window === "undefined") {
    return createDefaultCommandVisibility(commands);
  }

  try {
    const rawValue = window.localStorage.getItem(GM_STORAGE_KEY);

    if (!rawValue) {
      return createDefaultCommandVisibility(commands);
    }

    return normalizeCommandVisibility(JSON.parse(rawValue), commands);
  } catch {
    return createDefaultCommandVisibility(commands);
  }
}

export function saveCommandVisibility(visibility: CommandVisibilityState): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(GM_STORAGE_KEY, JSON.stringify(visibility));
}

export function clearStoredBoardData(): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
  window.localStorage.removeItem(GM_STORAGE_KEY);
}
