// Minimal house + roof gable icon for IE Stamp Duty & HTB Calc.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function isHousePixel(nx, ny) {
  // Normalized coordinates [-0.5, 0.5]
  const absX = Math.abs(nx);
  // Roof outline
  const roofTop = -0.26;
  const roofEaveY = -0.02;
  const roofHalfW = 0.30;
  const slope = (roofEaveY - roofTop) / roofHalfW;
  const onRoof = ny >= roofTop && ny <= roofEaveY + 0.04 && absX <= roofHalfW &&
    Math.abs((ny - roofTop) - slope * absX) <= 0.055;
  // Walls
  const wallHalfW = 0.21;
  const wallTop = -0.01;
  const wallBot = 0.25;
  const inWallBox = absX <= wallHalfW && ny >= wallTop && ny <= wallBot;
  const onWallStroke = inWallBox && (absX >= wallHalfW - 0.052 || ny >= wallBot - 0.052);
  // Doorway cutout / bar
  const onDoor = absX <= 0.055 && ny >= 0.09 && ny <= wallBot - 0.05;
  return onRoof || onWallStroke || onDoor;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n - 0.5;
      const ny = (y + 0.5) / n - 0.5;
      const ink = isHousePixel(nx, ny);
      data.writeUIntBE(ink ? 0xf5f3ec : 0x1d5a42, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
