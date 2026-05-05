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

const svgSizeClass = {
  sm: "size-14",
  md: "size-16",
  lg: "size-[4.25rem] lg:size-24"
};

export function CommandIcon({ iconKey, size = "md" }: CommandIconProps) {
  return (
    <span className={`relative grid shrink-0 place-items-center text-black ${sizeClass[size]}`}>
      <IconShape iconKey={iconKey} size={size} />
    </span>
  );
}

function IconShape({ iconKey, size = "md" }: CommandIconProps) {
  switch (iconKey) {
    case "door":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true" className={svgSizeClass[size ?? "md"]} shapeRendering="crispEdges">
          <path d="M16 12h64v12H16zM22 24h12v48H22zM62 24h12v48H62zM16 72h64v12H16z" fill="#0a0506" stroke="#858585" strokeWidth="5" />
          <path d="M35 22h27v55H35z" fill="#fff" stroke="#0a0506" strokeWidth="5" />
          <path d="M49 48h6v11h-6z" fill="#0a0506" />
          <path d="M22 24h14v10H22zM60 24h14v10H60zM22 62h14v10H22zM60 62h14v10H60z" fill="#0a0506" />
        </svg>
      );
    case "collect":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true" className={svgSizeClass[size ?? "md"]} shapeRendering="crispEdges">
          <path d="M18 31h60v35H18z" fill="#080304" stroke="#858585" strokeWidth="5" />
          <path d="M24 16h12v17H24zM60 16h12v17H60z" fill="#fff" stroke="#858585" strokeWidth="5" />
          <path d="M25 33h14v13H25zM57 33h14v13H57z" fill="#fff" />
          <path d="M34 53h10v9H34zM52 53h10v9H52z" fill="#fff" />
          <path d="M24 67h48v14H24z" fill="#fff" stroke="#858585" strokeWidth="5" />
          <path d="M33 70h30v7H33z" fill="#080304" />
        </svg>
      );
    case "fan":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true" className={svgSizeClass[size ?? "md"]} shapeRendering="crispEdges">
          <path
            d="M54 9c17 4 25 15 19 27-5 10-19 8-25 20 15-6 28 1 28 13 0 13-16 19-34 10-15-8-18-24-7-33-15 1-27-7-23-20C16 12 36 10 54 9Z"
            fill="#fff"
            stroke="#858585"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path d="M20 45h52M25 62h37M33 29h33" stroke="#0a0506" strokeWidth="10" strokeLinecap="square" />
          <path d="M41 43h14v14H41z" fill="#858585" />
        </svg>
      );
    case "carpet":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true" className={svgSizeClass[size ?? "md"]} shapeRendering="crispEdges">
          <path d="M63 7 15 52h27L31 88l51-50H54z" fill="#fff" stroke="#858585" strokeWidth="7" strokeLinejoin="round" />
          <path d="M64 12 44 45h27L33 86l14-42H18z" fill="#080304" />
          <path d="M19 52h23l-3 12H19zM55 25h18l-8 13H48z" fill="#fff" />
        </svg>
      );
    case "gas":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true" className={svgSizeClass[size ?? "md"]} shapeRendering="crispEdges">
          <path
            d="M48 10c22 0 37 15 37 37S70 84 48 84 11 69 11 47 26 10 48 10Z"
            fill="#080304"
            stroke="#777"
            strokeWidth="6"
          />
          <path d="M23 42h13v8h9v8H23zM73 42H60v8h-9v8h22z" fill="#fff" />
          <path d="M17 27h7v7h-7zM72 65h7v7h-7z" fill="#080304" />
        </svg>
      );
    case "sprinkler":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true" className={svgSizeClass[size ?? "md"]} shapeRendering="crispEdges">
          <path d="M43 8h12v67H43zM24 31h49v13H24z" fill="#080304" stroke="#858585" strokeWidth="5" />
          <path d="M16 22h14v14H16zM66 22h14v14H66zM9 52h15v15H9zM72 52h15v15H72zM27 68h15v15H27zM56 68h15v15H56z" fill="#080304" stroke="#858585" strokeWidth="5" />
          <path d="M18 24h9v9h-9zM58 70h9v9h-9z" fill="#fff" />
        </svg>
      );
  }
}
