// "SALAMAT PO! in fat clay letters that hop in a wave beside a beating heart, for the dark green section."
import { CORAL, CREAM, hopAt, MINT, pageMeta, STEADY, YELLOW } from './lib.js';

export const meta = pageMeta([1040, 460], 3, 6);

const HEART = 'M12 21.6C6.2 16.8 2 13 2 8.4 2 5.4 4.4 3 7.3 3c2 0 3.7 1.1 4.7 2.8C13 4.1 14.7 3 16.7 3 19.6 3 22 5.4 22 8.4c0 4.6-4.2 8.4-10 13.2z';

export function build({ kit, scene, camera, aspect }) {
    const fit = (a) => kit.frame(camera, a, { target: [0, 1.22, 0], dir: [0, 0.08, 1], width: 7.1, height: 2.85, fov: 24 });
    fit(aspect);
    const word = (text, x, y, seed) => {
        const group = kit.text(text, [CREAM, MINT, YELLOW], { size: 0.95, weight: 0.12, spacing: 0.13, seed, material: STEADY });
        group.position.set(x, y, 0);
        scene.add(group);
        return group.children;
    };
    const letters = [...word('SALAMAT', 0, 1.2, 4), ...word('PO!', -0.62, 0, 9)];
    const home = letters.map((letter) => letter.position.y);
    const heart = kit.logo(HEART, CORAL, { size: 0.95, depth: 0.34, round: 0.14, seed: 5, material: STEADY });
    heart.position.set(1.12, 0.02, 0);
    scene.add(heart);

    return {
        resize: fit,
        update(t) {
            letters.forEach((letter, i) => {
                const start = 0.1 + i * 0.17;
                const h = hopAt(kit, t, start, 0.65, i < 7 ? 0.24 : 0.16);
                letter.position.y = home[i] + h.y;
                kit.squash(letter, h.s);
                letter.rotation.z = h.y * (i % 2 ? 0.5 : -0.5);
            });
            const beat = Math.max(0, Math.sin((t / 0.75) * Math.PI * 2)) ** 2;
            heart.scale.setScalar(1 + 0.15 * beat);
            heart.rotation.set(0, -0.2, -0.1 + 0.08 * Math.sin((t / 1.5) * Math.PI * 2));
        },
    };
}
