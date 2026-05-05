"use client";

type GMConfirmDialogProps = {
  onCancel: () => void;
  onConfirm: () => void;
};

export function GMConfirmDialog({ onCancel, onConfirm }: GMConfirmDialogProps) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4">
      <section
        aria-label="GM確認"
        className="w-full max-w-md rounded-md border-2 border-black bg-white p-5 text-center shadow-2xl"
      >
        <h2 className="command-font text-3xl font-black">GMですか？</h2>
        <p className="mt-3 text-sm font-bold leading-relaxed text-neutral-700">
          GM専用設定です。プレイヤーに見せない状態で操作してください。
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border-2 border-black bg-white px-4 py-3 font-bold shadow-[2px_3px_0_rgb(0_0_0_/_0.18)] active:translate-y-px"
          >
            いいえ
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-md border-2 border-black bg-black px-4 py-3 font-bold text-white shadow-[2px_3px_0_rgb(0_0_0_/_0.18)] active:translate-y-px"
          >
            はい
          </button>
        </div>
      </section>
    </div>
  );
}
