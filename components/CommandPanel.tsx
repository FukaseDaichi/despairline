"use client";

import { useDraggable } from "@dnd-kit/core";
import { CommandIcon } from "@/components/CommandIcon";
import type { Command, SlotId } from "@/types/command";

export type DragSourceData = {
  type: "palette" | "slot";
  commandId: string;
  fromSlotId?: SlotId;
};

type CommandPanelProps = {
  command: Command;
  placement?: "palette" | "slot";
  disabled?: boolean;
  isDragging?: boolean;
  isOverlay?: boolean;
};

type DraggableCommandPanelProps = CommandPanelProps & {
  slotId?: SlotId;
};

export function DraggableCommandPanel({
  command,
  placement = "palette",
  slotId,
  disabled = false
}: DraggableCommandPanelProps) {
  const dragData: DragSourceData = {
    type: placement,
    commandId: command.id,
    ...(slotId ? { fromSlotId: slotId } : {})
  };
  const draggableId = placement === "slot" && slotId ? `slot:${slotId}:${command.id}` : `palette:${command.id}`;
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: draggableId,
    data: dragData,
    disabled
  });
  const style = transform
    ? {
        transform: `translate3d(${Math.round(transform.x)}px, ${Math.round(transform.y)}px, 0)`
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={disabled ? "" : placement === "palette" ? "drag-touch-palette" : "drag-touch"}
      {...listeners}
      {...attributes}
    >
      <CommandPanel
        command={command}
        placement={placement}
        disabled={disabled}
        isDragging={isDragging}
      />
    </div>
  );
}

export function CommandPanel({
  command,
  placement = "palette",
  disabled = false,
  isDragging = false,
  isOverlay = false
}: CommandPanelProps) {
  const compact = placement === "slot";
  const disabledClass = disabled ? "opacity-45 grayscale" : "cursor-grab active:cursor-grabbing";
  const draggingClass = isDragging ? "opacity-20" : "";
  const overlayClass = isOverlay ? "scale-[1.02] shadow-2xl" : "";
  const iconSize = compact ? "md" : "sm";

  return (
    <article
      aria-label={`${command.name}: ${command.description}`}
      aria-disabled={disabled}
      className={[
        "relative min-w-0 overflow-hidden border-2 border-black bg-white text-black shadow-[4px_5px_0_rgb(0_0_0_/_0.16)] transition",
        "rounded-md",
        compact ? "flex h-full items-center gap-3 p-3 sm:gap-4 sm:p-4" : "grid min-h-32 grid-cols-[auto_1fr] gap-3 p-3",
        disabledClass,
        draggingClass,
        overlayClass
      ].join(" ")}
    >
      <div className="grid place-items-center self-start">
        <CommandIcon iconKey={command.iconKey} size={iconSize} />
        {command.variant === "kai" ? (
          <span className="command-font -mt-1 h-5 text-3xl font-black leading-none text-red-700 [-webkit-text-stroke:1px_white] drop-shadow-[1px_1px_0_#111]">
            改
          </span>
        ) : (
          <span className="h-5" aria-hidden="true" />
        )}
      </div>
      <div className="min-w-0">
        <h2
          className={[
            "command-font min-w-0 text-balance font-bold leading-tight",
            compact ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
          ].join(" ")}
        >
          {command.name}
        </h2>
        <p
          className={[
            "mt-1 min-w-0 text-pretty leading-snug",
            compact ? "line-clamp-2 text-base sm:text-xl" : "line-clamp-3 text-sm sm:text-base"
          ].join(" ")}
        >
          {command.description}
        </p>
        {disabled && placement === "palette" ? (
          <span className="mt-2 inline-flex rounded-sm bg-black px-2 py-1 text-xs font-bold text-white">
            配置中
          </span>
        ) : null}
      </div>
    </article>
  );
}
