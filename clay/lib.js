// Colours and small helpers shared by every clay scene.
export const DEEP = 0x0a6350;
export const MINT = 0x35cfa9;
export const CREAM = 0xfffbf4;
export const YELLOW = 0xf4b73f;
export const CORAL = 0xe9674c;
export const BLUE = 0x4a9fe0;
export const BROWN = 0x8a5a3c;
export const TRAY = 0xd3ebe0;

/**
 * The kit shifts every surface a little on each frame. Holding it still lets WebP skip what did not move,
 * which makes the files much smaller. Visitors here are often on prepaid data.
 */
export const STEADY = { boil: 0 };

/** No paper, blur or grain: the pictures sit straight on the page. */
export const pageMeta = (size, seconds, set = 6) => ({
    size,
    seconds,
    fps: 12,
    light: 'studio',
    set: { backdrop: 0xffffff, size: set, shadowSize: set * 0.65 },
    lens: { focus: 0.5, band: 0.6, blur: 0, vignette: 0, grain: 0 },
});

export function tools({ THREE, kit }) {
    const { sd, op, piece } = kit;
    let seed = 100;
    const base = () => ({ floor: null, dents: 1, lumps: 0.6, detail: 60, seed: seed++, material: STEADY });
    const pad = (x, y, z) => [-x - 0.06, -y - 0.06, -z - 0.06, x + 0.06, y + 0.06, z + 0.06];
    const add = (parent, mesh, x = 0, y = 0, z = 0) => {
        mesh.position.set(x, y, z);
        parent.add(mesh);
        return mesh;
    };
    return {
        add,
        group: (parent, x = 0, y = 0, z = 0) => add(parent, new THREE.Group(), x, y, z),
        /** A rounded block, half sizes. */
        block: (hx, hy, hz, r, colour, opts = {}) => piece(sd.box(0, 0, 0, hx, hy, hz, r), pad(hx, hy, hz), colour, { ...base(), ...opts }),
        ball: (rx, ry, rz, colour, opts = {}) => piece(sd.ellipsoid(0, 0, 0, rx, ry, rz), pad(rx, ry, rz), colour, { ...base(), ...opts }),
        /** A puck facing the camera. */
        disc: (r, half, colour, opts = {}) =>
            piece(op.rotateX(sd.cylinder(0, 0, 0, r, half, Math.min(half, 0.05)), Math.PI / 2), pad(r, r, half), colour, { ...base(), ...opts }),
        /** A snake of clay along a path. */
        coil: (points, r0, r1, colour, opts = {}) => {
            const r = Math.max(r0, r1) + 0.06;
            const low = [0, 1, 2].map((i) => Math.min(...points.map((p) => p[i])) - r);
            const high = [0, 1, 2].map((i) => Math.max(...points.map((p) => p[i])) + r);
            return piece(sd.coil(points, r0, r1), [...low, ...high], colour, { ...base(), ...opts });
        },
        /** Any shape from kit.sd and kit.op. */
        shape: (f, bounds, colour, opts = {}) => piece(f, bounds, colour, { ...base(), ...opts }),
        eyes: (parent, x, y, z, gap, r) =>
            [-1, 1].map((side) => {
                const eye = kit.eye(r);
                eye.rotation.y = side * 0.12;
                return add(parent, eye, x + side * gap, y, z);
            }),
        smile: (parent, x, y, z, w, colour = 0x3a2a24) => {
            const points = Array.from({ length: 7 }, (_, i) => [((i - 3) / 3) * w, -Math.cos(((i - 3) / 3) * 1.4) * w * 0.6, 0]);
            return add(
                parent,
                piece(sd.coil(points, w * 0.17, w * 0.17), pad(w * 1.3, w, w * 0.3), colour, { ...base(), dents: 0, lumps: 0.2, detail: 130 }),
                x,
                y,
                z,
            );
        },
    };
}

export const TAU = Math.PI * 2;

/** One hop that starts at `start`, then rest. Returns { y, s } for position and squash. */
export const hopAt = (kit, t, start, dur = 0.6, height = 0.25) => {
    const q = t - start;
    return q >= 0 && q < dur ? kit.hop(q, dur, height) : { y: 0, s: 1 };
};

/** 0 to 1 and back, once, between `start` and `start + dur`. */
export const bump = (t, start, dur) => {
    const q = (t - start) / dur;
    return q > 0 && q < 1 ? Math.sin(q * Math.PI) : 0;
};
