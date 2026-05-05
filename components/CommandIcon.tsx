import type { CommandBaseId } from "@/types/command";

type CommandIconProps = {
  iconKey: CommandBaseId;
  size?: "sm" | "md" | "lg";
};

const sizeClass = {
  sm: "size-14",
  md: "size-16",
  lg: "size-[4.25rem] lg:size-24"
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const iconSrcByKey: Record<CommandBaseId, string> = {
  door: `${basePath}/command-icons/door.png`,
  collect: `${basePath}/command-icons/collect.png`,
  fan: `${basePath}/command-icons/fan.png`,
  carpet: `${basePath}/command-icons/carpet.png`,
  gas: `${basePath}/command-icons/gas.png`,
  sprinkler: `${basePath}/command-icons/sprinkler.png`
};

export function CommandIcon({ iconKey, size = "md" }: CommandIconProps) {
  return (
    <span className={`relative grid shrink-0 place-items-center ${sizeClass[size]}`}>
      <img
        src={iconSrcByKey[iconKey]}
        width={256}
        height={256}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`${sizeClass[size]} select-none object-contain [image-rendering:pixelated]`}
      />
    </span>
  );
}
