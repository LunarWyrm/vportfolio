import { useEffect, useRef, useState } from "react";

export default function VexEyes({ focusTarget, children }) {
  const svgRef = useRef(null);
  const [irisPos, setIrisPos] = useState({
    left: { x: 0, y: 0 },
    right: { x: 0, y: 0 }
  });

  useEffect(() => {
    if (!focusTarget) return;

    const svg = svgRef.current;
    if (!svg) return;

    const leftEye = svg.querySelector("#Iris_L");
    const rightEye = svg.querySelector("#Iris_R");
    if (!leftEye || !rightEye) return;

    const leftRect = leftEye.getBoundingClientRect();
    const rightRect = rightEye.getBoundingClientRect();

    const compute = (rect) => {
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const dx = focusTarget.x - cx;
      const dy = focusTarget.y - cy;

      const max = 6;
      const dist = Math.hypot(dx, dy);
      const scale = Math.min(max / dist, 1);

      return { x: dx * scale, y: dy * scale };
    };

    setIrisPos({
      left: compute(leftRect),
      right: compute(rightRect),
    });
  }, [focusTarget]);

  // Clone the child and inject iris props + ref
  const childWithProps = children
    ? { ...children, props: { ...children.props, irisLeft: irisPos.left, irisRight: irisPos.right, ref: svgRef } }
    : null;

  return childWithProps;
}