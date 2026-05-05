"use client";

import { useDraggable, useDroppable } from "@dnd-kit/core";
import type { ReactNode } from "react";
import type { DragSourceData } from "@/components/CommandPanel";
import { PlacedCommandCard } from "@/components/PlacedCommandCard";
import type { Command, CommandInputValues, SlotId } from "@/types/command";

type CommandSlotProps = {
  slotId: SlotId;
  index: number;
  command: Command | null;
  inputValues: CommandInputValues;
  onInputChange: (slotId: SlotId, fieldId: string, value: string) => void;
};

type DraggableSlotCommandProps = {
  slotId: SlotId;
  command: Command;
  children: ReactNode;
};

function DraggableSlotCommand({ slotId, command, children }: DraggableSlotCommandProps) {
  const dragData: DragSourceData = {
    type: "slot",
    commandId: command.id,
    fromSlotId: slotId
  };
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `slot:${slotId}:${command.id}`,
    data: dragData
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
      className={["drag-touch h-full min-h-0", isDragging ? "opacity-20" : ""].join(" ")}
      {...listeners}
      {...attributes}
    >
      {children}
    </div>
  );
}

export function CommandSlot({
  slotId,
  index,
  command,
  inputValues,
  onInputChange
}: CommandSlotProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: slotId,
    data: {
      type: "slot",
      slotId
    }
  });

  return (
    <div className="grid min-h-0 grid-cols-[4.7rem_minmax(0,1fr)] items-center gap-3 md:grid-cols-[5.7rem_minmax(0,1fr)] lg:grid-cols-[6.6rem_minmax(0,1fr)] lg:gap-4">
      <div className="slot-label-shape command-font grid h-[68%] min-h-20 place-items-center bg-black pr-3 text-5xl leading-none text-white shadow-[3px_5px_0_rgb(0_0_0_/_0.22)] lg:text-6xl">
        {index}
      </div>
      <div
        ref={setNodeRef}
        aria-label={`${index}番スロット`}
        className={[
          "h-full min-h-0 rounded-md border-2 bg-white p-2 shadow-[0_8px_18px_rgb(0_0_0_/_0.28)] transition",
          isOver ? "border-black ring-4 ring-black/20" : "border-neutral-400"
        ].join(" ")}
      >
        {command ? (
          <DraggableSlotCommand command={command} slotId={slotId}>
            <PlacedCommandCard
              command={command}
              values={inputValues}
              onInputChange={(fieldId, value) => onInputChange(slotId, fieldId, value)}
            />
          </DraggableSlotCommand>
        ) : (
          <div className="grid h-full min-h-0 place-items-center rounded border-2 border-dashed border-neutral-300 text-sm font-bold text-neutral-400 sm:text-base">
            未配置
          </div>
        )}
      </div>
    </div>
  );
}
