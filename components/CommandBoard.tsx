"use client";

import {
  closestCenter,
  DndContext,
  DragOverlay,
  type CollisionDetection,
  type DragEndEvent,
  type DragStartEvent,
  MouseSensor,
  pointerWithin,
  TouchSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";
import { useEffect, useMemo, useState } from "react";
import { CommandPanel, type DragSourceData } from "@/components/CommandPanel";
import { CommandPalette, REMOVE_ZONE_ID } from "@/components/CommandPalette";
import { CommandSlot } from "@/components/CommandSlot";
import { GMConfirmDialog } from "@/components/GMConfirmDialog";
import { GMSettingsModal } from "@/components/GMSettingsModal";
import {
  clearStoredBoardData,
  createDefaultCommandVisibility,
  createEmptyBoardInputs,
  createEmptyBoardState,
  loadBoardData,
  loadCommandVisibility,
  saveBoardData,
  saveCommandVisibility
} from "@/lib/storage";
import {
  isSlotId,
  SLOT_IDS,
  type BoardInputState,
  type BoardState,
  type Command,
  type CommandVisibilityState,
  type SlotId
} from "@/types/command";

type CommandBoardProps = {
  commands: Command[];
};

const collisionDetection: CollisionDetection = (args) => {
  const pointerCollisions = pointerWithin(args);
  return pointerCollisions.length > 0 ? pointerCollisions : closestCenter(args);
};

function isDragSourceData(value: unknown): value is DragSourceData {
  if (!value || typeof value !== "object") {
    return false;
  }

  const source = value as Partial<DragSourceData>;

  return (
    (source.type === "palette" || source.type === "slot") &&
    typeof source.commandId === "string" &&
    (source.fromSlotId === undefined || isSlotId(source.fromSlotId))
  );
}

function findSlotWithCommand(state: BoardState, commandId: string): SlotId | null {
  for (const slotId of SLOT_IDS) {
    if (state[slotId] === commandId) {
      return slotId;
    }
  }

  return null;
}

export function CommandBoard({ commands }: CommandBoardProps) {
  const commandById = useMemo(
    () => new Map(commands.map((command) => [command.id, command])),
    [commands]
  );
  const [boardState, setBoardState] = useState<BoardState>(() => createEmptyBoardState());
  const [boardInputs, setBoardInputs] = useState<BoardInputState>(() => createEmptyBoardInputs());
  const [commandVisibility, setCommandVisibility] = useState<CommandVisibilityState>(() =>
    createDefaultCommandVisibility(commands)
  );
  const [isRestored, setIsRestored] = useState(false);
  const [activeCommandId, setActiveCommandId] = useState<string | null>(null);
  const [, setSettingsTapCount] = useState(0);
  const [isGmPromptOpen, setIsGmPromptOpen] = useState(false);
  const [isGmSettingsOpen, setIsGmSettingsOpen] = useState(false);
  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 6
      }
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 80,
        tolerance: 8
      }
    })
  );

  useEffect(() => {
    const savedData = loadBoardData(commands);

    setBoardState(savedData.slots);
    setBoardInputs(savedData.inputs);
    setCommandVisibility(loadCommandVisibility(commands));
    setIsRestored(true);
  }, [commands]);

  useEffect(() => {
    if (isRestored) {
      saveBoardData(boardState, boardInputs);
      saveCommandVisibility(commandVisibility);
    }
  }, [boardInputs, boardState, commandVisibility, isRestored]);

  const placedCommandIds = SLOT_IDS.flatMap((slotId) => {
    const commandId = boardState[slotId];
    return commandId ? [commandId] : [];
  });
  const activeCommand = activeCommandId ? commandById.get(activeCommandId) : null;
  const visibleCommands = commands.filter((command) => commandVisibility[command.id] === true);

  function handleDragStart(event: DragStartEvent) {
    const data = event.active.data.current;

    if (isDragSourceData(data)) {
      setActiveCommandId(data.commandId);
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const data = event.active.data.current;
    const overId = event.over?.id;

    setActiveCommandId(null);

    if (!isDragSourceData(data) || !commandById.has(data.commandId)) {
      return;
    }

    if (overId === REMOVE_ZONE_ID) {
      if (data.type === "slot" && data.fromSlotId) {
        setBoardState((current) => ({
          ...current,
          [data.fromSlotId as SlotId]: null
        }));
        setBoardInputs((current) => ({
          ...current,
          [data.fromSlotId as SlotId]: {}
        }));
      }
      return;
    }

    if (!isSlotId(overId)) {
      return;
    }

    const targetSlotId = overId;

    if (data.type === "slot" && data.fromSlotId) {
      if (data.fromSlotId === targetSlotId) {
        return;
      }

      setBoardState((current) => ({
        ...current,
        [targetSlotId]: data.commandId,
        [data.fromSlotId as SlotId]: current[targetSlotId]
      }));
      setBoardInputs((current) => ({
        ...current,
        [targetSlotId]: current[data.fromSlotId as SlotId] ?? {},
        [data.fromSlotId as SlotId]: current[targetSlotId] ?? {}
      }));
      return;
    }

    setBoardState((current) => {
      const next = { ...current };
      const existingSlotId = findSlotWithCommand(next, data.commandId);

      if (existingSlotId) {
        next[existingSlotId] = null;
      }

      next[targetSlotId] = data.commandId;

      return next;
    });

    setBoardInputs((currentInputs) => {
      const existingSlotId = findSlotWithCommand(boardState, data.commandId);

      return {
        ...currentInputs,
        ...(existingSlotId ? { [existingSlotId]: {} } : {}),
        [targetSlotId]: {}
      };
    });
  }

  function handleReset() {
    setBoardState(createEmptyBoardState());
    setBoardInputs(createEmptyBoardInputs());
  }

  function handleSettingsTap() {
    setSettingsTapCount((current) => {
      const next = current + 1;

      if (next >= 5) {
        setIsGmPromptOpen(true);
        return 0;
      }

      return next;
    });
  }

  function handleOpenGmSettings() {
    setIsGmPromptOpen(false);
    setIsGmSettingsOpen(true);
  }

  function handleToggleCommand(commandId: string, visible: boolean) {
    setCommandVisibility((current) => ({
      ...current,
      [commandId]: visible
    }));
  }

  function handleShowAllCommands() {
    setCommandVisibility(Object.fromEntries(commands.map((command) => [command.id, true])));
  }

  function handleHideAllCommands() {
    setCommandVisibility(createDefaultCommandVisibility(commands));
  }

  function handleEmergencyReset() {
    const shouldReset = window.confirm(
      "盤面、入力内容、コマンド表示設定をすべてリセットします。実行しますか？"
    );

    if (!shouldReset) {
      return;
    }

    clearStoredBoardData();
    setBoardState(createEmptyBoardState());
    setBoardInputs(createEmptyBoardInputs());
    setCommandVisibility(createDefaultCommandVisibility(commands));
    setIsGmSettingsOpen(false);
  }

  function handleSlotInputChange(slotId: SlotId, fieldId: string, value: string) {
    setBoardInputs((current) => ({
      ...current,
      [slotId]: {
        ...current[slotId],
        [fieldId]: value
      }
    }));
  }

  return (
    <DndContext
      id="command-board-dnd"
      sensors={sensors}
      collisionDetection={collisionDetection}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveCommandId(null)}
    >
      <main className="h-[100dvh] overflow-hidden board-checker p-3 sm:p-4">
        <header className="relative mb-3 flex h-[4.75rem] shrink-0 items-center justify-center border-y border-white/55 bg-white/72 text-center shadow-[0_8px_30px_rgb(255_255_255_/_0.28)] lg:h-24">
          <div>
            <p className="text-[0.65rem] font-bold text-neutral-500 sm:text-xs">絶望ライン</p>
            <h1 className="command-font text-3xl font-black sm:text-4xl lg:text-6xl">コマンドボード</h1>
          </div>
          <button
            type="button"
            aria-label="設定"
            onClick={handleSettingsTap}
            className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border-2 border-black bg-white/85 text-black shadow-[2px_3px_0_rgb(0_0_0_/_0.18)] active:translate-y-[calc(-50%+1px)] lg:right-5 lg:size-12"
          >
            <SettingsIcon />
          </button>
        </header>

        <div className="grid h-[calc(100dvh-6.5rem)] min-h-0 grid-cols-[minmax(0,1fr)_14rem] gap-3 sm:grid-cols-[minmax(0,1fr)_16rem] lg:h-[calc(100dvh-8rem)] lg:grid-cols-[minmax(0,1fr)_minmax(22rem,28rem)]">
          <section className="min-h-0">
            <div className="flex h-full min-h-0 flex-col rounded-md border-2 border-neutral-700 bg-neutral-200/72 p-3 shadow-[inset_0_0_32px_rgb(255_255_255_/_0.45)] lg:p-4">
              <div className="mb-3 flex shrink-0 items-center justify-between gap-3">
                <h2 className="command-font text-xl font-bold lg:text-3xl">配置スロット</h2>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-md border-2 border-black bg-white px-3 py-1.5 text-sm font-bold text-black shadow-[2px_3px_0_rgb(0_0_0_/_0.18)] active:translate-y-px lg:px-4 lg:py-2 lg:text-base"
                >
                  全解除
                </button>
              </div>
              <div className="grid min-h-0 flex-1 grid-rows-4 gap-3 lg:gap-4">
                {SLOT_IDS.map((slotId, index) => (
                  <CommandSlot
                    key={slotId}
                    slotId={slotId}
                    index={index + 1}
                    command={boardState[slotId] ? commandById.get(boardState[slotId] as string) ?? null : null}
                    inputValues={boardInputs[slotId]}
                    onInputChange={handleSlotInputChange}
                  />
                ))}
              </div>
            </div>
          </section>

          <CommandPalette commands={visibleCommands} placedCommandIds={placedCommandIds} />
        </div>
      </main>

      <DragOverlay dropAnimation={null}>
        {activeCommand ? <CommandPanel command={activeCommand} isOverlay /> : null}
      </DragOverlay>

      {isGmPromptOpen ? (
        <GMConfirmDialog
          onCancel={() => setIsGmPromptOpen(false)}
          onConfirm={handleOpenGmSettings}
        />
      ) : null}

      {isGmSettingsOpen ? (
        <GMSettingsModal
          commands={commands}
          visibility={commandVisibility}
          onClose={() => setIsGmSettingsOpen(false)}
          onHideAll={handleHideAllCommands}
          onResetAll={handleEmergencyReset}
          onShowAll={handleShowAllCommands}
          onToggleCommand={handleToggleCommand}
        />
      ) : null}
    </DndContext>
  );
}

function SettingsIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-7" fill="none">
      <path
        d="M20 5h8l2 6 6-2 5 7-4 5 4 5-5 7-6-2-2 6h-8l-2-6-6 2-5-7 4-5-4-5 5-7 6 2 2-6Z"
        fill="white"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <circle cx="24" cy="24" r="7" fill="currentColor" />
    </svg>
  );
}
