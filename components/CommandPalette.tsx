"use client";

import { useDroppable } from "@dnd-kit/core";
import { DraggableCommandPanel } from "@/components/CommandPanel";
import type { Command } from "@/types/command";

export const REMOVE_ZONE_ID = "remove-zone";

type CommandPaletteProps = {
  commands: Command[];
  placedCommandIds: string[];
};

export function CommandPalette({ commands, placedCommandIds }: CommandPaletteProps) {
  const placed = new Set(placedCommandIds);
  const { isOver, setNodeRef } = useDroppable({
    id: REMOVE_ZONE_ID,
    data: {
      type: "remove"
    }
  });

  return (
    <section className="flex h-full min-h-0 flex-col rounded-md border-2 border-neutral-700 bg-neutral-200/80 p-3 shadow-[inset_0_0_28px_rgb(255_255_255_/_0.45)] lg:p-4">
      <div className="mb-3 flex shrink-0 flex-wrap items-center justify-between gap-3">
        <h2 className="command-font text-xl font-bold lg:text-3xl">コマンドパネル</h2>
        <div
          ref={setNodeRef}
          className={[
            "rounded-md border-2 px-3 py-1.5 text-sm font-bold transition lg:px-4 lg:py-2 lg:text-base",
            isOver ? "border-black bg-black text-white" : "border-neutral-500 bg-white/72 text-neutral-800"
          ].join(" ")}
        >
          外す
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
        {commands.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 pb-1">
            {commands.map((command) => (
              <DraggableCommandPanel
                key={command.id}
                command={command}
                placement="palette"
                disabled={placed.has(command.id)}
              />
            ))}
          </div>
        ) : (
          <div className="grid h-full min-h-40 place-items-center rounded-md border-2 border-dashed border-neutral-400 bg-white/55">
            <p className="command-font text-2xl font-bold text-neutral-500">未解放</p>
          </div>
        )}
      </div>
    </section>
  );
}
