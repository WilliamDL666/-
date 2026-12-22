// 四处城镇。属于 landscape 的局部作用域，采用相同的材质、批处理和相机。
const completed = (visits[locationKey]?.index || 0) >= 3;
const districtBounds = {
  market: [13, 16, 15],
  academy: [11.8, 13, 13],
  farm: [15, 18, 14],
  temple: [10.3, 14.3, 13.5],
};
function bounds(x, z) {
  const [w, n, s] = districtBounds[locationKey];
  if (Math.abs(x) > w || z < -n || z > s) return false;
  if (festival) return Math.abs(x) < 5.1 || Math.abs(z + 3) < 3.05;
  if (locationKey === "farm" && Math.abs(z + 4) < 1.99 && Math.abs(x) > 2.04)
    return false;
  if (night && z < 0.54 && z > -6.53 && Math.abs(x) > 2.53) return false;
  return true;
}
function districtHeight(x, z) {
  return night ? Math.min(3, Math.max(0, -z / 2)) : 0;
}
function point(id, x, z, above = 1.7) {
  pins.push({ id, x, z, y: districtHeight(x, z) + above });
}
function resident(id, sprite, x, z, height = 1.75) {
  person(id, sprite, x, z, districtHeight(x, z), height);
}
function markerStone(x, z, title) {
  const y = districtHeight(x, z);
  disc(x, y + 0.76, z, 0.09, 1.52, wood);
  box(x, y + 1.42, z, 1.75, 0.54, 0.12, wood);
  sign(title, x, y + 1.42, z + 0.1, 1.68, 0.54);
  rect(x, z, 2.04, 0.76);
}
function stool(x, z) {
  disc(x, 0.24, z, 0.31, 0.48, 0xc3b29a);
  disc(x, 0.48, z, 0.34, 0.08, ivory);
  rect(x, z, 0.97, 0.97);
}
function column(x, z, y, h) {
  disc(x, y + h / 2, z, 0.16, h, 0x902b20);
  disc(x, y + 0.12, z, 0.25, 0.24, ivory);
  for (let t of [0.29, h - 0.34, h - 0.24])
    disc(x, y + t, z, 0.177, 0.055, gold);
  rect(x, z, 0.91, 0.91);
}
function table(x, z, w = 2, d = 1.12) {
  box(x, 0.81, z, w, 0.13, d, snow, "boards");
  rect(x, z, w + 0.54, d + 0.52);
  for (let j of [-1, 1])
    for (let k of [-1, 1])
      box(
        x + j * (w / 2 - 0.15),
        0.39,
        z + k * (d / 2 - 0.12),
        0.12,
        0.78,
        0.12,
        wood,
      );
}
function grove() {
  for (let side of [-1, 1]) {
    for (let a = -31; a <= 31; a += 5.2) {
      let y = night && a < -1 ? 2.5 : 0;
      tree(
        side * (16.7 + rand() * 5.2),
        a,
        8 + rand() * 8,
        night ? "pine" : rand() < 0.28 ? "plum" : "willow",
        y,
      );
      tree(
        a,
        side * (23 + rand() * 5.2),
        10 + rand() * 9,
        night ? "pine" : "pine",
        night ? 1 : 0,
      );
    }
  }
}
function lights(x, z, y) {
  disc(x, y + 0.72, z, 0.115, 1.44, wood);
  disc(x, y + 0.115, z, 0.255, 0.23, 0x9c8275);
  box(x, y + 1.67, z, 0.44, 0.64, 0.44, 0xffba67, "!");
  for (let j of [-1, 1]) {
    box(x, y + 1.68 + j * 0.31, z, 0.57, 0.074, 0.57, wood);
    for (let k of [-1, 1])
      box(x + j * 0.224, y + 1.68, z + k * 0.224, 0.052, 0.64, 0.052, wood);
  }
  disc(x, y + 2.055, z, 0.28, 0.13, 0x5a4333);
  ball(x, y + 2.19, z, 0.091, 0.143, 0.091, gold);
  rect(x, z, 1, 1);
}
function eastMarket() {
  flat(0, 0, 0, 78, 70, 0xd2c3b8, "paving/21/18");
  for (let s of [-1, 1]) {
    for (let z of [-20, -13, -9, 3.8, 10.6, 17.4]) {
      house(s * 8.52, z, (-s * PI) / 2, 6.86, z === 10.6 ? 3.15 : 5.85);
    }
    for (let z of [-12.2, 4.55, 11.75]) {
      if (!(s === -1 && z === -12.2))
        section(0, 0, 0, s > 0 ? PI : 0, () =>
          stall(s > 0 ? -z : z, z === 4.55 ? 1 : 2),
        );
      rect(s * 4.67, z, 2.05, 4.05);
    }
    for (let x of [10.72, 17.7]) {
      house(s * x, -9, 0, 6.9, 4.95);
      house(s * x, 2.61, PI, 6.9, 5.82);
    }
    section(s * 11.5, 0, 0, (-s * PI) / 2, () => {
      sign(s > 0 ? "百味斋" : "锦绣行", 3, 3.78, 3.85, 2.81, 0.93);
    });
    for (let z of [-17.9, -7.26, 1.69, 7.16, 14.5]) {
      column(5.32 * s, z, 0, 5.2);
      panel(4.93 * s, 3.14, z, 0.66, 2.12, 0xffedb6, "silk");
    }
  }
  for (let z of [-17, -8.36, 2.04, 13]) {
    let cord = (t) => [5.33 * (t * 2 - 1), 3.95 + 1.03 * (2 * t - 1) ** 2, z];
    for (let i = 0; i < 20; i++)
      bar(cord(i / 20), cord((i + 1) / 20), 0.025, wood);
    for (let i = 1; i <= 9; i++) {
      let [x, h] = cord(i / 10);
      lamp(x, h - 0.33, z, i % 2 ? 0.265 : 0.21, true);
    }
  }
  for (let z of [-22, 21])
    hall(0, 0, z, z < 0 ? 0 : PI, 15.5, 5.2, 5, true, z < 0 ? "东市" : "通衢");
  for (let x of [-20, 20])
    hall(x, 0, -3, (-Math.sign(x) * PI) / 2, 10, 5.2, 4, false);
  // 绸架、秤台、蒸笼。
  for (let i = 0; i < 6; i++) {
    let z = -13.42 + i * 0.47;
    box(
      -4.82,
      1.64,
      z,
      0.09,
      2.78,
      0.45,
      [0xffbd67, 0xb06b7c, 0x529b93, 0x99362c, 0xd0875a, 0xb87434][i],
    );
  }
  for (let x of [-4.72, -4.6])
    box(x, 2.23, 10.98, 0.068, 2.7, 2.03, 0xfffdf4, "silk");
  table(-3.93, -11.95, 1.48, 2.9);
  for (let i = 0; i < 4; i++)
    bar(
      [-4.5, 1, -12.86 + i * 0.53],
      [-3.35, 1, -12.86 + i * 0.53],
      0.171,
      0xffefdf,
      i % 2 ? "silk" : "boards",
    );
  table(-10, -3.25, 2.3);
  disc(-10, 1.46, -3.25, 0.049, 1.15, gold);
  bar([-10.8, 1.89, -3.25], [-9.2, 1.89, -3.25], 0.037, gold);
  for (let s of [-1, 1]) {
    disc(-10 + s * 0.67, 1.27, -3.25, 0.23, 0.066, gold);
    for (let j of [-1, 1])
      bar(
        [-10 + s * 0.67, 1.9, -3.25],
        [-10 + s * 0.67 + j * 0.2, 1.27, -3.25],
        0.011,
        ink,
      );
  }
  table(10.3, -3.3);
  for (let i = 0; i < 3; i++)
    disc(10.3, 1.01 + i * 0.14, -3.3, 0.39, 0.127, 0xdf9950);
  for (let s of [-1, 1])
    for (let i = 0; i < 3; i++)
      person(
        "",
        [2, 4, 3, 9, 6, 1][i + (s > 0 ? 3 : 0)],
        s * (3.07 + rand() * 0.34),
        -14.64 + i * 8 + rand(),
        0,
        1.65 + rand() * 0.19,
        true,
      );
  if (levels.market > 1 || completed) {
    for (let s of [-1, 1])
      for (let i = 0; i < 6; i++)
        lamp(s * (6.8 + i * 1.11), 3.22, -0.55, 0.21, true);
  }
  resident("silkLady", 5, 0.91, 5.17, 1.74);
  resident("cake", 10, 8.35, -2.86);
  resident("clerk", 4, -1.24, -10.08);
  point("scale", -10, -3.25, 2.32);
}
function college() {
  flat(0, -0.033, 0, 64, 62, 0xd0dfad, "grass/22/22");
  flat(0, 0, 0, 25, 31, 0xe8ebef, "paving/7/9");
  for (let s of [-1, 1]) {
    box(s * 12.85, 1.48, 0, 0.55, 3, 32, 0xf6e4ce);
    box(s * 12.85, 3.13, 0, 1.3, 0.31, 32, snow, "slate/1/20");
    section(s * 10.68, 0, -0.5, (-s * PI) / 2, () => {
      roof(24.2, 4.81, 3.72, 1.2, true);
      box(0, 3.29, 1.74, 24, 0.43, 0.24, ivory, "cornice/12/1");
    });
    for (let z = -11; z <= 12; z += 3.8) column(s * 8.91, z, 0, 3.46);
    for (let z of [-3, 6.35]) {
      const x = s * 5.94;
      tree(x, z, 7.13 + rand(), z < 0 ? "pine" : "plum");
      disc(x, 0.23, z, 1.44, 0.46, 0xb5a992, "paving");
      disc(x, 0.482, z, 1.33, 0.073, 0x659333, "grass");
      rect(x, z, 3.18, 3.18);
    }
    for (let z of [-6, 0.8, 7.8]) {
      let x = s * 12.19;
      box(x, 1.39, z, 0.83, 2.8, 5.98, ivory, "books/2/1");
      rect(x, z, 1.45, 6.1);
    }
  }
  hall(0, 0, 19, PI, 19, 5.22, 4, false, "问学门");
  section(0, 0, -11.25, 0, () => roof(17.65, 8.67, 4.96, 2.85, true));
  for (let x of [-8, -4, 4, 8]) column(x, -7.85, 0, 4.77);
  box(0, 4.38, -7.85, 16.62, 0.65, 0.37, ivory, "cornice/6/1");
  sign("白鹭书院", 0, 3.8, -7.58, 3.77, 1.18);
  box(0, 1.97, -14, 18, 4.24, 0.5, wood);
  panel(0, 1.91, -13.71, 17.8, 3.75, 0xfff6e5, "books/6/1");
  for (let x of [-5, 0, 5]) {
    table(x, -10.91, 3.1, 1.43);
    flat(x, 0.891, -10.89, 1.05, 0.53, 0xfbeac7, "");
    bar([x - 0.57, 0.964, -11.24], [x + 0.54, 0.964, -11.24], 0.075, 0xffedc5);
    disc(x + 0.93, 0.97, -10.78, 0.21, 0.12, ink);
    for (let s of [-1, 1]) stool(x + 0.66 * s, -12.35);
  }
  // 可对弈的棋坪
  table(5.91, 1.06, 2.04, 1.9);
  box(5.91, 0.912, 1.06, 1.67, 0.11, 1.67, 0xc08741);
  for (let j = -6; j <= 6; j++) {
    box(5.91 + j * 0.121, 0.973, 1.06, 0.007, 0.008, 1.46, ink);
    box(5.91, 0.973, 1.06 + j * 0.121, 1.46, 0.008, 0.007, ink);
  }
  for (let j = 0; j < 23; j++)
    disc(
      5.91 + (((j * 11) % 13) - 6) * 0.121,
      1,
      1.06 + ((Math.floor(j * 4.6) % 11) - 5) * 0.121,
      0.056,
      0.047,
      j % 2 ? ink : snow,
    );
  for (let s of [-1, 1]) stool(5.91, 1.06 + 1.78 * s);
  for (let i = 0; i < 380; i++) {
    const x = (rand() - 0.5) * 19;
    flat(
      x,
      0.012,
      rand() * 11 - 1,
      0.05,
      0.075,
      rand() > 0.35 ? 0xffbcbc : 0xffede7,
      "",
    );
  }
  if (levels.academy > 1 || completed)
    for (let s of [-1, 1]) {
      table(5 * s, -6.18, 2.7);
      box(s * 5, 1.25, -6.18, 2, 0.84, 0.62, ivory, "books");
    }
  resident("tutor", 6, 0.93, 5.17, 1.81);
  resident("artist", 9, -4.89, -0.57, 1.68);
  point("inkstone", 0, -10.84, 1.64);
  point("chess", 5.9, 1.06, 1.47);
}

