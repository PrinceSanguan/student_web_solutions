// "A bright clay jeepney full of little passengers, rattling along to the right."
import { BLUE, BROWN, CORAL, CREAM, DEEP, MINT, pageMeta, STEADY, TAU, tools, YELLOW } from './lib.js';

export const meta = pageMeta([520, 300], 1, 6);

export function build(ctx) {
    const { kit, scene, camera, aspect } = ctx;
    const { sd, op } = kit;
    const m = tools(ctx);
    const fit = (a) => kit.frame(camera, a, { target: [-0.1, 1.03, 0], dir: [0.12, 0.16, 1], width: 4.35, height: 2.5, fov: 24 });
    fit(aspect);
    const jeep = m.group(scene);
    m.add(jeep, m.block(1.25, 0.32, 0.55, 0.1, CORAL, { dents: 3 }), -0.45, 0.72, 0);
    m.add(jeep, m.block(1.23, 0.07, 0.03, 0.03, YELLOW, { dents: 0 }), -0.45, 0.97, 0.55);
    m.add(jeep, m.block(1.23, 0.05, 0.03, 0.03, MINT, { dents: 0 }), -0.45, 0.5, 0.55);
    const sign = kit.text('SWS', CREAM, { size: 0.27, weight: 0.13, seed: 3, detail: 100, material: STEADY });
    m.add(jeep, sign, -0.35, 0.6, 0.6);
    const hood = op.blend(0.08, sd.box(1.15, 0.68, 0, 0.42, 0.27, 0.44, 0.12), sd.box(1.45, 0.62, 0, 0.12, 0.24, 0.4, 0.1));
    m.add(jeep, m.shape(hood, [0.6, 0.3, -0.55, 1.68, 1.05, 0.55], BLUE, { dents: 2 }));
    m.add(jeep, m.block(0.1, 0.07, 0.56, 0.05, CREAM), 1.6, 0.42, 0);
    m.add(jeep, m.ball(0.1, 0.12, 0.12, YELLOW, { dents: 0 }), 1.58, 0.76, 0.27);
    m.add(jeep, m.ball(0.09, 0.13, 0.08, CREAM, { dents: 0 }), 1.3, 1.05, 0);
    m.add(jeep, m.block(1.4, 0.08, 0.6, 0.07, YELLOW, { dents: 3 }), -0.4, 1.68, 0);
    m.add(jeep, m.block(1.4, 0.045, 0.03, 0.03, DEEP, { dents: 0 }), -0.4, 1.66, 0.6);
    for (const x of [-1.62, -0.98, -0.34, 0.3, 0.86]) m.add(jeep, m.block(0.05, 0.34, 0.05, 0.04, DEEP, { dents: 0 }), x, 1.3, 0.5);
    m.add(jeep, m.block(1.2, 0.32, 0.03, 0.03, 0xbfe3ee, { dents: 0 }), -0.4, 1.3, -0.5);
    const riders = [MINT, 0xe0a070, 0xa779d6, YELLOW].map((colour, i) => {
        const rider = m.group(jeep, -1.3 + i * 0.64, 1.2, 0.18);
        m.add(rider, m.ball(0.21, 0.23, 0.2, colour));
        const look = m.group(rider);
        look.rotation.y = 0.4;
        m.eyes(look, 0, 0.05, 0.16, 0.075, 0.05);
        return rider;
    });
    const bags = [
        m.add(jeep, m.block(0.27, 0.14, 0.2, 0.07, BROWN), -1.05, 1.88, 0),
        m.add(jeep, m.ball(0.2, 0.17, 0.2, MINT), -0.5, 1.88, 0),
        m.add(jeep, m.block(0.2, 0.12, 0.2, 0.06, CORAL), 0.0, 1.86, 0),
    ];
    const bagHome = bags.map((bag) => bag.position.y);
    const wheels = [-1.05, 1.05].map((x) => {
        const wheel = m.group(scene, x, 0.32, 0.5);
        m.add(wheel, m.disc(0.33, 0.12, 0x33403c));
        m.add(wheel, m.disc(0.18, 0.05, CREAM), 0, 0, 0.12);
        for (let i = 0; i < 3; i++)
            m.add(wheel, m.block(0.16, 0.028, 0.03, 0.02, DEEP, { dents: 0, detail: 100 }), 0, 0, 0.18).rotation.z = (i * Math.PI) / 3;
        return wheel;
    });
    return {
        resize: fit,
        update(t) {
            jeep.position.y = 0.04 * Math.abs(Math.sin(t * TAU));
            jeep.rotation.z = 0.018 * Math.sin(t * TAU);
            riders.forEach((r, i) => (r.position.y = 1.2 + 0.05 * Math.abs(Math.sin(t * TAU + i * 0.8))));
            bags.forEach((bag, i) => (bag.position.y = bagHome[i] + 0.05 * Math.abs(Math.sin(t * TAU + 0.6 + i))));
            wheels.forEach((wheel) => (wheel.rotation.z = -t * TAU));
        },
    };
}
