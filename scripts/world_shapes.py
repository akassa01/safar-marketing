"""Makes lib/worldShapes.json from the app's CountryShapes.bin (Natural Earth, public domain).

    python3 scripts/world_shapes.py ../safar/Safar/Data/CountryShapes.bin

Each country is its folded names, an SVG path in a 1000 x 550 view, and a dot center when
the country is too small to see filled in. Same crop as the app's VisitedWorldPicture.
"""
import json
import struct
import sys

WIDTH, TOP, HEIGHT = 1000, 0.14, 550
STEP = 1.1  # Skip points closer than this, in view units.
SMALLEST = 12  # A country whose largest piece is smaller than this gets a dot.

data = open(sys.argv[1], "rb").read()
numbers = struct.unpack(f"<{len(data) // 2}H", data)
at = 0


def read():
    global at
    at += 1
    return numbers[at - 1]


def text():
    global at
    length = read()
    units = numbers[at : at + length]
    at += length
    return struct.pack(f"<{length}H", *units).decode("utf-16-le")


shapes = []
for _ in range(read()):
    names = [text() for _ in range(read())]
    text()  # Owner of a territory. The page colors by country name only.
    path, largest, center = "", 0, None
    for _ in range(read()):
        count = read()
        ring = [
            (numbers[at + 2 * i] / 65535 * WIDTH, (numbers[at + 2 * i + 1] / 65535 - TOP) * WIDTH)
            for i in range(count)
        ]
        at += 2 * count
        kept = []
        for x, y in ring:
            if not kept or max(abs(x - kept[-1][0]), abs(y - kept[-1][1])) >= STEP:
                kept.append((x, y))
        xs, ys = [x for x, _ in ring], [y for _, y in ring]
        size = max(max(xs) - min(xs), max(ys) - min(ys))
        if size > largest:
            largest, center = size, [round((max(xs) + min(xs)) / 2, 1), round((max(ys) + min(ys)) / 2, 1)]
        if len(kept) > 2 and size >= 2.5 and min(ys) < HEIGHT:
            path += "M" + "L".join(f"{round(x, 1):g} {round(y, 1):g}" for x, y in kept) + "Z"
    shape = {"names": names, "d": path}
    if largest < SMALLEST:
        shape["dot"] = center  # On the largest island.
    shapes.append(shape)

with open("lib/worldShapes.json", "w") as out:
    json.dump(shapes, out, ensure_ascii=False, separators=(",", ":"))
print(len(shapes), "countries")
