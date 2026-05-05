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
    <article className="grid h-full min-h-0 overflow-hidden grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-2 rounded bg-neutral-100/80 p-1.5 lg:grid-cols-[6.75rem_minmax(0,1fr)] lg:gap-3 lg:p-2">
      <div className="grid min-h-0 place-items-center self-stretch">
        <CommandIcon iconKey={command.iconKey} size="lg" />
        {command.variant === "kai" ? <KaiBadge /> : <span className="h-5 lg:h-7" aria-hidden="true" />}
      </div>

      <div className="command-font flex h-full min-h-0 items-center overflow-hidden rounded-r-full bg-white px-2 text-[clamp(0.72rem,1.2vw,1.45rem)] font-bold leading-tight text-black shadow-[inset_0_0_0_1px_rgb(0_0_0_/_0.08)] lg:px-5 lg:text-[clamp(1.1rem,1.85vw,1.95rem)]">
        <CommandSentence command={command} values={values} onInputChange={onInputChange} />
      </div>
    </article>
  );
}

function KaiBadge() {
  return (
    <span className="command-font -mt-2 h-5 text-3xl font-black leading-none text-red-700 [-webkit-text-stroke:1px_white] drop-shadow-[1px_1px_0_#111] lg:h-7 lg:text-4xl">
      改
    </span>
  );
}

function CommandSentence({ command, values, onInputChange }: PlacedCommandCardProps) {
  switch (command.baseId) {
    case "door":
      return (
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0">
          <span>地図に</span>
          <InlineInput
            id="mark"
            label="○をつける部屋"
            value={values.mark ?? ""}
            className="w-[clamp(7rem,20vw,20rem)]"
            onInputChange={onInputChange}
          />
          <span>のドアをすべて開ける</span>
        </div>
      );
    case "collect":
      return (
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0">
          <InlineInput
            id="room"
            label="部屋名"
            value={values.room ?? ""}
            className="w-[clamp(5.5rem,11vw,11rem)]"
            onInputChange={onInputChange}
          />
          <span>の</span>
          <InlineInput
            id="item"
            label="物の名前"
            value={values.item ?? ""}
            className="w-[clamp(5.5rem,11vw,11rem)]"
            onInputChange={onInputChange}
          />
          <span>を取りに行く</span>
        </div>
      );
    case "fan":
      return <CoordinateSentence values={values} label={`の${command.name}をONにする`} onInputChange={onInputChange} />;
    case "carpet":
      return <CoordinateSentence values={values} label={`の${command.name}をONにする`} onInputChange={onInputChange} />;
    case "sprinkler":
      return <CoordinateSentence values={values} label={`の${command.name}をONにする`} onInputChange={onInputChange} />;
    case "gas":
      return <div className="min-w-0 text-center text-[clamp(0.95rem,1.8vw,2.25rem)]">{command.name}をONにする</div>;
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
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0">
      <span className="text-[clamp(0.9rem,1.55vw,2rem)]">座標</span>
      <CoordinateInput values={values} onInputChange={onInputChange} />
      <span>{label}</span>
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
    <div className="grid w-[clamp(7rem,13vw,12rem)] grid-cols-2 overflow-hidden border-2 border-black bg-white text-[0.55rem] lg:w-56 lg:text-sm">
      <div className="whitespace-nowrap border-r border-black bg-black px-1 py-0.5 text-center text-white">アルファベット</div>
      <div className="whitespace-nowrap bg-black px-1 py-0.5 text-center text-white">数字</div>
      <input
        aria-label="座標アルファベット"
        value={values.x ?? ""}
        maxLength={2}
        onPointerDown={(event) => event.stopPropagation()}
        onChange={(event) => onInputChange("x", event.target.value.toUpperCase())}
        className="h-7 min-w-0 border-r border-dashed border-black bg-white px-2 text-center text-base font-bold outline-none lg:h-11 lg:text-2xl"
      />
      <input
        aria-label="座標数字"
        value={values.y ?? ""}
        inputMode="numeric"
        maxLength={2}
        onPointerDown={(event) => event.stopPropagation()}
        onChange={(event) => onInputChange("y", event.target.value)}
        className="h-7 min-w-0 bg-white px-2 text-center text-base font-bold outline-none lg:h-11 lg:text-2xl"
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
    <label className={`grid overflow-hidden border-2 border-black bg-white text-[0.58rem] lg:text-sm ${className}`}>
      <span className="whitespace-nowrap bg-black px-2 py-0.5 text-center text-white">{label}</span>
      <input
        aria-label={label}
        value={value}
        placeholder={placeholder}
        onPointerDown={(event) => event.stopPropagation()}
        onChange={(event) => onInputChange(id, event.target.value)}
        className="h-7 min-w-0 bg-white px-2 text-center text-base font-bold outline-none placeholder:text-neutral-300 lg:h-11 lg:px-3 lg:text-2xl"
      />
    </label>
  );
}
