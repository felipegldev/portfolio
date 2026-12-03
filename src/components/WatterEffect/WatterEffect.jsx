import { useEffect, useRef } from "react";
import "./WatterEffect.css";

export default function WatterEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let animationFrame;
    let previousTime = 0;

    const ripples = [];

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createRipple = (x, y, strength = 1, count = 1) => {
        for (let i = 0; i < count; i++) {
            ripples.push({
            x,
            y,
            age: i * 0.08,
            speed: 100 + i * 13,
            strength: strength * (1 - i * 0.13),
            life: 2.2 + i * 0.12,
            phase: Math.random() * Math.PI * 2,
            });
        }

        if (ripples.length > 45) {
            ripples.splice(0, ripples.length - 45);
        }
    };

    const getPointerPosition = (event) => {
      const rect = canvas.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        return null;
      }

      return { x, y };
    };

    let lastPointer = null;
    let lastRippleTime = 0;
    let movementAccumulator = 0;


    const handlePointerMove = (event) => {

        const position = getPointerPosition(event);

        if (!position) {
            lastPointer = null;
            movementAccumulator = 0;
            return;
        }

        if (!lastPointer) {
            lastPointer = position;
            return;
        }

        const dx = position.x - lastPointer.x;
        const dy = position.y - lastPointer.y;

        const distance = Math.hypot(dx, dy);

        movementAccumulator += distance;

        const now = performance.now();

        if (
            movementAccumulator >= 16 &&
            now - lastRippleTime > 30
        ) {
            const strength = Math.min(
            movementAccumulator / 45,
            1
            );

            createRipple(
            position.x,
            position.y,
            strength,
            2
            );

            movementAccumulator = 0;
            lastRippleTime = now;
        }

        lastPointer = position;
    };


    const handlePointerDown = (event) => {
        const position = getPointerPosition(event);

        if (!position) return;

        createRipple(
            position.x,
            position.y,
            1.5,
            5
        );
    };

    const drawRipple = (ripple) => {
      if (ripple.age < 0) return;

      const radius = ripple.age * ripple.speed;
      const progress = Math.min(ripple.age / ripple.life, 1);

      const fade = Math.pow(1 - progress, 1.5);
      const amplitude = 3.5 * ripple.strength * fade;

      const points = 120;

      ctx.beginPath();

      for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2;

        const distortion =
          Math.sin(angle * 5 + ripple.age * 3 + ripple.phase) *
          amplitude +
          Math.sin(angle * 9 - ripple.age * 2) *
          amplitude * 0.35;

        const currentRadius = radius + distortion;

        const x =
          ripple.x + Math.cos(angle) * currentRadius;

        const y =
          ripple.y + Math.sin(angle) * currentRadius;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.closePath();

      ctx.strokeStyle = `rgba(117, 214, 195, ${0.34 * fade * ripple.strength})`;
      ctx.lineWidth = 1.4;
      ctx.shadowColor = "rgba(117, 214, 195, 0.35)";
      ctx.shadowBlur = 8;

      ctx.stroke();

      ctx.shadowBlur = 0;

      // Reflejo secundario de la onda
      ctx.beginPath();
      ctx.arc(
        ripple.x,
        ripple.y,
        Math.max(radius - 5, 0),
        0,
        Math.PI * 2
      );

      ctx.strokeStyle = `rgba(22, 139, 138, ${0.12 * fade})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const animate = (time) => {
      const delta = previousTime
        ? Math.min((time - previousTime) / 1000, 0.05)
        : 0;

      previousTime = time;

      ctx.clearRect(0, 0, width, height);


      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];

        ripple.age += delta;

        if (ripple.age > ripple.life) {
          ripples.splice(i, 1);
          continue;
        }

        drawRipple(ripple);
      }

      animationFrame = requestAnimationFrame(animate);
    };

    resizeCanvas();

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerdown", handlePointerDown);

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);

      resizeObserver.disconnect();

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="water-effect"
      aria-hidden="true"
    />
  );
}
