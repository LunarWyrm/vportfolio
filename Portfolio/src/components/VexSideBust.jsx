import { forwardRef } from "react";
import VexSideBustSVG from "./VexSideBustSVG";

const VexSideBust = forwardRef(function VexSideBust(
  { irisLeft = { x: 0, y: 0 }, irisRight = { x: 0, y: 0 } },
  ref
) {
  return (
    <div style={{ width: 400, height: 450 }}>
      <VexSideBustSVG
        ref={ref}
        irisLeft={irisLeft}
        irisRight={irisRight}
      />
    </div>
  );
});

export default VexSideBust;