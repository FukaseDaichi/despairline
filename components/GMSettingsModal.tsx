"use client";

import { CommandIcon } from "@/components/CommandIcon";
import type { Command, CommandVisibilityState } from "@/types/command";

type GMSettingsModalProps = {
  commands: Command[];
  visibility: CommandVisibilityState;
  onClose: () => void;
  onHideAll: () => void;
  onResetAll: () => void;
  onShowAll: () => void;
  onToggleCommand: (commandId: string, visible: boolean) => void;
};

export function GMSettingsModal({
  commands,
  visibility,
  onClose,
  onHideAll,
  onResetAll,
  onShowAll,
  onToggleCommand
}: GMSettingsModalProps) {
  const visibleCount = commands.filter((command) => visibility[command.id]).length;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4">
      <section
        aria-label="GM設定"
        className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-md border-2 border-black bg-neutral-100 shadow-2xl"
      >
        <header className="flex shrink-0 items-center justify-between gap-4 border-b-2 border-black bg-white px-4 py-3">
          <div>
            <h2 className="command-font text-2xl font-black">GM設定</h2>
            <p className="text-sm font-bold text-neutral-600">表示中 {visibleCount} / {commands.length}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border-2 border-black bg-white px-4 py-2 text-sm font-bold shadow-[2px_3px_0_rgb(0_0_0_/_0.18)] active:translate-y-px"
          >
            戻る
          </button>
        </header>

        <div className="flex shrink-0 flex-wrap gap-2 border-b border-neutral-400 bg-neutral-200 px-4 py-3">
          <button
            type="button"
            onClick={onShowAll}
            className="rounded-md border-2 border-black bg-white px-3 py-2 text-sm font-bold"
          >
            すべて表示
          </button>
          <button
            type="button"
            onClick={onHideAll}
            className="rounded-md border-2 border-black bg-white px-3 py-2 text-sm font-bold"
          >
            すべて非表示
          </button>
          <button
            type="button"
            onClick={onResetAll}
            className="ml-auto rounded-md border-2 border-red-900 bg-red-800 px-3 py-2 text-sm font-bold text-white"
          >
            全データリセット
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {commands.map((command) => {
              const checked = visibility[command.id] === true;

              return (
                <label
                  key={command.id}
                  className={[
                    "grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-3 rounded-md border-2 p-3 transition",
                    checked ? "border-black bg-white" : "border-neutral-400 bg-neutral-200 text-neutral-500"
                  ].join(" ")}
                >
                  <div className="grid place-items-center">
                    <CommandIcon iconKey={command.iconKey} size="sm" />
                    {command.variant === "kai" ? (
                      <span className="command-font -mt-1 h-5 text-3xl font-black leading-none text-red-700 [-webkit-text-stroke:1px_white] drop-shadow-[1px_1px_0_#111]">
                        改
                      </span>
                    ) : (
                      <span className="h-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="command-font text-xl font-bold leading-tight">{command.name}</p>
                    <p className="mt-1 line-clamp-2 text-sm font-bold leading-snug">{command.description}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(event) => onToggleCommand(command.id, event.target.checked)}
                    className="size-7 accent-black"
                  />
                </label>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
