"use client";

import { CommandIcon } from "@/components/CommandIcon";
import type { Command, CommandInputValues } from "@/types/command";

type PlacedCommandCardProps = {
  command: Command;
  values: CommandInputValues;
  onInputChange: (fieldId: string, value: string) => void;
};

type InlineInputProps = {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  className?: string;
  onInputChange: (fieldId: string, value: string) => void;
};

export function PlacedCommandCard({ command, values, onInputChange }: PlacedCommandCardProps) {
  return (
    <article className="grid h-full min-h-0 grid-cols-[4rem_minmax(0,1fr)] items-center gap-2 overflow-hidden rounded bg-neutral-100/80 p-1.5 lg:grid-cols-[4.5rem_minmax(0,1fr)] lg:p-2">
      <div className="grid min-h-0 place-items-center self-stretch">
        <CommandIcon iconKey={command.iconKey} size="md" />
        {command.variant === "kai" ? <KaiBadge /> : <span className="h-4 lg:h-5" aria-hidden="true" />}
      </div>

      <div className="command-font flex h-full min-h-0 items-center overflow-hidden rounded-r-full bg-white px-2 py-1 text-[clamp(0.78rem,1.05vw,1.05rem)] font-bold leading-tight text-black shadow-[inset_0_0_0_1px_rgb(0_0_0_/_0.08)] sm:px-3 lg:text-[clamp(0.9rem,1.15vw,1.18rem)]">
        <CommandSentence command={command} values={values} onInputChange={onInputChange} />
      </div>
    </article>
  );
}

function KaiBadge() {
  return (
    <span className="command-font -mt-1 h-5 text-2xl font-black leading-none text-red-700 [-webkit-text-stroke:1px_white] drop-shadow-[1px_1px_0_#111] lg:text-3xl">
      改
    </span>
  );
}

function CommandSentence({ command, values, onInputChange }: PlacedCommandCardProps) {
  switch (command.baseId) {
    case "door":
      return (
        <div className="w-full min-w-0 text-center text-[clamp(0.82rem,1.25vw,1.35rem)]">
          地図に○をつけた部屋のドアをすべて開ける
        </div>
      );
    case "collect":
      return (
        <div className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-x-1.5 gap-y-1">
          <InlineInput
            id="room"
            label="部屋名"
            value={values.room ?? ""}
            className="w-full"
            onInputChange={onInputChange}
          />
          <span className="pb-1">の</span>
          <InlineInput
            id="item"
            label="物の名前"
            value={values.item ?? ""}
            className="w-full"
            onInputChange={onInputChange}
          />
          <span className="col-span-3 text-center text-[clamp(0.78rem,1.1vw,1.08rem)]">を取りに行く</span>
        </div>
      );
    case "fan":
      return <CoordinateSentence values={values} label={`の${command.name}をONにする`} onInputChange={onInputChange} />;
    case "carpet":
      return <CoordinateSentence values={values} label={`の${command.name}をONにする`} onInputChange={onInputChange} />;
    case "sprinkler":
      return <CoordinateSentence values={values} label={`の${command.name}をONにする`} onInputChange={onInputChange} />;
    case "gas":
      return <div className="w-full min-w-0 text-center text-[clamp(0.9rem,1.35vw,1.45rem)]">{command.name}をONにする</div>;
  }
}

function CoordinateSentence({
  values,
  label,
  onInputChange
}: {
  values: CommandInputValues;
  label: string;
  onInputChange: (fieldId: string, value: string) => void;
}) {
  return (
    <div className="grid w-full min-w-0 grid-cols-[auto_auto] place-content-center items-center justify-center gap-x-2 gap-y-1">
      <span className="text-[clamp(0.82rem,1.1vw,1.05rem)]">座標</span>
      <CoordinateInput values={values} onInputChange={onInputChange} />
      <span className="col-span-2 min-w-0 text-center text-[clamp(0.78rem,1.05vw,1rem)] leading-tight">{label}</span>
    </div>
  );
}

function CoordinateInput({
  values,
  onInputChange
}: {
  values: CommandInputValues;
  onInputChange: (fieldId: string, value: string) => void;
}) {
  return (
    <div className="grid w-[clamp(6.5rem,13vw,8.75rem)] grid-cols-2 overflow-hidden border-2 border-black bg-white text-[0.55rem] sm:text-[0.62rem]">
      <div className="whitespace-nowrap border-r border-black bg-black px-1 py-0.5 text-center text-white">アルファベット</div>
      <div className="whitespace-nowrap bg-black px-1 py-0.5 text-center text-white">数字</div>
      <input
        aria-label="座標アルファベット"
        value={values.x ?? ""}
        maxLength={2}
        onPointerDown={(event) => event.stopPropagation()}
        onChange={(event) => onInputChange("x", event.target.value.toUpperCase())}
        className="h-7 min-w-0 border-r border-dashed border-black bg-white px-2 text-center text-base font-bold outline-none sm:h-8 sm:text-lg"
      />
      <input
        aria-label="座標数字"
        value={values.y ?? ""}
        inputMode="numeric"
        maxLength={2}
        onPointerDown={(event) => event.stopPropagation()}
        onChange={(event) => onInputChange("y", event.target.value)}
        className="h-7 min-w-0 bg-white px-2 text-center text-base font-bold outline-none sm:h-8 sm:text-lg"
      />
    </div>
  );
}

function InlineInput({
  id,
  label,
  value,
  placeholder,
  className = "w-48",
  onInputChange
}: InlineInputProps) {
  return (
    <label className={`grid min-w-0 overflow-hidden border-2 border-black bg-white text-[0.56rem] sm:text-[0.65rem] ${className}`}>
      <span className="whitespace-nowrap bg-black px-1 py-0.5 text-center text-white">{label}</span>
      <input
        aria-label={label}
        value={value}
        placeholder={placeholder}
        onPointerDown={(event) => event.stopPropagation()}
        onChange={(event) => onInputChange(id, event.target.value)}
        className="h-7 min-w-0 bg-white px-2 text-center text-base font-bold outline-none placeholder:text-neutral-300 sm:h-8 sm:text-lg"
      />
    </label>
  );
}
