// "A cafe cup with a chess pawn, a barangay hall, a costume hat, a graduation cap on books and a certificate."
// One model per line of SYSTEMS in content/home.ts, in the same order.
import { BLUE, BROWN, CORAL, CREAM, DEEP, hopAt, MINT, pageMeta, STEADY, TAU, tools, TRAY, YELLOW } from './lib.js';

export const meta = pageMeta([1040, 380], 3, 8);

export function build(ctx) {
    const { kit, scene, camera, aspect } = ctx;
    const { sd, op } = kit;
    const m = tools(ctx);
    const fit = (a) => kit.frame(camera, a, { target: [0, 0.84, 0.1], dir: [0, 0.38, 1], width: 8.9, height: 2.7, fov: 24 });
    fit(aspect);
    m.add(scene, m.block(4.05, 0.1, 0.9, 0.1, TRAY, { detail: 30, dents: 5 }), 0, -0.1, 0.05);

    // MASTERmind Chess Cafe
    const cafe = m.group(scene, -3.2, 0, 0.05);
    const cup = op.carve(0.04, sd.cylinder(0, 0.4, 0, 0.44, 0.4, 0.1), sd.cylinder(0, 0.75, 0, 0.35, 0.2, 0.05));
    m.add(cafe, m.shape(cup, [-0.5, -0.05, -0.5, 0.5, 0.86, 0.5], CREAM), -0.2, 0, 0);
    m.add(cafe, m.shape(sd.cylinder(0, 0, 0, 0.36, 0.05, 0.03), [-0.42, -0.1, -0.42, 0.42, 0.1, 0.42], BROWN), -0.2, 0.66, 0);
    m.add(
        cafe,
        m.coil(
            [
                [-0.58, 0.6, 0],
                [-0.82, 0.58, 0],
                [-0.86, 0.36, 0],
                [-0.6, 0.22, 0],
            ],
            0.07,
            0.07,
            CREAM,
        ),
    );
    const steam = [0, 1, 2].map(() => m.add(cafe, m.ball(0.1, 0.12, 0.09, 0xe4ece8, { dents: 0 })));
    const pawn = m.group(cafe, 0.52, 0, 0.3);
    const pawnShape = op.blend(
        0.07,
        sd.cylinder(0, 0.09, 0, 0.27, 0.09, 0.06),
        sd.cone(0, 0.12, 0, 0.2, 0.1, 0.42, 0.04),
        sd.sphere(0, 0.68, 0, 0.19),
    );
    m.add(pawn, m.shape(pawnShape, [-0.35, -0.05, -0.35, 0.35, 0.95, 0.35], DEEP));
    m.eyes(pawn, 0, 0.72, 0.16, 0.08, 0.05);

    // CivicHub: a barangay hall with a flag
    const hall = m.group(scene, -1.6, 0, -0.05);
    m.add(hall, m.block(0.62, 0.36, 0.4, 0.06, CREAM, { dents: 3 }), 0, 0.36, 0);
    m.add(hall, kit.logo('M0 9 L12 1 L24 9 Z', CORAL, { size: 0.46, depth: 0.95, round: 0.07, seed: 4, material: STEADY }), 0, 0.7, 0);
    m.add(hall, m.block(0.13, 0.22, 0.05, 0.04, DEEP), 0, 0.23, 0.4);
    for (const x of [-0.38, 0.38]) m.add(hall, m.block(0.11, 0.11, 0.04, 0.03, BLUE, { dents: 0 }), x, 0.42, 0.4);
    m.add(
        hall,
        m.coil(
            [
                [0, 1.05, 0],
                [0, 1.72, 0],
            ],
            0.035,
            0.035,
            BROWN,
            { detail: 90 },
        ),
    );
    const flag = [0, 1, 2, 3].map((i) =>
        m.add(hall, m.block(0.085, 0.14, 0.035, 0.03, i % 2 ? YELLOW : MINT, { dents: 0 }), 0.1 + i * 0.13, 1.58, 0),
    );

    // CostumeHub: a smiling mask under a top hat
    const costume = m.group(scene, 0, 0, 0.1);
    m.add(costume, m.ball(0.44, 0.48, 0.34, YELLOW), 0, 0.47, 0);
    m.eyes(costume, 0, 0.58, 0.29, 0.16, 0.1);
    m.smile(costume, 0, 0.36, 0.34, 0.16);
    for (const side of [-1, 1]) m.add(costume, m.ball(0.075, 0.055, 0.04, CORAL, { dents: 0 }), side * 0.29, 0.42, 0.25);
    const hat = m.group(costume, 0, 0.86, 0);
    m.add(hat, m.shape(sd.cylinder(0, 0, 0, 0.5, 0.05, 0.04), [-0.58, -0.1, -0.58, 0.58, 0.12, 0.58], DEEP));
    m.add(hat, m.shape(sd.cylinder(0, 0.3, 0, 0.31, 0.28, 0.06), [-0.4, -0.02, -0.4, 0.4, 0.65, 0.4], DEEP));
    m.add(hat, m.shape(sd.cylinder(0, 0.13, 0, 0.335, 0.07, 0.03), [-0.4, 0, -0.4, 0.4, 0.25, 0.4], CORAL));

    // PSU Academic System: a graduation cap on a stack of books
    const school = m.group(scene, 1.6, 0, 0.05);
    [
        [BLUE, 0.08],
        [YELLOW, -0.12],
        [CORAL, 0.1],
    ].forEach(([colour, turn], i) => {
        const book = m.group(school, 0, 0.12 + i * 0.23, 0);
        book.rotation.y = turn;
        m.add(book, m.block(0.56, 0.11, 0.38, 0.05, colour));
        m.add(book, m.block(0.52, 0.06, 0.03, 0.02, CREAM, { dents: 0 }), 0.02, 0, 0.38);
    });
    const cap = m.group(school, 0, 0.72, 0);
    m.add(cap, m.shape(sd.cylinder(0, 0.13, 0, 0.3, 0.14, 0.05), [-0.4, -0.06, -0.4, 0.4, 0.35, 0.4], DEEP));
    const board = m.add(cap, m.block(0.44, 0.05, 0.44, 0.04, DEEP), 0, 0.32, 0);
    board.rotation.y = Math.PI / 4;
    const tassel = m.group(cap, 0.42, 0.36, 0.16);
    m.add(
        tassel,
        m.coil(
            [
                [-0.4, 0.03, -0.14],
                [0, 0.02, 0],
                [0.02, -0.26, 0],
            ],
            0.03,
            0.035,
            YELLOW,
            { detail: 100 },
        ),
    );
    m.add(tassel, m.ball(0.06, 0.1, 0.06, YELLOW, { dents: 0, detail: 90 }), 0.02, -0.32, 0);

    // Academic Performance System: a certificate with a medal
    const award = m.group(scene, 3.2, 0, 0.05);
    const sheet = m.group(award);
    sheet.rotation.x = -0.12;
    m.add(sheet, m.block(0.6, 0.72, 0.07, 0.06, CREAM, { dents: 3 }), 0, 0.72, 0);
    m.add(sheet, m.block(0.36, 0.06, 0.04, 0.03, DEEP, { dents: 0 }), 0, 1.2, 0.08);
    [0.42, 0.42, 0.26].forEach((half, i) =>
        m.add(sheet, m.block(half, 0.03, 0.03, 0.025, MINT, { dents: 0, detail: 90 }), half - 0.42, 1.0 - i * 0.15, 0.08),
    );
    const medal = m.group(sheet, 0.28, 0.42, 0.14);
    for (const side of [-1, 1]) m.add(medal, m.block(0.07, 0.2, 0.03, 0.02, CORAL, { dents: 0 }), side * 0.09, -0.2, -0.03).rotation.z = side * 0.3;
    m.add(medal, m.disc(0.23, 0.06, YELLOW));
    m.add(medal, m.disc(0.13, 0.05, CORAL), 0, 0, 0.05);

    const wave = [hall, costume, school, award];
    return {
        resize: fit,
        update(t) {
            steam.forEach((puff, i) => {
                const q = (t / 1.5 + i / 3) % 1;
                puff.position.set(-0.2 + 0.1 * Math.sin(q * 6 + i), 0.85 + q * 0.75, 0);
                puff.scale.setScalar(Math.max(0.01, Math.sin(q * Math.PI)));
            });
            const p = hopAt(kit, t, 0.1, 0.6, 0.35);
            pawn.position.y = p.y;
            kit.squash(pawn, p.s);
            wave.forEach((g, i) => {
                const h = hopAt(kit, t, 0.4 + i * 0.35, 0.65, 0.2);
                g.position.y = h.y;
                kit.squash(g, h.s);
            });
            flag.forEach((strip, i) => (strip.position.y = 1.58 + 0.018 * (i + 1) * Math.sin((t / 0.75) * TAU - i * 0.9)));
            const lift = hopAt(kit, t, 1.7, 0.8, 0.32);
            hat.position.y = 0.86 + lift.y;
            hat.rotation.z = lift.y * 0.7;
            const toss = hopAt(kit, t, 2.0, 0.85, 0.4);
            cap.position.y = 0.72 + toss.y;
            cap.rotation.y = 0.35 * Math.sin((t / 3) * TAU);
            tassel.rotation.z = 0.25 * Math.sin((t / 0.75) * TAU);
            medal.rotation.z = 0.35 * Math.sin((t / 1.5) * TAU);
        },
    };
}
