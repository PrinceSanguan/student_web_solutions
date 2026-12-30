// "One small clay model per app, each with its own two-second move."
// Pick the model with CLAY=<slug>, the slug used in content/home.ts.
import { BLUE, BROWN, bump, CORAL, CREAM, DEEP, hopAt, MINT, pageMeta, STEADY, TAU, tools, YELLOW } from './lib.js';

export const meta = pageMeta([224, 224], 2, 4);

const NOTE = 'M9 3 L20 1 V15 A3.6 3 0 1 1 17 12.3 V6.2 L12 7.2 V18 A3.6 3 0 1 1 9 15.3 Z';
const KNIGHT =
    'M4 22 H20 V19.5 H18.8 C19.6 13.5 19.4 8.5 15 5.2 L14.2 1.8 L11.2 4.4 C7.8 5.6 5.4 9 3.4 12.8 C2.8 14.6 4.2 16.4 6.2 15.6 L10.4 13.8 C10.2 16 6.6 17 6 19.5 H4 Z';

const MODELS = {
    // A singing microphone with notes flying off it.
    'kara-okay'(m, { kit, sd }) {
        const mic = m.group(m.root, -0.1, 0.1);
        m.add(mic, m.shape(sd.capsule([0, 0.12, 0], [0, 0.95, 0], 0.17, 0.27), [-0.4, -0.15, -0.4, 0.4, 1.3, 0.4], DEEP));
        m.add(mic, m.shape(sd.torus(0, 0, 0, 0.32, 0.09), [-0.5, -0.15, -0.5, 0.5, 0.15, 0.5], YELLOW), 0, 1.08, 0);
        m.add(mic, m.ball(0.46, 0.46, 0.44, MINT), 0, 1.46, 0);
        m.eyes(mic, 0, 1.53, 0.38, 0.17, 0.1);
        const mouth = m.add(mic, m.ball(0.12, 0.12, 0.06, 0x5a2620, { dents: 0 }), 0, 1.27, 0.4);
        const notes = [CORAL, YELLOW].map((colour, i) =>
            m.add(m.root, kit.logo(NOTE, colour, { size: 0.5, depth: 0.16, seed: i + 3, material: STEADY }), i ? 0.82 : -0.92, 0.9, 0.1),
        );
        return (t) => {
            mic.rotation.z = -0.14 + 0.16 * Math.sin((t / 2) * TAU);
            mouth.scale.set(1, 0.45 + 0.75 * Math.abs(Math.sin(t * Math.PI * 2)), 1);
            notes.forEach((note, i) => {
                const h = kit.hop(t + i * 0.5, 1, 0.45);
                note.position.y = 0.85 + h.y;
                note.rotation.z = 0.2 * Math.sin(t * Math.PI + i * 2);
            });
        };
    },
    // A radio that bounces to its own beat.
    'radio-okay'(m, { kit }) {
        const radio = m.group(m.root, 0, 0.1);
        m.add(radio, m.block(0.95, 0.52, 0.3, 0.14, DEEP, { dents: 3 }), 0, 0.55, 0);
        m.add(radio, m.disc(0.36, 0.05, CREAM), -0.45, 0.52, 0.32);
        const cone = m.add(radio, m.disc(0.24, 0.07, MINT), -0.45, 0.52, 0.35);
        m.add(radio, m.block(0.34, 0.13, 0.04, 0.04, CREAM, { dents: 0 }), 0.42, 0.75, 0.31);
        const needle = m.add(radio, m.block(0.035, 0.12, 0.04, 0.03, CORAL, { dents: 0, detail: 90 }), 0.42, 0.75, 0.35);
        const dial = m.group(radio, 0.42, 0.34, 0.34);
        m.add(dial, m.disc(0.16, 0.06, YELLOW));
        m.add(dial, m.block(0.03, 0.06, 0.03, 0.02, DEEP, { dents: 0, detail: 100 }), 0, 0.07, 0.06);
        const antenna = m.group(radio, 0.7, 1.02, -0.05);
        m.add(
            antenna,
            m.coil(
                [
                    [0, 0, 0],
                    [0.12, 0.4, 0],
                    [0.22, 0.72, 0],
                ],
                0.05,
                0.04,
                YELLOW,
                { detail: 80 },
            ),
        );
        m.add(antenna, m.ball(0.1, 0.1, 0.1, CORAL), 0.23, 0.78, 0);
        return (t) => {
            const beat = Math.abs(Math.sin(t * Math.PI * 2));
            kit.squash(radio, 1 + 0.07 * beat);
            cone.scale.setScalar(0.88 + 0.26 * beat);
            needle.position.x = 0.42 + 0.22 * Math.sin((t / 2) * TAU);
            dial.rotation.z = -1.1 * Math.sin((t / 2) * TAU);
            antenna.rotation.z = 0.16 * Math.sin(t * TAU);
        };
    },
    // A chess knight that jumps and turns.
    'biyaherong-chess-coach'(m, { kit, sd, op }) {
        const horse = m.group(m.root, 0, 0.05);
        const foot = op.blend(0.05, sd.cylinder(0, 0.1, 0, 0.6, 0.1, 0.08), sd.cylinder(0, 0.27, 0, 0.46, 0.1, 0.08));
        m.add(horse, m.shape(foot, [-0.7, -0.05, -0.7, 0.7, 0.45, 0.7], DEEP));
        m.add(horse, kit.logo(KNIGHT, BLUE, { size: 1.42, depth: 0.42, round: 0.13, seed: 6, material: STEADY }), 0, 0.32, 0);
        for (const side of [-1, 1]) m.add(horse, kit.eye(0.075), -0.06, 1.34, side * 0.2).rotation.y = side > 0 ? -0.2 : Math.PI;
        return (t) => {
            const h = kit.hop(t, 1, 0.22);
            horse.position.y = 0.05 + h.y;
            kit.squash(horse, 1 + (h.s - 1) * 0.5);
            horse.scale.multiplyScalar(0.92);
            horse.rotation.y = 0.2 + 0.5 * Math.sin((t / 2) * TAU);
        };
    },
    // A sheet of paper that signs itself.
    'pdf-okay'(m, { kit }) {
        const sheet = m.group(m.root, 0, 0.1);
        m.add(sheet, m.block(0.68, 0.88, 0.08, 0.07, CREAM, { dents: 3 }), 0, 0.88, 0);
        m.add(sheet, m.block(0.68, 0.2, 0.1, 0.06, CORAL), 0, 1.5, 0.03);
        const word = kit.text('PDF', CREAM, { size: 0.24, weight: 0.13, seed: 3, detail: 110, material: STEADY });
        m.add(sheet, word, 0, 1.38, 0.14);
        m.eyes(sheet, 0, 1.06, 0.1, 0.19, 0.1);
        m.smile(sheet, 0, 0.87, 0.11, 0.12);
        const ink = Array.from({ length: 7 }, (_, i) =>
            m.add(sheet, m.ball(0.075, 0.05, 0.04, DEEP, { dents: 0, detail: 100 }), -0.4 + i * 0.13, 0.4 + (i % 2 ? 0.07 : -0.03), 0.1),
        );
        const pen = m.group(sheet, 0, 0, 0.16);
        pen.rotation.z = -0.5;
        m.add(
            pen,
            m.coil(
                [
                    [0, 0.1, 0],
                    [0, 0.62, 0],
                ],
                0.085,
                0.085,
                YELLOW,
                { detail: 80 },
            ),
        );
        m.add(
            pen,
            m.coil(
                [
                    [0, 0, 0],
                    [0, 0.12, 0],
                ],
                0.03,
                0.08,
                DEEP,
                { detail: 100 },
            ),
        );
        return (t) => {
            const q = Math.min(1, Math.max(0, (t - 0.25) / 1.1));
            ink.forEach((dot, i) => (dot.visible = t > 0.2 && t < 1.9 && q * 6.2 >= i));
            pen.position.set(-0.4 + q * 0.8, 0.42 + 0.06 * Math.sin(q * 20) + bump(t, 1.4, 0.6) * 0.25, 0.18);
            sheet.rotation.z = 0.05 * Math.sin((t / 2) * TAU);
        };
    },
    // Headphones nodding along to a note.
    'kinig-okay'(m, { kit }) {
        const phones = m.group(m.root, 0, 0.1);
        const arc = Array.from({ length: 15 }, (_, i) => [Math.cos((i / 14) * Math.PI) * 0.78, 0.75 + Math.sin((i / 14) * Math.PI) * 0.88, 0]);
        m.add(phones, m.coil(arc, 0.13, 0.13, DEEP));
        const cups = [-1, 1].map((side) => {
            const cup = m.group(phones, side * 0.76, 0.6, 0);
            m.add(cup, m.block(0.2, 0.36, 0.3, 0.16, YELLOW), 0, 0, 0);
            m.add(cup, m.block(0.1, 0.27, 0.23, 0.09, CORAL), -side * 0.2, 0, 0);
            return cup;
        });
        const note = m.add(phones, kit.logo(NOTE, MINT, { size: 0.72, depth: 0.22, seed: 4, material: STEADY }), 0, 0.3, 0);
        return (t) => {
            const h = kit.hop(t, 0.5, 0.2);
            note.position.y = 0.28 + h.y;
            kit.squash(note, h.s);
            note.rotation.z = 0.18 * Math.sin(t * TAU);
            phones.rotation.z = 0.12 * Math.sin((t / 2) * TAU);
            cups.forEach((cup) => cup.scale.setScalar(1 + 0.1 * Math.abs(Math.sin(t * TAU))));
        };
    },
    // A sari-sari store with goods hopping on the counter.
    'pos-okay'(m, { kit }) {
        const store = m.group(m.root, 0, 0.05);
        m.add(store, m.block(0.88, 0.36, 0.4, 0.07, YELLOW, { dents: 3 }), 0, 0.36, 0);
        m.add(store, m.block(0.86, 0.5, 0.06, 0.05, BROWN), 0, 1.0, -0.3);
        m.add(store, m.block(0.96, 0.06, 0.48, 0.05, CREAM), 0, 0.76, 0.04);
        for (const side of [-1, 1]) m.add(store, m.block(0.065, 0.42, 0.065, 0.05, BROWN), side * 0.82, 1.18, 0.25);
        const awning = m.group(store, 0, 1.68, 0.05);
        awning.rotation.x = 0.5;
        for (let i = 0; i < 6; i++) m.add(awning, m.block(0.17, 0.08, 0.46, 0.07, i % 2 ? CREAM : CORAL), -0.85 + i * 0.34, 0, 0);
        const goods = [
            m.add(store, m.block(0.13, 0.17, 0.12, 0.08, MINT), -0.48, 0.98, 0.15),
            m.add(store, m.ball(0.17, 0.17, 0.16, CORAL), 0, 0.98, 0.15),
            m.add(store, m.block(0.11, 0.2, 0.11, 0.09, BLUE), 0.46, 1.0, 0.15),
        ];
        const home = goods.map((g) => g.position.y);
        return (t) => {
            goods.forEach((g, i) => {
                const h = hopAt(kit, t, 0.2 + i * 0.35, 0.6, 0.24);
                g.position.y = home[i] + h.y;
                kit.squash(g, h.s);
            });
            awning.rotation.x = 0.5 + 0.06 * Math.sin(t * TAU);
            store.rotation.y = 0.16 * Math.sin((t / 2) * TAU);
        };
    },
    // An answer sheet that gets a big check.
    tsekmo(m, { op, sd }) {
        const sheet = m.group(m.root, 0, 0.1);
        m.add(sheet, m.block(0.72, 0.9, 0.08, 0.07, CREAM, { dents: 3 }), 0, 0.9, 0);
        m.add(sheet, m.block(0.72, 0.13, 0.1, 0.06, DEEP), 0, 1.66, 0.02);
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                const filled = col === [1, 3, 0, 2][row];
                m.add(sheet, m.disc(0.1, 0.035, filled ? DEEP : 0xcfe3da, { dents: 0, detail: 80 }), -0.45 + col * 0.3, 1.34 - row * 0.31, 0.09);
            }
        }
        const tick = op.blend(0.05, sd.capsule([-0.36, 0.02, 0], [-0.08, -0.28, 0], 0.13), sd.capsule([-0.08, -0.28, 0], [0.48, 0.46, 0], 0.13));
        const check = m.add(sheet, m.shape(tick, [-0.6, -0.5, -0.2, 0.7, 0.7, 0.2], CORAL), 0.2, 0.75, 0.28);
        return (t) => {
            const q = Math.min(1, Math.max(0, (t - 0.3) / 0.35));
            const out = Math.min(1, Math.max(0, (t - 1.75) / 0.2));
            check.visible = q > 0 && out < 1;
            check.scale.setScalar(Math.max(0.01, (1 + 1.1 * (1 - q)) * (1 - out)));
            check.rotation.z = 0.5 * (1 - q);
            sheet.rotation.z = -0.1 * bump(t, 0.6, 0.5);
            sheet.scale.y = 1 - 0.09 * bump(t, 0.6, 0.35);
        };
    },
    // A ship riding the waves.
    'seaman-okay'(m, { op, sd }) {
        const ship = m.group(m.root, 0, 0.5);
        const hull = op.blend(
            0.08,
            sd.box(0, 0.02, 0, 0.56, 0.2, 0.26, 0.12),
            sd.capsule([0.5, 0.12, 0], [0.86, 0.24, 0], 0.17, 0.08),
            sd.capsule([-0.5, 0.1, 0], [-0.76, 0.2, 0], 0.17, 0.1),
        );
        m.add(ship, m.shape(hull, [-1, -0.3, -0.4, 1.05, 0.45, 0.4], CORAL));
        m.add(ship, m.block(0.42, 0.2, 0.2, 0.07, CREAM), -0.1, 0.38, 0);
        m.add(ship, m.block(0.24, 0.14, 0.17, 0.06, CREAM), -0.18, 0.68, 0);
        for (const x of [-0.34, -0.1, 0.14]) m.add(ship, m.disc(0.075, 0.04, BLUE, { dents: 0, detail: 90 }), x, 0.38, 0.2);
        m.add(ship, m.block(0.1, 0.2, 0.1, 0.06, YELLOW), -0.2, 0.96, 0);
        const smoke = [0, 1, 2].map(() => m.add(m.root, m.ball(0.12, 0.1, 0.1, 0xe4e8e6, { dents: 0 })));
        const wave = (colour, shift) =>
            m.coil(
                Array.from({ length: 17 }, (_, i) => [-0.96 + i * 0.12, 0.09 * Math.sin((i / 8) * TAU + shift), 0]),
                0.17,
                0.17,
                colour,
            );
        const back = m.add(m.root, wave(DEEP, 1.6), 0, 0.42, -0.25);
        const front = m.add(m.root, wave(BLUE, 0), 0, 0.26, 0.34);
        return (t) => {
            const a = (t / 2) * TAU;
            ship.position.y = 0.52 + 0.07 * Math.sin(a * 2);
            ship.rotation.z = 0.13 * Math.sin(a);
            front.position.x = 0.1 * Math.sin(a);
            back.position.x = -0.1 * Math.sin(a);
            front.position.y = 0.26 + 0.04 * Math.sin(a * 2 + 1);
            smoke.forEach((puff, i) => {
                const q = (t / 2 + i / 3) % 1;
                puff.position.set(-0.22 - q * 0.45, 1.68 + q * 0.42, 0);
                puff.scale.setScalar(0.35 + 0.95 * Math.sin(q * Math.PI));
            });
        };
    },
    // A camera that flashes and prints a photo strip.
    'ngiti-mo'(m) {
        const strip = m.group(m.root, 0, 0.62, -0.12);
        m.add(strip, m.block(0.25, 0.58, 0.05, 0.04, CREAM));
        [CORAL, MINT, YELLOW].forEach((colour, i) => m.add(strip, m.block(0.18, 0.14, 0.04, 0.03, colour, { dents: 0 }), 0, 0.36 - i * 0.36, 0.05));
        const camera = m.group(m.root, 0, 0.85);
        m.add(camera, m.block(0.88, 0.5, 0.28, 0.14, BLUE, { dents: 3 }), 0, 0.42, 0);
        m.add(camera, m.block(0.28, 0.12, 0.2, 0.06, DEEP), 0, 0.98, 0);
        const button = m.add(camera, m.block(0.14, 0.07, 0.12, 0.05, CORAL), -0.58, 0.97, 0);
        const lens = m.group(camera, 0, 0.42, 0.3);
        m.add(lens, m.disc(0.38, 0.1, CREAM));
        m.add(lens, m.disc(0.28, 0.1, DEEP), 0, 0, 0.06);
        m.add(lens, m.ball(0.1, 0.1, 0.05, CREAM, { dents: 0 }), -0.09, 0.1, 0.17);
        const flash = m.add(camera, m.disc(0.14, 0.05, YELLOW), 0.6, 0.72, 0.29);
        return (t) => {
            const click = bump(t, 0.25, 0.3);
            button.position.y = 0.97 - 0.07 * click;
            lens.scale.set(1 - 0.12 * click, 1 - 0.12 * click, 1 + 0.5 * click);
            flash.scale.setScalar(1 + 0.9 * click);
            camera.rotation.z = 0.09 * Math.sin((t / 2) * TAU);
            const out = Math.min(1, Math.max(0, (t - 0.6) / 0.6)) * (1 - Math.min(1, Math.max(0, (t - 1.7) / 0.25)));
            strip.position.y = 1.2 - 0.62 * out;
        };
    },
    // Puzzle blocks that drop into place.
    'block-okay'(m, { kit }) {
        const cube = (colour) => m.block(0.31, 0.31, 0.31, 0.09, colour);
        const spots = [
            [-0.64, 0.33, CORAL],
            [0, 0.33, YELLOW],
            [0.64, 0.33, BLUE],
            [-0.32, 0.97, MINT],
            [0.32, 0.97, 0xa779d6],
        ];
        const cubes = spots.map(([x, y, colour], i) => {
            const box = m.group(m.root, x, y);
            m.add(box, cube(colour));
            if (i === 4) {
                m.eyes(box, 0, 0.07, 0.29, 0.13, 0.085);
                m.smile(box, 0, -0.07, 0.31, 0.09);
            }
            return box;
        });
        return (t) => {
            cubes.forEach((box, i) => {
                const [, y] = spots[i];
                const h = hopAt(kit, t, 0.1 + i * 0.2, 0.75, i > 2 ? 0.55 : 0.12);
                box.position.y = y + h.y;
                kit.squash(box, h.s);
                box.rotation.z = i > 2 ? 1.57 * Math.round(4 * Math.min(1, Math.max(0, (t - 0.25 - i * 0.2) / 0.35))) * 0.25 * (i === 4 ? 0 : 1) : 0;
                if (box.rotation.z > 1.5) box.rotation.z = 0;
            });
        };
    },
};

export function build(ctx) {
    const { THREE, kit, scene, camera, aspect } = ctx;
    const fit = (a) => kit.frame(camera, a, { target: [0, 1.02, 0], dir: [0, 0.2, 1], width: 2.55, height: 2.45, fov: 24 });
    fit(aspect);
    const root = new THREE.Group();
    scene.add(root);
    const make = MODELS[process.env.CLAY];
    if (!make) throw new Error(`Set CLAY to one of: ${Object.keys(MODELS).join(', ')}`);
    return { resize: fit, update: make({ ...tools(ctx), root }, { kit, sd: kit.sd, op: kit.op }) };
}