function farmland() {
  flat(0, -0.36, 0, 100, 100, 0xc5cb9b, "grass/27/27");
  for (let z of [8, -16]) box(0, -0.167, z, 47, 0.31, 20.7, snow, "grass/17/7");
  for (let z of [8.1, -15.2]) {
    flat(0, 0, z, 4.37, 20.25, 0xeaccac, "earth/2/9");
    flat(0, 0.007, z === 8.1 ? 2.16 : -10, 32, 3.2, 0xf1cfa1, "earth/12/1");
  }
  for (let j of [-1, 1])
    for (let z of [9.4, -15.3]) {
      let x = j * 9.45;
      box(x, 0.086, z, 13.21, 0.28, 9.3, 0xcda854, "paddy/6/4");
      for (let i = 0; i < 900; i++) {
        let u = x + (rand() - 0.5) * 13,
          v = z + (rand() - 0.5) * 9.24,
          r = 0.34 + rand() * 0.52;
        const c = [0xf0b52a, 0xd39622, 0xbbad35, 0xf6ca55][i % 4];
        box(u, r * 0.5 + 0.15, v, 0.072, r, 0.06, c, "", [
          0.08,
          0,
          rand() * 0.38,
        ]);
        if (i % 3 === 0)
          ball(u - 0.055, r + 0.105, v, 0.069, 0.124, 0.062, 0xecca58);
      }
      for (let zz of [z + 4.84, z - 4.84]) {
        for (let n = 0; n < 9; n++)
          disc(j * (2.9 + n * 1.61), 0.32, zz, 0.056, 0.72, wood);
        bar([j * 2.9, 0.5, zz], [j * 15.78, 0.5, zz], 0.052, wood);
      }
      rect(x, z, 14.2, 10.42);
    }
  for (let s of [-1, 1])
    for (let z of [8.72, -14, -4.5, 17.5]) {
      house(s * 21.5, z, (-s * PI) / 2, 6.5, 3.04);
      tree(s * 17.13, z + 2.11, 7.2 + rand() * 2, "willow");
    }
  for (let i = -2; i <= 2; i++) house(i * 7, -23, 0, 6.85, 3.05);
  for (let j of [-1, 1]) {
    tree(12 * j, 1.59, 8.1, "ginkgo");
    tree(j * 4.2, -8, 7.7, "willow");
    rect(12 * j, 1.59, 1.2, 1.2);
    rect(j * 4.2, -8, 1.15, 1.15);
  }
  // 村渠与小桥
  const stream = new T.Mesh(
    shape.card,
    keep(
      new T.ShaderMaterial({
        uniforms: { u: { value: 0 } },
        vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `uniform float u;varying vec2 v;void main(){float a=sin(v.x*172.-u*1.6+sin(v.y*25.+u))+sin(v.y*37.+sin(v.x*155.-u));vec3 c=mix(vec3(.02,.18,.21),vec3(.25,.53,.59),a*.21+.5);gl_FragColor=vec4(c+smoothstep(1.74,2.,a)*.35,1.);
  #include <colorspace_fragment>
  }`,
      }),
    ),
  );
  stream.rotation.x = -PI / 2;
  stream.position.set(0, -0.14, -4);
  stream.scale.set(55, 4.8, 1);
  scene.add(stream);
  flat(0, 0.014, -4, 4.78, 5.48, ivory, "boards/2/2");
  for (let s of [-1, 1]) {
    rail([s * 2.37, 0.03, -6.39], [s * 2.37, 0.03, -1.63], 0.66);
    for (let j = 0; j < 16; j++) {
      let x = (3.1 + rand() * 13.7) * s;
      ball(
        x,
        -0.12,
        -4 + (rand() < 0.5 ? -1 : 1) * (1.84 + rand() * 0.25),
        0.34,
        0.34,
        0.4,
        0x8e8c77,
      );
    }
  }
  // 水车单独合批，绕水平轴转动。闸门打开后加快。
  const wx = 5.68;
  for (let j of [-1, 1]) {
    bar(
      [wx - 1.28, 0, -4 + j * 0.83],
      [wx, 2.42, -4 + j * 0.83],
      0.14,
      wood,
      "",
      true,
    );
    bar(
      [wx + 1.28, 0, -4 + j * 0.83],
      [wx, 2.42, -4 + j * 0.83],
      0.14,
      wood,
      "",
      true,
    );
  }
  bar([wx, 2.15, -5.22], [wx, 2.15, -2.78], 0.24, wood);
  flush(still);
  const wheel = new T.Group();
  scene.add(wheel);
  wheel.position.set(wx, 2.15, -4);
  for (let j = 0; j < 22; j++) {
    let a = (2 * PI * j) / 22,
      v = (angle, r, z) => [r * Math.cos(angle), r * Math.sin(angle), z];
    for (let q of [-0.53, 0.53]) {
      bar(v(a, 0, q), v(a, 2.08, q), 0.057, 0x714527, "", true);
      for (let rr of [1.72, 2.03])
        bar(
          v(a, rr, q),
          v(a + (2 * PI) / 22, rr, q),
          0.093,
          0x935331,
          "",
          true,
        );
    }
    box(...v(a, 2.03, 0), 0.42, 0.073, 1.25, 0xae7647, "", [0, 0, a]);
  }
  flush(wheel);
  animations.push((t, dt, animate) => {
    stream.material.uniforms.u.value = t;
    if (animate)
      wheel.rotation.z -= dt * (visits.farm?.index >= 2 ? 0.73 : 0.23);
  });
  const full = levels.farm > 1 || completed;
  for (let j = 0; j < (full ? 12 : 5); j++)
    disc(
      -7.8 + (j % 4) * 0.82,
      0.46 + Math.floor(j / 4) * 0.82,
      -7.55,
      0.41,
      0.85,
      0xd8a862,
      "boards",
    );
  rect(-6.55, -7.55, 3.9, 1.37);
  markerStone(3.12, 2.69, "丰禾庄");
  resident("grower", 7, 0.88, 5.12, 1.77);
  point("wheel", wx, -2.39, 2.88);
  resident("keeper", 3, -4.3, -9.81, 1.67);
  point("granary", -6.5, -7.4, full ? 3.1 : 2.2);
}
function monastery() {
  flat(0, -0.08, 0, 66, 62, 0x536271, "grass/19/23");
  flat(0, 0, 9, 22, 18, 0xd4e4fd, "paving/6/6");
  box(0, 1.39, -11.5, 22, 3.17, 11.2, 0x8991a0, "paving/8/2");
  flat(0, 3, -11.59, 22.01, 11.42, 0xd4e4fd, "paving/6/4");
  for (let i = 0; i < 18; i++)
    box(0, (i + 1) / 12, -(i + 0.5) / 3, 5.9, (i + 1) / 6, 0.34, snow);
  for (let j of [-1, 1]) {
    rail([j * 2.89, 0, 0], [j * 2.89, 3, -6]);
    rail([j * 2.89, 3, -6], [10.68 * j, 3, -6]);
    for (let x of [4.4, 9.8]) lights(x * j, -6.84, 3);
    for (let z of [1.32, 5.4, 10, 14.5]) lights(j * 4.65, z, 0);
    for (let z of [3, -3, 10, 13.4])
      tree(j * (9.95 + rand()), z, 8 + rand() * 5, "pine");
    tree(9 * j, -9, 9, "pine", 3);
    for (let i = 0; i < 9; i++)
      ball(
        (4 + rand() * 6.5) * j,
        0.29,
        -1.85 - rand() * 3,
        1 + rand(),
        rand() + 0.67,
        1.3,
        0x565e66,
      );
    rect(j * 9.86, -9, 1.32, 1.32);
    rect(j * 10.01, 7.9, 1.4, 16.22);
  }
  hall(0, 3, -19, 0, 18.4, 6, 4.43, false, "栖云寺");
  hall(0, 0, 18, PI, 14, 5.1, 3.62, false, "山门");
  for (let n = 0; n < 6; n++) {
    const side = 12.7 - n * 1.29,
      y = 3 + n * 3.17;
    section(-5.8, y, -27.2, 0, () => {
      box(0, 1.4, 0, side - 1.4, 3.02, side - 1.4, 0x9d301a);
      panel(
        0,
        1.42,
        (side - 1.4) / 2 + 0.03,
        side - 1.69,
        1.52,
        0xffb260,
        "!windows/5/1",
      );
      roof(side + 2.1, side + 2.1, 2.93, n === 5 ? 3 : 1.71, true, false);
      for (let s of [-1, 1]) lamp(side * 0.47 * s, 2, side / 2, 0.24, true);
    });
  }
  disc(-5.8, 25, -27.2, 0.09, 4, gold);
  for (let i = 0; i < 5; i++)
    ball(
      -5.8,
      24 + i * 0.57,
      -27.2,
      0.51 - i * 0.073,
      0.22,
      0.51 - i * 0.073,
      gold,
    );
  // 钟亭
  section(5.8, 3, -10.69, 0, () => roof(5.67, 4.7, 4.15, 1.77, true));
  for (let x of [3.72, 7.88]) for (let z of [-9, -12.32]) column(x, z, 3, 4.13);
  box(5.8, 6.58, -10.69, 4.74, 0.31, 0.36, red);
  disc(5.8, 6.23, -10.69, 0.11, 0.82, gold);
  disc(5.8, 5.41, -10.69, 0.88, 1.74, 0xba7f34);
  ball(5.8, 6.04, -10.69, 0.87, 0.45, 0.87, 0xd7994d);
  for (let i = 0; i < 7; i++)
    disc(
      5.8,
      4.32 + i * 0.131,
      -10.69,
      1.02 - 0.022 * i,
      0.16,
      i % 3 ? 0xba7f34 : 0xe7b853,
    );
  for (let i = 0; i < 14; i++) {
    let a = (i * PI) / 7;
    ball(
      5.8 + 0.87 * Math.cos(a),
      5.51,
      -10.69 + 0.87 * Math.sin(a),
      0.079,
      0.079,
      0.079,
      gold,
    );
  }
  rect(5.8, -10.69, 2.28, 2.3);
  // 暖光沿山道布置
  for (let [x, y, z] of [
    [0, 2, 5.2],
    [5.8, 5.2, -8.4],
    [-5, 4, -9.7],
    [0, 3.82, -12],
  ]) {
    const l = new T.PointLight(0xffa554, 17, 9, 2);
    l.position.set(x, y, z);
    scene.add(l);
  }
  for (let j of [-1, 1])
    for (let n = 0; n < 6; n++)
      lamp(j * (1.35 + n * 1.3), 5.42, -14.65, 0.214, true);
  markerStone(-5.5, -10.6, "施粥簿");
  table(-5.5, 3.1, 2.43);
  for (let i = 0; i < 3; i++)
    disc(-6.14 + i * 0.67, 1, 3.08, 0.27, 0.21, ivory);
  resident("monk", 8, 0.86, 5.16, 1.73);
  point("bell", 5.8, -10.69, 3.72);
  point("ledger", -5.5, -10.6, 2.18);
  point("porridge", -5.5, 3.12, 1.39);
}
function buildDistrict() {
  grove();
  ({ market: eastMarket, academy: college, farm: farmland, temple: monastery })[
    locationKey
  ]();
}
