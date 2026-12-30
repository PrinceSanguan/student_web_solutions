// "An orange clay cat coding on a laptop, nodding along while lines of code appear."
import { bump, CORAL, CREAM, DEEP, MINT, pageMeta, STEADY, TAU, tools, TRAY, YELLOW } from './lib.js';

export const meta = pageMeta([600, 380], 3, 5);

export function build(ctx) {
    const { kit, scene, camera, aspect } = ctx;
    const m = tools(ctx);
    const fit = (a) => kit.frame(camera, a, { target: [0, 0.72, 0], dir: [0, 0.32, 1], width: 3.95, height: 2.3, fov: 24 });
    fit(aspect);
    m.add(scene, m.block(1.72, 0.09, 0.85, 0.09, TRAY, { detail: 34, dents: 4 }), 0, -0.09, 0);

    const cat = kit.critter({
        pose: 'sit',
        ears: 'cat',
        muzzle: 0.15,
        tail: 'thin',
        colors: { coat: 0xe99a4b, belly: CREAM, points: CREAM, ear: 0xf2b5a0 },
        material: STEADY,
    });
    cat.group.scale.setScalar(1.55);
    m.add(scene, cat.group, -0.72, 0, -0.05);
    cat.group.rotation.y = -0.75;
    const nod = cat.head.rotation.clone();

    const laptop = m.group(scene, 0.78, 0, 0.05);
    laptop.rotation.y = -0.22;
    m.add(laptop, m.block(0.74, 0.055, 0.42, 0.05, DEEP), 0, 0.055, 0.28);
    const keys = [0, 1, 2].flatMap((row) =>
        [0, 1, 2, 3, 4, 5].map((col) =>
            m.add(laptop, m.block(0.08, 0.03, 0.05, 0.025, CREAM, { dents: 0, detail: 80 }), -0.5 + col * 0.2, 0.13, 0.1 + row * 0.15),
        ),
    );
    const lid = m.group(laptop, 0, 0.09, -0.14);
    lid.rotation.x = -0.18;
    m.add(lid, m.block(0.74, 0.52, 0.055, 0.06, DEEP), 0, 0.52, 0);
    m.add(lid, m.block(0.64, 0.42, 0.03, 0.03, 0x12302a, { dents: 0 }), 0, 0.53, 0.05);
    const code = [
        [-0.5, 0.2, MINT, 0],
        [-0.36, 0.32, YELLOW, 1],
        [-0.36, 0.22, CORAL, 2],
        [-0.22, 0.3, CREAM, 3],
        [-0.5, 0.14, MINT, 4],
    ].map(([x, half, colour, row]) =>
        m.add(lid, m.block(half, 0.035, 0.03, 0.03, colour, { dents: 0, detail: 90 }), x + half, 0.83 - row * 0.15, 0.09),
    );
    code.forEach((line) => line.geometry.computeBoundingBox());
    const starts = code.map((line) => line.position.x);

    return {
        resize: fit,
        update(t) {
            cat.head.rotation.set(
                nod.x + 0.1 * Math.sin((t / 0.75) * TAU),
                nod.y + 0.3 * bump(t, 0.4, 1.6),
                nod.z + 0.07 * Math.sin((t / 1.5) * TAU),
            );
            kit.squash(cat.body, 1 + 0.02 * Math.sin((t / 1.5) * TAU));
            keys.forEach((key, i) => (key.position.y = 0.13 - 0.035 * bump(t, ((i * 7) % 18) * 0.15, 0.25)));
            code.forEach((line, i) => {
                const q = Math.min(1, Math.max(0.02, (t - 0.15 - i * 0.45) / 0.4)) * (t > 2.8 ? 0.02 : 1);
                line.visible = q > 0.02;
                line.scale.x = q;
                line.position.x = starts[i] - line.geometry.boundingBox.max.x * (1 - q);
            });
        },
    };
}
