// 第一人称漫游。以米为单位，北为 -Z。静态部件按几何体、材质批量实例化。
function landscape(renderer, locationKey, imgs, mobile, visits, levels) {
  const river = locationKey === "river",
    outdoor = !river && locationKey !== "court",
    night = locationKey === "temple",
    festival = locationKey === "market",
    dusk = river || festival;
  const animations = [];
  const T = THREE,
    PI = Math.PI,
    vec = (...v) => new T.Vector3(...v),
    mat4 = () => new T.Matrix4(),
    level = river ? -0.43 : -0.23;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(65, 1, 0.045, 165);
  const still = new T.Group(),
    pass = new T.Group(),
    colliders = [],
    pins = [],
    faces = [],
    resources = new Set(),
    boats = [],
    halos = [];
  scene.add(still, pass);
  let seed = 2757;
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const keep = (obj) => (resources.add(obj), obj);
  const texs = {},
    paints = {};
  function texture(name) {
    if (texs[name]) return texs[name];
    const map = keep(new T.Texture(imgs[name]));
    map.colorSpace = T.SRGBColorSpace;
    map.wrapT = map.wrapS = T.RepeatWrapping;
    map.anisotropy = mobile ? 2 : 6;
    map.needsUpdate = true;
    return (texs[name] = map);
  }
  function surface(name, w, h, draw) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = keep(new T.CanvasTexture(c));
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    texs[name] = t;
  }
  function shading(id) {
    if (paints[id]) return paints[id];
    const [key, su, sv] = id.split("/"),
      base = key.charAt(0) === "!",
      name = base ? key.slice(1) : key;
    let map = null;
    if (name) {
      map = texture(name);
      if (su) {
        map = keep(map.clone());
        map.repeat.set(+su, +sv);
        map.needsUpdate = true;
      }
    }
    let C = base ? T.MeshBasicMaterial : T.MeshLambertMaterial;
    return (paints[id] = keep(
      new C({
        map,
        side: T.DoubleSide,
        alphaTest: ["ginkgo", "willow", "banner", "plum", "pine"].includes(name)
          ? 0.45
          : 0,
      }),
    ));
  }
  const shape = {
    box: keep(new T.BoxGeometry()),
    round: keep(new T.SphereGeometry(0.5, 9, 6)),
    cylinder: keep(new T.CylinderGeometry(0.5, 0.5, 1, 14)),
    card: keep(new T.PlaneGeometry()),
  };
  const entries = new Map(),
    dummy = new T.Object3D();
  let space = mat4();
  function section(x, y, z, r, job) {
    const old = space;
    space = space
      .clone()
      .multiply(mat4().makeTranslation(x, y, z))
      .multiply(mat4().makeRotationY(r));
    job();
    space = old;
  }
  function add(kind, x, y, z, w, h, d, tint, material = "", rot) {
    let id = kind + "#" + material;
    if (!entries.has(id)) entries.set(id, { kind, material, ms: [] });
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    if (rot?.isQuaternion) dummy.quaternion.copy(rot);
    else dummy.rotation.set(...(rot || [0, 0, 0]), "YXZ");
    dummy.updateMatrix();
    entries
      .get(id)
      .ms.push([
        mat4().multiplyMatrices(space, dummy.matrix),
        new T.Color(tint),
      ]);
  }
  function flush(where) {
    for (const { kind, material, ms } of entries.values()) {
      let batch = new T.InstancedMesh(
        shape[kind],
        shading(material),
        ms.length,
      );
      for (let i = 0; i < ms.length; i++) {
        batch.setMatrixAt(i, ms[i][0]);
        batch.setColorAt(i, ms[i][1]);
      }
      batch.castShadow =
        !material.startsWith("!") ||
        /willow|ginkgo|banner|plum|pine/.test(material);
      batch.receiveShadow = true;
      where.add(batch);
    }
    entries.clear();
  }
  const box = (...a) => add("box", ...a),
    disc = (x, y, z, r, h, c, m) =>
      add("cylinder", x, y, z, r * 2, h, r * 2, c, m),
    ball = (x, y, z, r, h, d, c, m) =>
      add("round", x, y, z, r * 2, h * 2, d * 2, c, m),
    panel = (x, y, z, w, h, c, m, rot) =>
      add("card", x, y, z, w, h, 1, c, m, rot),
    flat = (x, y, z, w, d, c, m) => panel(x, y, z, w, d, c, m, [-PI / 2, 0, 0]);
  function bar(a, b, r, c, m = "", square = false) {
    let v = vec(...b).sub(vec(...a)),
      mid = vec(...a).addScaledVector(v, 0.5);
    let q = new T.Quaternion().setFromUnitVectors(
      vec(0, 1, 0),
      v.clone().normalize(),
    );
    add(
      square ? "box" : "cylinder",
      ...mid.toArray(),
      r * 2,
      v.length() + 0.003,
      r * 2,
      c,
      m,
      q,
    );
  }
  function rect(x, z, w, d) {
    colliders.push([x - w / 2, x + w / 2, z - d / 2, z + d / 2]);
  }
  const snow = 0xfff5df,
    jade = 0x186162,
    gold = 0xeaa257,
    red = 0xb43220,
    ink = 0x352428,
    wood = 0x81482e,
    iron = 0x333135,
    ivory = 0xe9d6b7;
  const fog = night ? 0x354c74 : dusk ? 0xe8b4a2 : 0xf8e5c4;
  scene.fog = new T.FogExp2(fog, night ? 0.024 : dusk ? 0.019 : 0.013);
  scene.background = new T.Color(fog);
  let sun = new T.DirectionalLight(
    night ? 0xb9d4ff : dusk ? 0xffbc85 : 0xffe5bf,
    night ? 1.1 : dusk ? 2.1 : 2.48,
  );
  sun.position.set(river ? 26 : 14, river ? 20 : 24, river ? -12 : 10);
  sun.target.position.set(0, 0, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(mobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, {
    left: -23,
    right: 23,
    bottom: -24,
    top: 24,
    near: 1,
    far: 78,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.00023;
  sun.shadow.normalBias = 0.032;
  sun.shadow.radius = 2;
  scene.add(
    sun,
    sun.target,
    new T.HemisphereLight(
      night ? 0x97adf2 : dusk ? 0xffe7ed : 0xfffafa,
      night ? 0xb99088 : dusk ? 0xb68888 : 0xffcfa8,
      night ? 1.04 : dusk ? 1.29 : 1.68,
    ),
  );
  const sky = new T.Mesh(
    keep(new T.SphereGeometry(136, 48, 24)),
    keep(
      new T.ShaderMaterial({
        uniforms: {
          clouds: { value: texture(dusk ? "skyDusk" : "skyDay") },
          night: { value: night ? 1 : 0 },
          pan: { value: river ? 0.56 : 0.44 },
        },
        vertexShader: `varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `uniform sampler2D clouds;uniform float pan;uniform float night;varying vec3 dir;
   void main(){vec3 d=normalize(dir);vec2 uv=vec2(pan+atan(d.x,-d.z)/3.1415926,clamp(.068+asin(d.y)/1.05,.01,.985));
    vec3 col=texture2D(clouds,uv).rgb;
    if(night>.5){
      float m=length(d-normalize(vec3(.221,.516,-1.)));
      float star=step(.997,fract(sin(dot(floor(uv*940.),vec2(13.415,67.321)))*43758.543));
      col=vec3(.005,.012,.04)+col*vec3(.024,.071,.21)+vec3(.1,.16,.32)*exp(-6.*m)+vec3(1.,.91,.68)*(1.-smoothstep(.048,.05,m))+star*.47*smoothstep(.11,.43,d.y);
    }
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`,
        side: T.BackSide,
        depthWrite: false,
      }),
    ),
  );
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);
  surface("halo", 128, 128, (g) => {
    let a = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    a.addColorStop(0, "#ffecabb0");
    a.addColorStop(0.31, "#ff9a4738");
    a.addColorStop(1, "#ff701000");
    g.fillStyle = a;
    g.fillRect(0, 0, 128, 128);
  });
  surface("shade", 128, 128, (g) => {
    let a = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    a.addColorStop(0, "#160d08ef");
    a.addColorStop(1, "#29130800");
    g.fillStyle = a;
    g.fillRect(0, 0, 128, 128);
  });
  surface("banner", 224, 448, (g, w, h) => {
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(w, 0);
    g.lineTo(w, 390);
    g.lineTo(112, h);
    g.lineTo(0, 390);
    g.closePath();
    g.clip();
    g.fillStyle = "#751820";
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "#efb955";
    g.lineWidth = 7;
    g.stroke();
    g.lineWidth = 2;
    g.strokeRect(11, 10, w - 22, 361);
    g.translate(112, 180);
    for (let j = 0; j < 12; j++) {
      g.rotate(PI / 6);
      g.beginPath();
      g.moveTo(0, 6);
      g.bezierCurveTo(-28, 52, 0, 63, 0, 79);
      g.bezierCurveTo(0, 63, 28, 52, 0, 6);
      g.stroke();
    }
    for (let r of [23, 86, 90]) {
      g.beginPath();
      g.arc(0, 0, r, 0, 2 * PI);
      g.stroke();
    }
  });
  function sign(text, x, y, z, w, h) {
    const id = "label" + text;
    if (!texs[id])
      surface(id, 640, 208, (g, a, b) => {
        g.fillStyle = river ? "#482a1a" : "#142540";
        g.fillRect(0, 0, a, b);
        for (let p of [6, 16]) {
          g.lineWidth = p === 6 ? 8 : 2;
          g.strokeStyle = "#edb95f";
          g.strokeRect(p, p, a - 2 * p, b - 2 * p);
        }
        g.fillStyle = "#ffda81";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.font = "136px ShanHe,KaiTi,serif";
        g.fillText(text, a / 2, b / 2, 530);
      });
    box(x, y, z, w, h, 0.12, wood);
    panel(x, y, z + 0.065, w, h, 0xffffff, "!" + id);
  }
  function lamp(x, y, z, r, glow = false) {
    let m = glow ? "!" : "";
    ball(x, y, z, r, r * 1.29, r, glow ? 0xffb448 : 0xe53b1e, m);
    for (let n of [-1, 1])
      disc(x, y + n * r * 1.18, z, r * 0.59, r * 0.24, glow ? 0x815323 : gold);
    for (let n = -2; n <= 2; n++)
      disc(
        x,
        y + n * 0.36 * r,
        z,
        Math.sqrt(1 - (n * 0.285) ** 2) * r * 1.01,
        0.014,
        glow ? 0xe88036 : 0x99211a,
        m,
      );
    disc(x, y - r * 1.845, z, r * 0.066, r, 0x981f0f);
    if (glow) {
      const pos = vec(x, y, z).applyMatrix4(space);
      const b = new T.Sprite(
        keep(
          new T.SpriteMaterial({
            map: texs.halo,
            blending: T.AdditiveBlending,
            transparent: true,
            depthWrite: false,
            opacity: 0.76,
          }),
        ),
      );
      b.position.copy(pos);
      b.scale.setScalar(r * 7.8);
      b.position.z += r * 0.85;
      halos.push(b);
      scene.add(b);
    }
  }
  // 四坡庑殿顶。顶脊、翼角与檐线沿同一曲线构造。
  function roof(w, d, y, rise, gray = false, detail = true) {
    const eave = gray ? 0x464248 : 0xf2ad4b;
    let p = [],
      uv = [],
      ix = [],
      half = w / 2,
      depth = d / 2,
      ridge = Math.max(0, half - depth * 0.85);
    for (let f = 0; f < 4; f++) {
      const front = f % 2 === 0,
        s = f < 2 ? 1 : -1,
        N = detail ? 16 : 8,
        H = detail ? 7 : 4;
      function point(u, v) {
        const side = (u * 2 - 1) * s;
        let a = front
          ? side * (ridge + v * (half - ridge))
          : s * (ridge + (half - ridge) * v);
        let b = front ? s * v * depth : -side * v * depth;
        let t =
          rise * (1 - v) ** 1.83 +
          rise * 0.235 * v ** 1.35 * Math.pow(Math.abs(2 * u - 1), 4) +
          rise * 0.055 * (1 - v) * Math.pow(Math.abs(2 * u - 1), 8);
        return [a, y + t, b];
      }
      const from = p.length / 3;
      for (let j = 0; j <= H; j++)
        for (let i = 0; i <= N; i++) {
          const v = j / H,
            u = i / N,
            b = point(u, v);
          p.push(...b);
          uv.push((front ? b[0] : b[2]) / (gray ? 1.45 : 1.95), 1 - v * 0.995);
          const a = from + j * (N + 1) + i;
          if (i < N && j < H)
            ix.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2);
        }
      for (let i = 0; i < N; i++) {
        const a = point(i / N, 1),
          b = point((i + 1) / N, 1);
        bar(a, b, detail ? 0.106 : 0.065, eave);
        if (detail) {
          a[1] -= 0.17;
          b[1] -= 0.17;
          bar(a, b, 0.105, gray ? wood : red, "", true);
        }
      }
      for (let j = 0; j < H; j++)
        bar(
          point(1, j / H),
          point(1, (j + 1) / H),
          detail ? 0.105 : 0.078,
          eave,
        );
      if (detail) {
        let [x, h, z] = point(1, 1);
        bar([x, h, z], [x * 1.03, h + 0.38, z * 1.05], 0.085, eave);
        ball(x * 1.03, h + 0.38, z * 1.05, 0.105, 0.13, 0.105, eave);
      }
    }
    const geo = keep(new T.BufferGeometry());
    geo.setIndex(ix);
    geo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    let material = shading("glazed");
    if (outdoor && (gray || night || locationKey === "academy"))
      material = shading("slate");
    else if (gray) {
      if (!paints.slate) {
        paints.slate = keep(material.clone());
        paints.slate.color.setRGB(0.14, 0.26, 0.44);
        paints.slate.onBeforeCompile = (s) => {
          s.fragmentShader = s.fragmentShader.replace(
            "#include <map_fragment>",
            "#include <map_fragment>\n diffuseColor.rgb=vec3(.65,.76,.86)*(.07+.30*diffuseColor.r);",
          );
        };
      }
      material = paints.slate;
    }
    const obj = new T.Mesh(geo, material);
    obj.applyMatrix4(space);
    obj.castShadow = true;
    obj.receiveShadow = true;
    still.add(obj);
    box(0, y + rise + 0.04, 0, 2 * ridge + 0.33, 0.24, 0.23, eave);
    for (let j of [-1, 1]) {
      let x = ridge * j;
      bar([x, y + rise, 0], [x + j * 0.28, y + rise + 0.45, 0], 0.125, eave);
    }
    box(0, y - 0.19, 0, w * 0.86, 0.28, d * 0.84, gray ? 0x553122 : 0x82271c);
  }
  function hall(x, y, z, r, w, d, h, two = false, name = "") {
    section(x, y, z, r, () => {
      const n = Math.max(4, Math.round(w / 3)),
        d0 = d / 2,
        dd = d0 - 0.82;
      box(0, h * 0.5, -0.4, w - 0.46, h, d - 1.55, 0x862b1a);
      panel(
        0,
        h * 0.455,
        d0 - 1.16,
        w - 0.48,
        h * 0.91,
        snow,
        "doors/" + n + "/1",
      );
      for (let i = 0; i <= n; i++) {
        const a = w * (i / n - 0.5);
        disc(a, h / 2, d0, 0.225, h, red);
        disc(a, 0.155, d0, 0.34, 0.31, ivory);
        for (const b of [0.39, h - 0.89]) disc(a, b, d0, 0.234, 0.09, gold);
        for (let j = 0; j < 3; j++)
          box(
            a,
            h - 0.8 + j * 0.225,
            d0,
            0.64 + j * 0.49,
            0.24,
            0.65 + j * 0.29,
            j === 1 ? jade : red,
            "cornice",
          );
        if (two && i % 2 === 1) lamp(a, h - 1.56, d0 + 0.53, 0.29);
      }
      box(
        0,
        h - 0.48,
        d0 + 0.13,
        w + 0.42,
        0.59,
        0.38,
        snow,
        "cornice/" + n + "/1",
      );
      for (let j of [-1, 1])
        box(0, h - 0.5 + j * 0.3, d0 + 0.37, w + 0.46, 0.065, 0.16, gold);
      roof(w + 3.8, d + 3.4, h, two ? 2.1 : 2.65, false, true);
      if (two) {
        box(0, h + 1.28, 0, w * 0.77, 2.95, d * 0.68, red);
        panel(0, h + 1.93, d * 0.34 + 0.02, w * 0.75, 1.73, ivory, "doors/9/1");
        box(0, h + 2.68, 0, w * 0.882, 0.59, d * 0.78, snow, "cornice/9/1");
        roof(w * 0.94, d + 2.1, h + 3.03, 3.26, false, true);
      }
      if (name) sign(name, 0, h - 1.02, d0 + 0.57, 3.54, 1.18);
    });
  }
  function rail(a, b, height = 0.82) {
    const n = Math.ceil(vec(...a).distanceTo(vec(...b)) / 1.65);
    const at = (k, h) => [
      a[0] + (b[0] - a[0]) * k,
      a[1] + (b[1] - a[1]) * k + h,
      a[2] + (b[2] - a[2]) * k,
    ];
    for (let i = 0; i <= n; i++) {
      let [x, y, z] = at(i / n, 0);
      box(x, y + height * 0.52, z, 0.21, height * 1.12, 0.21, snow);
      ball(x, y + height * 1.18, z, 0.137, 0.18, 0.137, ivory);
    }
    for (let h of [0.09, height * 0.81])
      bar(at(0, h), at(1, h), 0.087, ivory, "", true);
    for (let i = 0; i < n * 4; i++)
      bar(
        at((i + 0.5) / n / 4, 0.08),
        at((i + 0.5) / n / 4, height * 0.84),
        0.042,
        snow,
        "",
        true,
      );
  }
  function tree(x, z, h, preset = river ? "willow" : "ginkgo", y = 0) {
    for (let n = 0; n < 2; n++)
      panel(
        x,
        y + h * 0.49,
        z,
        h * 0.752,
        h,
        night ? 0x6986a3 : 0xffffff,
        "!" + preset,
        [0, (n * PI) / 2 + (preset === "pine" ? -0.35 : 0.14), 0],
      );
    disc(x, y + h * 0.157, z, h * 0.032, h * 0.31, 0x68452c);
  }
  function flag(x, z, dir) {
    disc(x, 2.9, z, 0.18, 5.8, red);
    disc(x, 0.18, z, 0.29, 0.4, snow);
    for (let y of [0.42, 0.61, 4.53, 5.56]) disc(x, y, z, 0.192, 0.079, gold);
    ball(x, 5.89, z, 0.15, 0.225, 0.15, gold);
    box(x + dir * 0.78, 5.45, z, 1.84, 0.075, 0.075, gold);
    panel(x + dir * 0.85, 4.12, z, 1.31, 2.61, 0xffffff, "!banner");
  }
  function person(id, k, x, z, y = 0, h = 1.82, filler = false) {
    let im = imgs["walker" + k],
      scale = im.width / im.height;
    const material = keep(
      new T.MeshBasicMaterial({
        map: texture("walker" + k),
        alphaTest: 0.48,
        color: night ? 0xd4d6eb : dusk ? 0xffdec7 : 0xfff3df,
      }),
    );
    if (filler) {
      h *= 0.96;
      material.color.set(
        [0xcaa68d, 0xa5a8b0, 0xefbb8c, 0x98949f][Math.floor(rand() * 4)],
      );
    }
    let mesh = new T.Mesh(shape.card, material);
    mesh.position.set(x, y + h / 2, z);
    mesh.scale.set(h * scale, h, 1);
    mesh.castShadow = true;
    faces.push(mesh);
    scene.add(mesh);
    let sm = new T.Mesh(
      shape.card,
      keep(
        new T.MeshBasicMaterial({
          map: texs.shade,
          transparent: true,
          depthWrite: false,
          opacity: 0.87,
        }),
      ),
    );
    sm.scale.set(1.16, 0.76, 1);
    sm.rotation.x = -PI / 2;
    sm.position.set(x, y + 0.014, z);
    scene.add(sm);
    if (!filler) {
      pins.push({ x, z, y: y + h + 0.22, id });
      rect(x, z, 1.42, 1.36);
    }
  }

  function palace() {
    surface("roundel", 768, 768, (g, w, h) => {
      g.translate(w / 2, h / 2);
      g.strokeStyle = "#513522";
      g.lineWidth = 6;
      for (let r of [35, 70, 248, 277, 308, 348, 360]) {
        g.beginPath();
        g.arc(0, 0, r, 0, Math.PI * 2);
        g.stroke();
      }
      for (let j = 0; j < 24; j++) {
        g.rotate(Math.PI / 12);
        g.beginPath();
        g.moveTo(0, 66);
        g.bezierCurveTo(-39, 150, -17, 199, 0, 247);
        g.bezierCurveTo(17, 199, 39, 150, 0, 66);
        g.stroke();
        g.beginPath();
        g.arc(0, 328, 12, 0, Math.PI * 2);
        g.stroke();
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(0, 145);
        g.lineTo(0, 220);
        g.stroke();
        g.lineWidth = 6;
      }
    });
    let medallion = new T.Mesh(
      shape.card,
      keep(
        new T.MeshBasicMaterial({
          map: texs.roundel,
          transparent: true,
          depthWrite: false,
          opacity: 0.58,
        }),
      ),
    );
    medallion.rotation.x = -PI / 2;
    medallion.position.set(0, 0.012, 2.06);
    medallion.scale.set(5.35, 5.35, 1);
    scene.add(medallion);
    flat(0, 0, 0, 62, 65, 0xfff5e9, "paving/13/14");
    box(0, 1, -15, 26, 2, 10, ivory);
    flat(0, 2.004, -15, 26, 10, 0xffffff, "paving/6/2");
    hall(0, 2, -19.4, 0, 23.4, 8.5, 5.57, true, "宣政殿");
    for (let side of [-1, 1]) {
      for (let q = 0; q < 4; q++)
        box(
          side * (5.05 + 2.15 * q),
          0.95,
          -9.989,
          2.05,
          1.52,
          0.09,
          0xffebcc,
          "paving",
        );
      for (let y of [0.12, 1.84]) box(side * 8.5, y, -9.9, 9, 0.16, 0.23, snow);
      for (let a of [4.8, 8.3, 11.2]) {
        let x = side * a;
        bar([x - 0.49, 5.88, -14.61], [x + 0.49, 5.88, -14.61], 0.039, gold);
        panel(x, 4.86, -14.6, 0.96, 2.05, 0xffefc2, "!banner");
      }
      hall(side * 15, 0.2, -28, 0, 11, 8, 4.1, true);
      box(side * 15, 1.65, -18, 10, 3.3, 1, red);
      box(side * 15, 3.38, -18, 10, 0.26, 1.46, 0xffda8c, "glazed/5/1");
    }
    hall(0, 0, 20, PI, 20, 6, 4.38, false, "承天门");
    for (let n = 0; n < 12; n++)
      box(
        0,
        (n + 1) / 12,
        -5 - ((n + 0.5) * 5) / 12,
        7.8,
        (2 * (n + 1)) / 12,
        0.42,
        0xffefda,
      );
    for (let j of [-1, 1]) {
      rail([3.89 * j, 0, -5], [3.89 * j, 2, -10]);
      rail([3.89 * j, 2, -10], [13 * j, 2, -10]);
      rail([13 * j, 2, -10], [13 * j, 2, -14.5]);
      hall(j * 20, 0, -3, (-j * PI) / 2, 19, 7, 4.25);
      hall(j * 21, 0, 11, (-j * PI) / 2, 9.4, 6, 3.86);
      for (let z of [-20, -3, 10, 27])
        hall(j * 39, 0.5, z, (-j * PI) / 2, 16, 6.4, 6, false);
      for (let z of [-4.7, 5.8, 12.8]) {
        const x = (z < 0 ? 9.3 : 5.5) * j;
        flag(x, z, -j);
        rect(x, z, 0.94, 0.94);
      }
      for (let z of [-8, -2, 6, 12, 17])
        tree(j * (z > 0 ? 10.6 : 13.9), z, 8.1 + rand() * 4);
      for (let n = 0; n < 5; n++)
        tree(j * (10 + n * 5), -25 + rand() * 4, 14 + rand() * 5);
      const cx = 9.82 * j;
      for (let z of [3.3, 14]) rail([5.5 * j, 0, z], [14 * j, 0, z]);
      rail([5.5 * j, 0, 3.3], [5.5 * j, 0, 14]);
      rect(cx, 8.65, 9.35, 11.5);
      for (let i = 0; i < 48; i++) {
        let x = j * (6 + rand() * 7.3),
          z = 3.8 + rand() * 9.7;
        disc(
          x,
          0.057 + rand() * 0.03,
          z,
          0.24 + rand() * 0.16,
          0.02,
          rand() > 0.5 ? 0x629645 : 0x397949,
        );
        if (i % 4 === 0) {
          disc(x, 0.23, z, 0.018, 0.42, 0x3f6a3b);
          ball(x, 0.42, z, 0.14, 0.13, 0.14, 0xf6a4aa);
        }
      }
      for (let z of [-2.2, -8]) {
        let x = j * (z < -3 ? 5.6 : 10.8);
        disc(x, 0.5, z, 0.35, 1, 0x947242);
        disc(x, 0.91, z, 0.55, 0.18, gold);
        ball(x, 1.17, z, 0.62, 0.34, 0.62, 0x49644e);
        disc(x, 1.42, z, 0.56, 0.12, 0xb68847);
        ball(x, 1.58, z, 0.32, 0.16, 0.32, 0x80602f);
        rect(x, z, 1.8, 1.8);
      }
      for (let n = 0; n < 3; n++)
        person(
          "",
          n % 2 ? 4 : 0,
          j * (6.5 + n * 1.91),
          -12 + rand() * 0.58,
          2,
          1.82,
          true,
        );
    }
    for (let i = 0; i < 380; i++)
      flat(
        (rand() - 0.5) * 26,
        0.012,
        rand() * 21 - 5,
        0.04 + rand() * 0.087,
        0.045,
        rand() > 0.5 ? 0xd59a28 : 0xf6ca52,
        "",
      );
    person("minister", 0, 0.78, 5.08, 0, 1.86);
    person("scribe", 1, -4.85, -0.48, 0, 1.73);
    person("courier", 4, 3.85, 10.8, 0, 1.81);
    pins.push({ id: "hall", x: 0, y: 3.7, z: -14.4 });
    // 花池水面高于院落，石砌池壁围住水面。
    for (let j of [-1, 1]) {
      box(9.73 * j, 0.014, 8.65, 8.46, 0.028, 10.66, 0x298077);
    }
  }
  function house(x, z, r, w, h) {
    section(x, 0, z, r, () => {
      let d = 4.6;
      box(0, h * 0.5 - 0.36, 0, w, h + 0.72, d, 0xc6bba8);
      const n = Math.max(2, Math.round(w / 2.2));
      for (let y = 1.31; y < h - 0.24; y += 2.78) {
        box(0, y + 0.99, d / 2, w + 0.08, 0.18, 0.38, wood);
        panel(
          0,
          y,
          d / 2 + 0.022,
          w * 0.97,
          1.66,
          0xffdfbc,
          "!windows/" + n + "/1",
        );
        for (let i = 0; i <= n; i++)
          box(w * (i / n - 0.5), y, d / 2 + 0.108, 0.2, 2.77, 0.23, 0x54312b);
      }
      roof(w + 1.13, 6.04, h, 1.5, true, false);
      if (h > 4) {
        box(0, 2.91, 2.67, w + 0.23, 0.15, 0.9, ink);
        for (let k = 0; k < 2; k++)
          box(0, 3.18 + k * 0.38, 3.03, w, 0.095, 0.1, wood);
        for (let k = 0; k < 18; k++)
          box((k / 17 - 0.5) * w, 3.25, 3.03, 0.055, 0.76, 0.055, wood);
      }
      for (let s of [-1, 1]) lamp(s * w * 0.38, 2.25, 3.1, 0.206, true);
    });
  }
  function stall(z, i) {
    section(-4.2, 0, z, PI / 2, () => {
      box(0, 0.41, 0, 3.35, 0.82, 1.14, 0xb7824f, "boards");
      box(0, 0.865, 0, 3.62, 0.12, 1.28, wood);
      for (let j of [-1, 1]) {
        disc(j * 1.68, 1.5, 0.14, 0.067, 3, wood);
        lamp(j * 1.45, 2.12, 0.59, 0.195, true);
      }
      let tone = i % 2 ? 0x903926 : 0x337273;
      box(0, 2.86, -0.37, 3.87, 0.105, 2.75, tone, "", [0.22, 0, 0]);
      for (let j = -5; j <= 5; j++)
        box(
          j * 0.348,
          2.42 + (j % 2) * 0.03,
          0.95,
          0.353,
          0.36,
          0.06,
          j % 2 ? tone : 0xc18e62,
        );
      for (let j = -1; j <= 1; j++) {
        disc(j, 0.98, 0, 0.45, 0.17, 0xab7033);
        for (let n = 0; n < 14; n++)
          ball(
            j + rand() * 0.62 - 0.31,
            1.09 + rand() * 0.13,
            rand() * 0.62 - 0.31,
            0.106,
            0.11,
            0.095,
            [0xff9b2c, 0xf9deb1, 0xb82d2a][j + 1],
          );
      }
    });
  }
  function skiff() {
    const g = new T.Group();
    scene.add(g);
    for (let j of [-1, 1]) {
      box(j * 0.9, 0.43, 0, 0.14, 0.58, 5.7, wood);
      bar([j * 0.88, 0.72, -2.9], [j * 0.36, 1, -3.68], 0.093, 0xbb7736);
      box(j * 0.9, 0.73, 0, 0.2, 0.1, 5.87, 0xf1ac5f);
      for (let z of [0.08, 2.65]) disc(j * 0.84, 1.3, z, 0.054, 1.37, wood);
    }
    box(0, 0.27, 0, 1.84, 0.35, 5.95, snow, "boards/1/3");
    for (let z of [-2.85, 2.85]) box(0, 0.53, z, 1.81, 0.48, 0.11, wood);
    for (let k = -10; k <= 10; k++) {
      let a = (k / 10) * 1.46;
      box(
        1.02 * Math.sin(a),
        1.77 + 0.67 * Math.cos(a),
        1.34,
        0.17,
        0.096,
        3.05,
        k % 2 ? 0x916038 : 0xbf8a55,
        "",
        [0, 0, -a],
      );
    }
    for (let x of [-0.75, 0.75]) {
      ball(x, 1.54, -0.15, 0.16, 0.246, 0.16, 0xffab39, "!");
      disc(x, 1.75, -0.15, 0.1, 0.08, wood);
    }
    flush(g);
    boats.push(g);
    return g;
  }
  function wharf() {
    box(-2, -0.42, 0, 9.38, 0.82, 47, wood);
    flat(-1.95, 0, 0, 9.4, 46.99, 0xf8dbc8, "boards/3/17");
    for (let z = -22; z < 23; z += 3.4) {
      disc(2.61, 0, z, 0.133, 1.72, 0x744735, "boards");
      disc(2.61, 0.68, z, 0.144, 0.18, 0xd19a60);
      if (z < 18 && Math.abs(z - 5) > 1.71) {
        for (let i = 0; i < 8; i++) {
          let pos = (t) => [2.61, 0.7 - 0.29 * Math.sin(t * PI), z + t * 3.4];
          bar(pos(i / 8), pos((i + 1) / 8), 0.03, 0xb39164);
        }
      }
    }
    box(23, -0.35, 0, 7, 1.04, 122, 0xa5978c);
    for (let side of [-1, 1])
      for (let i = -6; i <= 6; i++) {
        let z = i * 7 + 1;
        if (side === 1 && i === -2) continue;
        house(
          side < 0 ? -7.6 : 24 + rand() * 2,
          z,
          side < 0 ? PI / 2 : -PI / 2,
          6.84,
          rand() > 0.36 ? 5.84 : 3.06,
        );
      }
    for (let i = -2; i <= 2; i++) stall(i * 6.4 + 0.55, i);
    for (let k of [-19, -9.2, 3.71, 10.12, 17.75]) {
      tree(-3.66, k, 7 + rand() * 4);
      tree(20.48, k + 0.7, 7.2 + rand() * 4);
    }
    for (let n = 0; n < 8; n++)
      house(-12 + n * 7, -47, 0, 6.75, 3.04 + Math.floor(rand() * 3) * 2.78);
    for (let n = 0; n < 6; n++) house(-9 + n * 7, 35, PI, 6.75, 5.84);
    for (let z of [-23, -13, 15, 23]) tree(18.5, z, 9);
    // 拱桥
    let curve = (t) => [1.15 + 19.15 * t, 0.34 + 3.32 * Math.sin(PI * t), -13];
    for (let i = 0; i < 30; i++) {
      let a = curve(i / 30),
        b = curve((i + 1) / 30);
      let slope = Math.atan2(b[1] - a[1], b[0] - a[0]);
      const h = 0.95 + 1.72 * Math.pow(Math.abs(i / 15 - 1), 6);
      box(
        (a[0] + b[0]) * 0.5,
        (a[1] + b[1]) * 0.5 - h / 2,
        -13,
        0.66,
        h,
        3,
        0xcfbda9,
        "paving",
      );
      box(
        (a[0] + b[0]) * 0.5,
        (a[1] + b[1]) * 0.5,
        -13,
        0.69 / Math.cos(slope),
        0.16,
        3.24,
        ivory,
        "",
        [0, 0, slope],
      );
      for (let s of [-1, 1]) {
        let z = -13 + 1.49 * s;
        bar([a[0], a[1] + 0.72, z], [b[0], b[1] + 0.72, z], 0.08, snow);
        if (i % 2 === 0) {
          box(a[0], a[1] + 0.42, z, 0.18, 0.91, 0.18, snow);
          ball(a[0], a[1] + 0.9, z, 0.125, 0.14, 0.125, snow);
        }
      }
    }
    for (let x of [3.5, 18.2])
      box(x, -0.24, -13, 2.6, 3.15, 3.42, ivory, "paving");
    for (let j of [-1, 1]) {
      for (let z of [-8.9, -2.82, 3.1, 9.07, 14.8]) {
        const a = j > 0 ? 18.92 : -2.97;
        disc(a, 1.77, z, 0.059, 3.66, wood);
        bar([a, 3.53, z], [a - j * 0.78, 3.53, z], 0.043, wood);
        bar([a - j * 0.71, 3.53, z], [a - j * 0.71, 3.2, z], 0.02, gold);
        lamp(a - j * 0.71, 2.93, z, 0.256, true);
      }
    }
    disc(1.83, 0.61, -7.56, 0.175, 1.22, 0xffe3ad, "boards");
    for (let h of [0.81, 0.87, 0.93])
      disc(1.83, h, -7.56, 0.195, 0.042, 0xe0b36c);
    box(1.83, 1.12, -7.37, 0.45, 0.24, 0.04, 0xd6aa71);
    rect(1.83, -7.56, 1, 1);
    for (let z of [-10.48, 12, 17.5]) {
      disc(2.39, 1.38, z, 0.067, 2.76, wood);
      lamp(2.39, 2.25, z, 0.29, true);
    }
    rect(2, -13, 3.2, 3.7);
    for (let i = 0; i < 7; i++)
      person(
        "",
        i % 2 ? 4 : 3,
        -1.48 + rand() * 2,
        i % 2 ? -10 - i * 1.7 : 15.1 + i,
        0,
        1.69,
        true,
      );
    person("ferry", 2, 1.21, 5.12, 0, 1.78);
    person("rice", 3, -2.19, 0.37, 0, 1.68);
    person("road", 4, -1.8, 9.8, 0, 1.78);
    pins.push({ id: "mooring", x: 1.83, y: 1.45, z: -7.56 });
    flush(still);
    skiff().position.set(4.54, level, 5.08);
    skiff().position.set(16.57, level, -6.5);
    skiff().position.set(11.82, level, 18);
  }
  /*@districts*/
  if (outdoor) buildDistrict();
  else if (river) wharf();
  else palace();
  flush(still);
  let water,
    target,
    mirror = camera.clone(),
    tick = 0;
  if (river) {
    target = keep(new T.WebGLRenderTarget(512, 256));
    const waterMat = keep(
      new T.ShaderMaterial({
        uniforms: { t: { value: 0 }, ref: { value: target.texture } },
        vertexShader: `varying vec4 pr;varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;pr=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position=pr;}`,
        fragmentShader: `uniform float t;uniform sampler2D ref;varying vec4 pr;varying vec3 wp;void main(){
      vec2 p=wp.xz;float v=sin(p.y*18.+cos(p.x*3.+t)+t*2.)+.6*sin(p.x*8.+p.y*6.-t*2.)+.41*cos(p.x*14.-p.y*26.-t);
      vec2 uv=pr.xy/pr.w*.5+.5;uv.y=1.-uv.y;
      vec3 c=texture2D(ref,uv+vec2(.003,.013)*v).rgb;
      float fres=abs(normalize(cameraPosition-wp).y);
      vec3 b=mix(c*vec3(.96,.84,.81),vec3(.014,.079,.104),.27+.63*fres);
      b+=max(0.,v-1.5)*vec3(.38,.27,.18)*(.35+.6*c.r);
      gl_FragColor=vec4(b,1.);
      #include <colorspace_fragment>
    }`,
      }),
    );
    water = new T.Mesh(shape.card, waterMat);
    water.scale.set(55, 114, 1);
    water.position.set(10, level, 0);
    water.rotation.x = -PI / 2;
    scene.add(water);
  }
  const count = river ? 75 : 165,
    ps = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    ps[3 * i] = rand() * 25 - 12;
    ps[3 * i + 1] = rand() * 9;
    ps[3 * i + 2] = rand() * 27 - 13;
  }
  const pg = keep(new T.BufferGeometry());
  pg.setAttribute("position", new T.BufferAttribute(ps, 3));
  scene.add(
    new T.Points(
      pg,
      keep(
        new T.PointsMaterial({
          size: river ? 0.026 : 0.052,
          color:
            locationKey === "academy"
              ? 0xffc4ce
              : river || night
                ? 0xffdd9c
                : 0xffbc37,
          transparent: true,
          opacity: 0.9,
        }),
      ),
    ),
  );
  function resize(w, h) {
    camera.aspect = w / h;
    camera.fov = w < h ? 78 : 64;
    camera.updateProjectionMatrix();
    mirror.copy(camera);
    if (target)
      target.setSize(
        Math.min(796, Math.ceil(w * 0.58)),
        Math.min(480, Math.ceil(h * 0.58)),
      );
  }
  function render(p, t, dt, animate) {
    for (const animateObject of animations) animateObject(t, dt, animate);
    camera.rotation.set(p.pitch, -p.yaw, 0, "YXZ");
    camera.position.set(p.x, p.y, p.z);
    sky.position.copy(camera.position);
    for (let m of faces)
      m.rotation.y = Math.atan2(p.x - m.position.x, p.z - m.position.z);
    if (animate) {
      for (let i = 0; i < count; i++) {
        ps[3 * i] += Math.sin(t + i) * dt * 0.18;
        ps[3 * i + 1] -= dt * (river ? 0.085 : 0.49 + 0.2 * Math.sin(t + i));
        if (ps[3 * i + 1] < 0) ps[3 * i + 1] = 8.8;
      }
      pg.attributes.position.needsUpdate = true;
    }
    if (water) {
      let g = boats[0];
      const k = p.sail || 0;
      let lateral = Math.min(1, k * 1.65);
      lateral = lateral * lateral * (3 - 2 * lateral);
      g.position.x = 4.54 + 6.23 * lateral;
      g.position.z = 5.08 - k * 24.3;
      g.rotation.y = -0.52 * Math.sin(Math.min(1, k * 1.65) * PI);
      boats.forEach((b, i) => {
        b.position.y = level + Math.sin(t * 1.6 + i) * 0.028;
        b.rotation.z = 0.016 * Math.sin(t + i);
      });
      if (p.onboard) {
        const here = vec(0, 1.63, -1.85)
          .applyAxisAngle(vec(0, 1, 0), g.rotation.y)
          .add(g.position);
        camera.position.copy(here);
        camera.rotation.y += g.rotation.y;
      }
      water.material.uniforms.t.value = t;
      if (tick++ % 2 === 0 || !mobile || p.onboard) {
        mirror.position.copy(camera.position);
        mirror.position.y = 2 * level - camera.position.y;
        mirror.rotation.set(-p.pitch, camera.rotation.y, 0, "YXZ");
        water.visible = false;
        renderer.setRenderTarget(target);
        renderer.render(scene, mirror);
        renderer.setRenderTarget(null);
        water.visible = true;
      }
    }
    renderer.render(scene, camera);
  }
  function allowed(x, z) {
    if (outdoor) {
      if (!bounds(x, z)) return false;
      return !colliders.some(
        ([l, r, n, s]) => x > l && x < r && z > n && z < s,
      );
    }
    if (
      river
        ? x < -2.99 || x > 2.21 || z < -19.8 || z > 14.15
        : Math.abs(x) > 12.38 || z > 14.5 || z < -14.27
    )
      return false;
    if (
      !river &&
      z < -4.9 &&
      z > -10.43 &&
      Math.abs(x) > 3.51 &&
      Math.abs(x) < 4.23
    )
      return false;
    if (!river && z <= -9.62 && z > -10.45 && Math.abs(x) > 3.51) return false;
    return !colliders.some(([l, r, n, s]) => x > l && x < r && z > n && z < s);
  }
  function floor(x, z) {
    if (outdoor) return districtHeight(x, z);
    return river
      ? 0
      : z <= -10
        ? 2
        : Math.abs(x) <= 3.9
          ? Math.max(0, (-z - 5) * 0.4)
          : 0;
  }
  function destroy() {
    sun.shadow.dispose();
    for (const o of resources) o.dispose();
    scene.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
    });
    scene.clear();
    renderer.renderLists.dispose();
  }
  return { pins, camera, render, destroy, allowed, floor, resize, colliders };
}
