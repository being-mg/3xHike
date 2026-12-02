import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { useInView } from "framer-motion";

export default function PhysicsPlayground() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    if (!sceneRef.current || !isInView) return;

    const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint, Query } = Matter;
    const engine = Engine.create();
    const world = engine.world;

    const width = window.innerWidth;
    const height = sceneRef.current.offsetHeight;

    const render = Render.create({
      element: sceneRef.current,
      engine: engine,
      options: {
        width,
        height,
        wireframes: false,
        background: "transparent",
        pixelRatio: window.devicePixelRatio,
      },
    });

    // Boundaries
    const ground = Bodies.rectangle(width / 2, height + 50, width, 100, { isStatic: true });
    const leftWall = Bodies.rectangle(-50, height / 2, 100, height, { isStatic: true });
    const rightWall = Bodies.rectangle(width + 50, height / 2, 100, height, { isStatic: true });
    Composite.add(world, [ground, leftWall, rightWall]);

    // Create falling elements
    const labels = ["insta", "phone number", "address", "what's app", "email", "lets talk"];
    const colors = ["#000000", "#00d2ff", "#FFFFFF", "#000000", "#00d2ff"];
    const shapes: Matter.Body[] = [];

    // Add specific label shapes
    for (let i = 0; i < 30; i++) {
      const label = labels[i % labels.length];
      const x = Math.random() * width;
      const y = -Math.random() * 3000 - 200;
      const color = colors[i % colors.length];
      const strokeStyle = color === "#000000" ? "#00d2ff" : "#FFFFFF";
      
      // Calculate width based on text length
      const textWidth = label.length * 12 + 40;
      const body = Bodies.rectangle(x, y, textWidth, 50, {
        restitution: 0.4,
        friction: 0.5,
        chamfer: { radius: 25 },
        label: label, // Store label in the body
        render: { 
          fillStyle: color,
          strokeStyle: strokeStyle,
          lineWidth: color === "#000000" ? 2 : 1
        }
      });
      
      shapes.push(body);
    }
    Composite.add(world, shapes);

    // Draw text on bodies
    Matter.Events.on(render, 'afterRender', () => {
      const context = render.context;
      const bodies = Composite.allBodies(world);

      context.font = "600 13px 'Plus Jakarta Sans', sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";

      bodies.forEach((body) => {
        if (body.label && labels.includes(body.label)) {
          const { x, y } = body.position;
          context.save();
          context.translate(x, y);
          context.rotate(body.angle);
          context.fillStyle = (body.render.fillStyle === "#000000") ? "#00d2ff" : "#000000";
          context.fillText(body.label.toUpperCase(), 0, 0);
          context.restore();
        }
      });
    });

    // Mouse control
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });
    Composite.add(world, mouseConstraint);

    let isDragging = false;

    Matter.Events.on(mouseConstraint, "startdrag", () => {
      isDragging = true;
    });

    Matter.Events.on(mouseConstraint, "enddrag", () => {
      isDragging = false;
    });

    // Custom event to handle pointer-events toggle and clicks
    let mouseDownPos = { x: 0, y: 0 };
    let mouseDownTime = 0;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (!render.canvas) return;
      
      const rect = render.canvas.getBoundingClientRect();
      let clientX, clientY;
      
      if ('touches' in e) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }
      
      const mouseX = clientX - rect.left;
      const mouseY = clientY - rect.top;
      
      mouseDownPos = { x: mouseX, y: mouseY };
      mouseDownTime = Date.now();
      
      const bodies = Composite.allBodies(world);
      const clickedBodies = Query.point(bodies, { x: mouseX, y: mouseY });
      
      if (clickedBodies.length > 0) {
        setIsInteractive(true);
      }
    };

    const handlePointerUp = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) {
        setIsInteractive(false);
      }
      
      if (!render.canvas) return;
      
      const rect = render.canvas.getBoundingClientRect();
      let clientX, clientY;
      
      if ('changedTouches' in e) {
        clientX = e.changedTouches[0].clientX;
        clientY = e.changedTouches[0].clientY;
      } else {
        clientX = (e as MouseEvent).clientX;
        clientY = (e as MouseEvent).clientY;
      }
      
      const mouseX = clientX - rect.left;
      const mouseY = clientY - rect.top;
      
      const dx = mouseX - mouseDownPos.x;
      const dy = mouseY - mouseDownPos.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const timeElapsed = Date.now() - mouseDownTime;
      
      // If the mouse hasn't moved much and it was a quick interaction, treat it as a click
      if (distance < 10 && timeElapsed < 500) {
        const bodies = Composite.allBodies(world);
        const clickedBodies = Query.point(bodies, { x: mouseX, y: mouseY });
        
        if (clickedBodies.length > 0) {
          const clickedBody = clickedBodies[0];
          
          // Visual feedback: slight pulse
          Matter.Body.scale(clickedBody, 1.1, 1.1);
          setTimeout(() => {
            Matter.Body.scale(clickedBody, 1/1.1, 1/1.1);
          }, 100);

          // Handle specific label clicks safely without window.open
          const openHref = (href: string, external = false) => {
            const link = document.createElement("a");
            link.href = href;
            if (external) {
              link.target = "_blank";
              link.rel = "noopener noreferrer";
            }
            link.click();
          };

          if (clickedBody.label === "phone number") {
            openHref("tel:+919140659614");
          } else if (clickedBody.label === "email") {
            openHref("mailto:3xhike@gmail.com");
          } else if (clickedBody.label === "insta") {
            openHref("https://instagram.com/3xhike", true);
          } else if (clickedBody.label === "what's app") {
            openHref("https://wa.me/919140659614", true);
          } else if (clickedBody.label === "address") {
            openHref("https://maps.app.goo.gl/G66bRERuH19HD4FZ8", true);
          }
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!render.canvas) return;
      
      const rect = render.canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      const bodies = Composite.allBodies(world);
      const hoveredBodies = Query.point(bodies, { x: mouseX, y: mouseY });
      
      if (hoveredBodies.length > 0) {
        setIsInteractive(true);
        const body = hoveredBodies[0];
        const clickableLabels = ["phone number", "email", "insta", "what's app", "address"];
        if (body.label && clickableLabels.includes(body.label)) {
          document.body.style.cursor = "pointer";
        } else {
          document.body.style.cursor = "grab";
        }
      } else {
        if (!isDragging) {
          setIsInteractive(false);
          document.body.style.cursor = "default";
        }
      }
    };

    // We need to listen on the window or a parent to catch the initial click
    window.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("mouseup", handlePointerUp);
    window.addEventListener("touchstart", handlePointerDown, { passive: false });
    window.addEventListener("touchend", handlePointerUp);
    window.addEventListener("mousemove", handleMouseMove);

    const runner = Runner.create();
    Runner.run(runner, engine);
    Render.run(render);

    const handleResize = () => {
      if (!sceneRef.current) return;
      const newWidth = window.innerWidth;
      const newHeight = sceneRef.current.offsetHeight;
      render.canvas.width = newWidth;
      render.canvas.height = newHeight;
      Matter.Body.setPosition(ground, { x: newWidth / 2, y: newHeight + 50 });
      Matter.Body.setPosition(rightWall, { x: newWidth + 50, y: newHeight / 2 });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("mouseup", handlePointerUp);
      window.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("touchend", handlePointerUp);
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.style.cursor = "default";
      Render.stop(render);
      Runner.stop(runner);
      Engine.clear(engine);
      render.canvas.remove();
    };
  }, [isInView]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-[100] pointer-events-none overflow-hidden">
      <div 
        ref={sceneRef} 
        className={`w-full h-full transition-opacity duration-1000 ${isInView ? "opacity-100" : "opacity-0"} ${isInteractive ? "pointer-events-auto" : "pointer-events-none"}`}
        style={{ pointerEvents: isInteractive ? "auto" : "none" }}
      />
    </div>
  );
}

