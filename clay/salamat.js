// "SALAMAT PO! in fat clay letters with a coral heart, for the dark green thank-you section."
export const meta = {
    size: [1080, 420],
    seconds: 1,
    light: 'studio',
    set: { backdrop: 0xffffff, size: 6, shadowSize: 4 },
    lens: { focus: 0.5, band: 0.6, blur: 0, vignette: 0, grain: 0 },
};

const HEART = 'M12 21.6C6.2 16.8 2 13 2 8.4 2 5.4 4.4 3 7.3 3c2 0 3.7 1.1 4.7 2.8C13 4.1 14.7 3 16.7 3 19.6 3 22 5.4 22 8.4c0 4.6-4.2 8.4-10 13.2z';
const COLOURS = [0xfffbf4, 0x35cfa9, 0xf4b73f];

export function build({ kit, scene, camera, aspect }) {
    const fit = (a) => kit.frame(camera, a, { target: [0, 1.09, 0], dir: [0, 0.08, 1], width: 7.1, height: 2.5, fov: 24 });
    fit(aspect);

    const top = kit.text('SALAMAT', COLOURS, { size: 0.95, weight: 0.12, spacing: 0.13, seed: 4 });
    top.position.set(0, 1.2, 0);
    scene.add(top);

    const bottom = kit.text('PO!', COLOURS, { size: 0.95, weight: 0.12, spacing: 0.13, seed: 9 });
    bottom.position.set(-0.62, 0, 0);
    scene.add(bottom);

    const heart = kit.logo(HEART, 0xe9674c, { size: 0.95, depth: 0.34, round: 0.14, seed: 5 });
    heart.position.set(1.12, 0.02, 0);
    heart.rotation.set(0, -0.2, -0.1);
    scene.add(heart);

    return { resize: fit, update() {} };
}
