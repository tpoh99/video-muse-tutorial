import { MyComposition } from "./Composition";
import { CharacterSheetComposition } from "./ReferenceSheet";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <CharacterSheetComposition />
    </>
  );
};
