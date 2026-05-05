import type { Command } from "@/types/command";

const normalCommands: Command[] = [
  {
    id: "door",
    baseId: "door",
    name: "どこからでもドア",
    description: "地図に○をつけた部屋のドアをすべて開ける",
    iconKey: "door",
    variant: "normal"
  },
  {
    id: "collect",
    baseId: "collect",
    name: "ニャンボット",
    description: "指定した部屋の指定した物を取りに行く",
    iconKey: "collect",
    variant: "normal"
  },
  {
    id: "fan",
    baseId: "fan",
    name: "そよ風扇風機",
    description: "指定座標のそよ風扇風機をONにする",
    iconKey: "fan",
    variant: "normal"
  },
  {
    id: "carpet",
    baseId: "carpet",
    name: "でんげきカーペット",
    description: "指定座標のでんげきカーペットをONにする",
    iconKey: "carpet",
    variant: "normal"
  },
  {
    id: "gas",
    baseId: "gas",
    name: "すいみんガス噴射装置",
    description: "すいみんガス噴射装置をONにする",
    iconKey: "gas",
    variant: "normal"
  },
  {
    id: "sprinkler",
    baseId: "sprinkler",
    name: "べたべたスプリンクラー",
    description: "指定座標のべたべたスプリンクラーをONにする",
    iconKey: "sprinkler",
    variant: "normal"
  }
];

const kaiCommands: Command[] = normalCommands.map((command) => ({
  ...command,
  id: `${command.id}-kai`,
  variant: "kai"
}));

export const commands: Command[] = [...normalCommands, ...kaiCommands];
