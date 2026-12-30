// "A cash register, a laptop, a phone and a game controller in clay, side by side on a pale clay tray."
// One model per line of OFFERS in content/home.ts, in the same order.
export const meta = {
    size: [1320, 460],
    seconds: 1,
    light: 'studio',
    set: { backdrop: 0xffffff, size: 8, shadowSize: 5 },
    lens: { focus: 0.5, band: 0.6, blur: 0, vignette: 0, grain: 0 },
};

const DEEP = 0x0a6350;
const MINT = 0x35cfa9;
const CREAM = 0xfffbf4;
const YELLOW = 0xf4b73f;
const CORAL = 0xe9674c;
const TRAY = 0xd3ebe0;

export function build({ THREE, kit, scene, camera, aspect }) {
    const { sd, op, piece } = kit;
    const fit = (a) => kit.frame(camera, a, { target: [0, 0.66, 0.1], dir: [0, 0.42, 1], width: 8.35, height: 2.2, fov: 24 });
    fit(aspect);

    // A rounded block, centred on its own origin.
    const block = (hx, hy, hz, r, colour, opts = {}) =>
        piece(sd.box(0, 0, 0, hx, hy, hz, r), [-hx - 0.06, -hy - 0.06, -hz - 0.06, hx + 0.06, hy + 0.06, hz + 0.06], colour, {
            floor: null,
            dents: 1,
            lumps: 0.6,
            detail: 60,
            ...opts,
        });
    const place = (parent, mesh, x, y, z) => {
        mesh.position.set(x, y, z);
        parent.add(mesh);
        return mesh;
    };
    const stand = (x, z, turn) => {
        const group = new THREE.Group();
        group.position.set(x, 0, z);
        group.rotation.y = turn;
        scene.add(group);
        return group;
    };

    // The tray everything stands on, so the shadows have somewhere to land.
    place(scene, block(3.72, 0.1, 0.98, 0.1, TRAY, { seed: 2, detail: 32, dents: 5 }), 0, -0.1, 0.05);

    // 1. Business systems: a cash register.
    const till = stand(-2.72, 0, 0.3);
    place(till, block(0.72, 0.24, 0.56, 0.08, DEEP, { seed: 3, dents: 3 }), 0, 0.24, 0);
    place(till, block(0.6, 0.15, 0.03, 0.03, MINT, { seed: 4, dents: 0 }), 0, 0.23, 0.57);
    place(till, block(0.13, 0.035, 0.04, 0.03, CREAM, { seed: 5, dents: 0, detail: 90 }), 0, 0.23, 0.62);
    const pad = new THREE.Group();
    pad.position.set(0, 0.62, 0.02);
    pad.rotation.x = 0.55;
    till.add(pad);
    place(pad, block(0.64, 0.15, 0.44, 0.08, DEEP, { seed: 6 }), 0, 0, 0);
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 4; col++) {
            const colour = col === 3 ? [CORAL, YELLOW, MINT][row] : CREAM;
            const key = block(0.095, 0.05, 0.085, 0.04, colour, { seed: 10 + row * 4 + col, dents: 0, detail: 80 });
            place(pad, key, -0.4 + col * 0.267, 0.17, -0.25 + row * 0.25);
        }
    }
    place(till, block(0.08, 0.2, 0.07, 0.04, DEEP, { seed: 7, dents: 0 }), 0.1, 0.98, -0.36);
    const display = new THREE.Group();
    display.position.set(0.1, 1.3, -0.34);
    display.rotation.x = -0.12;
    till.add(display);
    place(display, block(0.46, 0.2, 0.09, 0.07, DEEP, { seed: 8 }), 0, 0, 0);
    place(display, block(0.37, 0.125, 0.03, 0.03, MINT, { seed: 9, dents: 0 }), 0, 0, 0.09);

    // 2. Websites: a laptop with a page open.
    const laptop = stand(-0.72, 0.05, 0.1);
    place(laptop, block(0.88, 0.06, 0.5, 0.05, DEEP, { seed: 30, dents: 2 }), 0, 0.06, 0.3);
    for (let row = 0; row < 3; row++) {
        const keys = Array.from({ length: 8 }, (_, i) => sd.box(-0.63 + i * 0.18, 0, 0, 0.066, 0.03, 0.05, 0.02));
        const line = piece(op.union(...keys), [-0.78, -0.06, -0.1, 0.78, 0.06, 0.1], CREAM, {
            seed: 31 + row,
            floor: null,
            dents: 0,
            lumps: 0.3,
            detail: 90,
        });
        place(laptop, line, 0, 0.135, 0.1 + row * 0.16);
    }
    const lid = new THREE.Group();
    lid.position.set(0, 0.1, -0.2);
    lid.rotation.x = -0.2;
    laptop.add(lid);
    place(lid, block(0.88, 0.6, 0.06, 0.06, DEEP, { seed: 35, dents: 2 }), 0, 0.6, 0);
    place(lid, block(0.78, 0.49, 0.03, 0.03, CREAM, { seed: 36, dents: 0 }), 0, 0.61, 0.06);
    place(lid, block(0.7, 0.06, 0.03, 0.03, MINT, { seed: 37, dents: 0, detail: 80 }), 0, 0.98, 0.1);
    place(lid, block(0.29, 0.25, 0.035, 0.05, YELLOW, { seed: 38, dents: 1 }), -0.38, 0.55, 0.1);
    [0.29, 0.29, 0.18].forEach((half, i) => {
        place(lid, block(half, 0.036, 0.03, 0.03, DEEP, { seed: 39 + i, dents: 0, detail: 90 }), 0.12 + half, 0.74 - i * 0.14, 0.1);
    });
    place(lid, block(0.15, 0.06, 0.035, 0.04, CORAL, { seed: 43, dents: 0, detail: 90 }), 0.27, 0.32, 0.1);

    // 3. Mobile apps: a phone full of app icons.
    const phone = stand(1.08, 0.05, -0.14);
    const face = new THREE.Group();
    face.rotation.x = -0.1;
    phone.add(face);
    place(face, block(0.46, 0.82, 0.09, 0.09, DEEP, { seed: 50, dents: 2 }), 0, 0.81, 0);
    place(face, block(0.38, 0.68, 0.03, 0.03, CREAM, { seed: 51, dents: 0 }), 0, 0.83, 0.085);
    const icons = [MINT, YELLOW, CORAL, DEEP, YELLOW, MINT];
    icons.forEach((colour, i) => {
        const icon = block(0.125, 0.125, 0.04, 0.05, colour, { seed: 52 + i, dents: 1, detail: 80 });
        place(face, icon, i % 2 ? 0.17 : -0.17, 1.29 - Math.floor(i / 2) * 0.36, 0.125);
    });
    place(face, block(0.17, 0.035, 0.03, 0.03, DEEP, { seed: 59, dents: 0, detail: 90 }), 0, 0.26, 0.12);

    // 4. Games: a controller leaning back on its grips.
    const games = stand(2.72, 0.12, -0.28);
    const pad2 = new THREE.Group();
    pad2.position.set(0, 0.62, 0);
    pad2.rotation.x = -0.3;
    games.add(pad2);
    const shell = op.blend(
        0.14,
        sd.box(0, 0.08, 0, 0.52, 0.3, 0.13, 0.13),
        sd.capsule([-0.55, 0.05, 0], [-0.68, -0.42, 0.04], 0.25, 0.17),
        sd.capsule([0.55, 0.05, 0], [0.68, -0.42, 0.04], 0.25, 0.17),
    );
    pad2.add(piece(shell, [-0.95, -0.68, -0.34, 0.95, 0.5, 0.34], YELLOW, { seed: 70, floor: null, dents: 3 }));
    const cross = op.union(sd.box(0, 0, 0, 0.17, 0.058, 0.05, 0.03), sd.box(0, 0, 0, 0.058, 0.17, 0.05, 0.03));
    place(
        pad2,
        piece(cross, [-0.22, -0.22, -0.1, 0.22, 0.22, 0.1], DEEP, { seed: 71, floor: null, dents: 0, lumps: 0.4, detail: 90 }),
        -0.45,
        0.14,
        0.24,
    );
    [
        [0, 0.12, CORAL],
        [0.13, 0, MINT],
        [0, -0.12, CREAM],
        [-0.13, 0, DEEP],
    ].forEach(([dx, dy, colour], i) => {
        const button = piece(sd.ellipsoid(0, 0, 0, 0.068, 0.068, 0.05), [-0.1, -0.1, -0.08, 0.1, 0.1, 0.08], colour, {
            seed: 72 + i,
            floor: null,
            dents: 0,
            lumps: 0.4,
            detail: 100,
        });
        place(pad2, button, 0.45 + dx, 0.14 + dy, 0.25);
    });
    for (const side of [-1, 1]) {
        const stick = piece(sd.ellipsoid(0, 0, 0, 0.11, 0.11, 0.09), [-0.15, -0.15, -0.13, 0.15, 0.15, 0.13], DEEP, {
            seed: 80 + side,
            floor: null,
            dents: 1,
            detail: 80,
        });
        place(pad2, stick, side * 0.19, -0.1, 0.17);
    }

    return { resize: fit, update() {} };
}
