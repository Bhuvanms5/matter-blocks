const {
  Engine,
  Render,
  World,
  Bodies,
  Mouse,
  MouseConstraint,
  Constraint,
  Events,
} = Matter;

/* ---------------- ENGINE ---------------- */

const engine = Engine.create();
engine.gravity.y = 1;

const render = Render.create({
  element: document.body,
  engine,
  options: {
    width: window.innerWidth,
    height: window.innerHeight,
    wireframes: false,
    background: "#0b0f19",
  },
});

Render.run(render);
Engine.run(engine);

/* ---------------- GROUND ---------------- */

const ground = Bodies.rectangle(
  window.innerWidth / 2,
  window.innerHeight + 50,
  window.innerWidth,
  100,
  { isStatic: true }
);

World.add(engine.world, ground);

/* ---------------- BLOCK DATA ---------------- */

const labels = [
  "Apps",
  "Websites",
  "Brand Identity",
  "Photography",
  "Marketing",
  "UI / UX",
  "SEO",
  "Content",
  "Analytics",
  "Growth",
  "Strategy",
  "Design",
  "Development",
];

const blocks = [];
const constraints = [];

const startY = window.innerHeight - 140;

/* ---------------- CREATE BLOCKS ---------------- */

labels.forEach((text, i) => {
  const x = 120 + i * 115;
  const y = startY;

  const block = Bodies.rectangle(x, y, 110, 44, {
    chamfer: { radius: 18 }, // 🔥 ROUNDED CORNERS
    restitution: 0.4,
    friction: 0.2,
    render: {
      fillStyle: ["#ff9f0a", "#2dd4bf", "#fb7185"][i % 3],
    },
  });

  block.labelText = text;

  // snap-back constraint (NO VISIBLE STRING)
  const tether = Constraint.create({
    pointA: { x, y },
    bodyB: block,
    stiffness: 0.02,
    damping: 0.05,
    render: { visible: false }, // ❌ no line
  });

  blocks.push(block);
  constraints.push(tether);
});

World.add(engine.world, [...blocks, ...constraints]);

/* ---------------- MOUSE CONTROL ---------------- */

const mouse = Mouse.create(render.canvas);

const mouseConstraint = MouseConstraint.create(engine, {
  mouse,
  constraint: {
    stiffness: 0.2,
    render: { visible: false },
  },
});

World.add(engine.world, mouseConstraint);
render.mouse = mouse;

/* ---------------- TEXT RENDERING ---------------- */

Events.on(render, "afterRender", () => {
  const ctx = render.context;

  ctx.font = "14px system-ui, sans-serif";
  ctx.fillStyle = "#000";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  blocks.forEach((block) => {
    ctx.save();
    ctx.translate(block.position.x, block.position.y);
    ctx.rotate(block.angle);
    ctx.fillText(block.labelText, 0, 0);
    ctx.restore();
  });
});

/* ---------------- RESIZE ---------------- */

window.addEventListener("resize", () => {
  render.canvas.width = window.innerWidth;
  render.canvas.height = window.innerHeight;
});
