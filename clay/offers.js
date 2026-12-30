// "A cash register, a laptop, a phone and a game controller in clay on a pale tray, each showing off in turn."
// One model per line of OFFERS in content/home.ts, in the same order.
import { bump, CORAL, CREAM, DEEP, hopAt, MINT, pageMeta, TAU, tools, TRAY, YELLOW } from './lib.js';

export const meta = pageMeta([896, 340], 3, 8);

export function build(ctx) {
    const { kit, scene, camera, aspect } = ctx;
    const { sd, op } = kit;
    const m = tools(ctx);
    const fit = (a) => kit.frame(camera, a, { target: [0, 0.76, 0.1], dir: [0, 0.42, 1], width: 8.2, height: 2.4, fov: 24 });
    fit(aspect);
    const stand = (x, z, turn) => {
        const g = m.group(scene, x, 0, z);
        g.rotation.y = turn;
        return g;
    };
    const flat = { dents: 0 };
    const fine = { dents: 0, detail: 90 };

    // The tray everything stands on, so the shadows have somewhere to land.
    m.add(scene, m.block(3.72, 0.1, 0.98, 0.1, TRAY, { detail: 32, dents: 5 }), 0, -0.1, 0.05);

    // 1. Business systems: a cash register.
    const till = stand(-2.72, 0, 0.3);
    m.add(till, m.block(0.72, 0.24, 0.56, 0.08, DEEP, { dents: 3 }), 0, 0.24, 0);
    const drawer = m.group(till, 0, 0.23, 0.42);
    m.add(drawer, m.block(0.6, 0.15, 0.18, 0.03, MINT, flat));
    m.add(drawer, m.block(0.13, 0.035, 0.04, 0.03, CREAM, fine), 0, 0, 0.2);
    const pad = m.group(till, 0, 0.62, 0.02);
    pad.rotation.x = 0.55;
    m.add(pad, m.block(0.64, 0.15, 0.44, 0.08, DEEP));
    const keys = [];
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 4; col++) {
            const colour = col === 3 ? [CORAL, YELLOW, MINT][row] : CREAM;
            keys.push(m.add(pad, m.block(0.095, 0.05, 0.085, 0.04, colour, { dents: 0, detail: 80 }), -0.4 + col * 0.267, 0.17, -0.25 + row * 0.25));
        }
    }
    m.add(till, m.block(0.08, 0.2, 0.07, 0.04, DEEP, flat), 0.1, 0.98, -0.36);
    const display = m.group(till, 0.1, 1.3, -0.34);
    m.add(display, m.block(0.46, 0.2, 0.09, 0.07, DEEP));
    m.add(display, m.block(0.37, 0.125, 0.03, 0.03, MINT, flat), 0, 0, 0.09);

    // 2. Websites: a laptop whose page builds itself.
    const laptop = stand(-0.72, 0.05, 0.1);
    m.add(laptop, m.block(0.88, 0.06, 0.5, 0.05, DEEP, { dents: 2 }), 0, 0.06, 0.3);
    for (let row = 0; row < 3; row++) {
        const line = op.union(...Array.from({ length: 8 }, (_, i) => sd.box(-0.63 + i * 0.18, 0, 0, 0.066, 0.03, 0.05, 0.02)));
        m.add(laptop, m.shape(line, [-0.78, -0.06, -0.1, 0.78, 0.06, 0.1], CREAM, { dents: 0, lumps: 0.3, detail: 90 }), 0, 0.135, 0.1 + row * 0.16);
    }
    const lid = m.group(laptop, 0, 0.1, -0.2);
    m.add(lid, m.block(0.88, 0.6, 0.06, 0.06, DEEP, { dents: 2 }), 0, 0.6, 0);
    m.add(lid, m.block(0.78, 0.49, 0.03, 0.03, CREAM, flat), 0, 0.61, 0.06);
    const page = [
        m.add(lid, m.block(0.7, 0.06, 0.03, 0.03, MINT, { dents: 0, detail: 80 }), 0, 0.98, 0.1),
        m.add(lid, m.block(0.29, 0.25, 0.035, 0.05, YELLOW), -0.38, 0.55, 0.1),
        ...[0.29, 0.29, 0.18].map((half, i) => m.add(lid, m.block(half, 0.036, 0.03, 0.03, DEEP, fine), 0.12 + half, 0.74 - i * 0.14, 0.1)),
        m.add(lid, m.block(0.15, 0.06, 0.035, 0.04, CORAL, fine), 0.27, 0.32, 0.1),
    ];

    // 3. Mobile apps: a phone full of app icons.
    const phone = stand(1.08, 0.05, -0.14);
    const face = m.group(phone);
    face.rotation.x = -0.1;
    m.add(face, m.block(0.46, 0.82, 0.09, 0.09, DEEP, { dents: 2 }), 0, 0.81, 0);
    m.add(face, m.block(0.38, 0.68, 0.03, 0.03, CREAM, flat), 0, 0.83, 0.085);
    const icons = [MINT, YELLOW, CORAL, DEEP, YELLOW, MINT].map((colour, i) =>
        m.add(face, m.block(0.125, 0.125, 0.04, 0.05, colour, { detail: 80 }), i % 2 ? 0.17 : -0.17, 1.29 - Math.floor(i / 2) * 0.36, 0.125),
    );
    m.add(face, m.block(0.17, 0.035, 0.03, 0.03, DEEP, fine), 0, 0.26, 0.12);

    // 4. Games: a controller leaning back on its grips.
    const games = m.group(stand(2.72, 0.12, -0.28), 0, 0.62, 0);
    games.rotation.x = -0.3;
    const shell = op.blend(
        0.14,
        sd.box(0, 0.08, 0, 0.52, 0.3, 0.13, 0.13),
        sd.capsule([-0.55, 0.05, 0], [-0.68, -0.42, 0.04], 0.25, 0.17),
        sd.capsule([0.55, 0.05, 0], [0.68, -0.42, 0.04], 0.25, 0.17),
    );
    games.add(m.shape(shell, [-0.95, -0.68, -0.34, 0.95, 0.5, 0.34], YELLOW, { dents: 3 }));
    const cross = op.union(sd.box(0, 0, 0, 0.17, 0.058, 0.05, 0.03), sd.box(0, 0, 0, 0.058, 0.17, 0.05, 0.03));
    const dpad = m.add(games, m.shape(cross, [-0.22, -0.22, -0.1, 0.22, 0.22, 0.1], DEEP, fine), -0.45, 0.14, 0.24);
    const buttons = [
        [0, 0.12, CORAL],
        [0.13, 0, MINT],
        [0, -0.12, CREAM],
        [-0.13, 0, DEEP],
    ].map(([x, y, colour]) => m.add(games, m.ball(0.068, 0.068, 0.05, colour, { dents: 0, detail: 100 }), 0.45 + x, 0.14 + y, 0.25));
    const sticks = [-1, 1].map((side) => m.add(games, m.ball(0.11, 0.11, 0.09, DEEP, { detail: 80 }), side * 0.19, -0.1, 0.17));

    return {
        resize: fit,
        update(t) {
            // The register rings up a sale: keys go down one by one, then the drawer slides out.
            keys.forEach((key, i) => (key.position.y = 0.17 - 0.06 * bump(t, 0.1 + ((i * 5) % 12) * 0.08, 0.2)));
            drawer.position.z = 0.42 + 0.26 * bump(t, 1.1, 1.3);
            display.rotation.set(-0.12, 0.25 * Math.sin((t / 3) * TAU), 0);
            kit.squash(till, 1 + 0.06 * bump(t, 1.05, 0.3));

            // The page builds itself block by block, holds, then clears.
            page.forEach((part, i) => {
                const into = Math.min(1, Math.max(0, (t - 0.25 - i * 0.2) / 0.25));
                const out = Math.min(1, Math.max(0, (t - 2.7) / 0.2));
                part.scale.setScalar(Math.max(0.01, kit.ease.back(into) * (1 - out)));
            });
            lid.rotation.x = -0.2 + 0.05 * Math.sin((t / 3) * TAU);

            const h = hopAt(kit, t, 0.7, 0.75, 0.3);
            phone.position.y = h.y;
            kit.squash(phone, h.s);
            icons.forEach((icon, i) => icon.scale.setScalar(1 + 0.35 * bump(t, 1.4 + i * 0.16, 0.35)));

            games.rotation.z = 0.12 * Math.sin((t / 1.5) * TAU);
            games.position.y = 0.62 + 0.1 * Math.abs(Math.sin((t / 1.5) * TAU));
            buttons.forEach((b, i) => (b.position.z = 0.25 - 0.05 * bump((t * 2) % 3, i * 0.6, 0.6)));
            dpad.rotation.y = 0.3 * Math.sin((t / 0.75) * TAU);
            sticks.forEach((s, i) => (s.position.x = (i ? 0.19 : -0.19) + 0.05 * Math.sin((t / 0.75) * TAU + i)));
        },
    };
}
