import React, { useRef, useEffect } from 'react';

const NetworkBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let constellationParticles = [];
    
    // Setup
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init(); // Re-init to recenter the constellation
    };
    
    window.addEventListener('resize', resizeCanvas);

    // Mouse Interaction
    let mouse = { x: null, y: null, radius: 250 };
    const handleMouseMove = (event) => {
      mouse.x = event.x;
      mouse.y = event.y;
    };
    const handleMouseOut = () => {
      mouse.x = null;
      mouse.y = null;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);

    class Particle {
      constructor(baseX, baseY, isConstellation = false) {
        this.baseX = baseX;
        this.baseY = baseY;
        this.x = baseX;
        this.y = baseY;
        this.isConstellation = isConstellation;
        this.size = isConstellation ? Math.random() * 2 + 3 : Math.random() * 2 + 1;
        this.density = (Math.random() * 30) + 1;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.02 + 0.01;
      }
      
      draw() {
        ctx.fillStyle = this.isConstellation ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 255, 255, 0.9)'; // White for scorpio, cyan for bg
        ctx.shadowBlur = this.isConstellation ? 15 : 10;
        ctx.shadowColor = this.isConstellation ? '#ffffff' : '#00ffff';
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
        
        ctx.shadowBlur = 0;
      }
      
      update() {
        // Natural floating orbit around base position
        this.angle += this.speed;
        let floatRadius = this.isConstellation ? 10 : 35; // Constellation moves less
        let targetX = this.baseX + Math.cos(this.angle) * floatRadius;
        let targetY = this.baseY + Math.sin(this.angle) * floatRadius;

        // Aggressive Mouse repulsion
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (mouse.x != null && mouse.y != null && distance < mouse.radius) {
          let forceDirectionX = dx / distance;
          let forceDirectionY = dy / distance;
          let force = (mouse.radius - distance) / mouse.radius;
          let directionX = forceDirectionX * force * this.density * 3;
          let directionY = forceDirectionY * force * this.density * 3;
          
          this.x -= directionX;
          this.y -= directionY;
        } else {
          // Smooth rubber-band return to floating target
          this.x += (targetX - this.x) * 0.06;
          this.y += (targetY - this.y) * 0.06;
        }
      }
    }

    const scorpioPoints = [
      { x: -0.15, y: -0.25 }, // 0: Left Claw
      { x: -0.08, y: -0.15 }, // 1: Left Claw Base
      { x: 0.00, y: -0.28 },  // 2: Top Claw
      { x: -0.02, y: -0.15 }, // 3: Top Claw Base
      { x: 0.15, y: -0.25 },  // 4: Right Claw
      { x: 0.06, y: -0.12 },  // 5: Right Claw Base
      { x: 0.00, y: -0.02 },  // 6: Heart (Antares)
      { x: 0.01, y: 0.08 },   // 7: Body
      { x: 0.04, y: 0.18 },   // 8: Body
      { x: 0.09, y: 0.28 },   // 9: Tail Curve
      { x: 0.18, y: 0.34 },   // 10: Tail Bottom
      { x: 0.28, y: 0.30 },   // 11: Tail Up
      { x: 0.32, y: 0.20 },   // 12: Stinger Base
      { x: 0.26, y: 0.14 }    // 13: Stinger Barb
    ];

    const scorpioEdges = [
      [0, 1], [1, 6], [2, 3], [3, 6], [4, 5], [5, 6], 
      [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13]
    ];

    const init = () => {
      particles = [];
      constellationParticles = [];
      
      let cx = canvas.width / 2;
      let cy = canvas.height / 2;
      let scale = Math.min(canvas.width, canvas.height);

      // 1. Create Scorpio Constellation
      scorpioPoints.forEach(pt => {
        let bx = cx + pt.x * scale;
        let by = cy + pt.y * scale;
        let p = new Particle(bx, by, true);
        constellationParticles.push(p);
        particles.push(p);
      });

      // 2. Create Random Background Particles
      let numberOfParticles = (canvas.width * canvas.height) / 10000;
      numberOfParticles = Math.min(numberOfParticles, 100); // Cap for performance
      
      for (let i = 0; i < numberOfParticles; i++) {
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        particles.push(new Particle(x, y, false));
      }
    };

    // Ensure initial setup
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update & Draw all particles
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      // Draw explicit Scorpio lines
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      scorpioEdges.forEach(([startIdx, endIdx]) => {
        let p1 = constellationParticles[startIdx];
        let p2 = constellationParticles[endIdx];
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw faint background network lines
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        if (particles[i].isConstellation) continue; // Keep constellation clean
        
        for (let j = i + 1; j < particles.length; j++) {
          if (particles[j].isConstellation) continue;

          let dx = particles[i].x - particles[j].x;
          let dy = particles[i].y - particles[j].y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 255, 255, ${0.15 * (1 - distance/120)})`;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.closePath();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.9
      }}
    />
  );
};

export default NetworkBackground;
