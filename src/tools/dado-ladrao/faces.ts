export type FaceId = "left" | "two" | "anyone" | "keep" | "right" | "again";

export type FaceIcon =
  | "arrow-left"
  | "two-people"
  | "any-person"
  | "no-swap"
  | "arrow-right"
  | "roll-again";

/** Degrees. */
export type Rotation = { x: number; y: number };

export type Face = {
  id: FaceId;
  text: string;
  icon: FaceIcon;
  /** The rotation of the cube that shows this face. */
  rotation: Rotation;
};

export const faces: Face[] = [
  {
    id: "left",
    text: "Troque com o da esquerda",
    icon: "arrow-left",
    rotation: { x: 0, y: 0 },
  },
  {
    id: "two",
    text: "Troque entre 2 participantes",
    icon: "two-people",
    rotation: { x: 0, y: 180 },
  },
  {
    id: "anyone",
    text: "Troque com qualquer um",
    icon: "any-person",
    rotation: { x: 0, y: -90 },
  },
  {
    id: "keep",
    text: "Não troque",
    icon: "no-swap",
    rotation: { x: 0, y: 90 },
  },
  {
    id: "right",
    text: "Troque com a sua direita",
    icon: "arrow-right",
    rotation: { x: -90, y: 0 },
  },
  {
    id: "again",
    text: "Jogue outra vez",
    icon: "roll-again",
    rotation: { x: 90, y: 0 },
  },
];
