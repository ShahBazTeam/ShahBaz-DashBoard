import { Shape } from "three";

/**
 * Eight-pointed girih star (the «شمسه» of Isfahan tilework), built procedurally
 * so no model files are downloaded.
 */
export function girihStarShape(outer = 1, inner = 0.62): Shape {
  const shape = new Shape();
  const points = 16;
  for (let i = 0; i < points; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (i / points) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}
