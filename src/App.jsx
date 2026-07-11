import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Linkedin, Mail, ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react';
import profilePhoto from './assets/profile.jpg';

const TRANSLATIONS = {
  en: {
    dir: 'ltr',
    nav: { about: 'about', skills: 'skills', projects: 'projects', contact: 'contact' },
    eyebrow: 'Assiut, Egypt · Full-Stack Developer',
    name: 'Mohamed El-Taher',
    heroLead: 'I build backend systems that',
    heroTrail: 'under pressure — real auth, real data, real deadlines.',
    rotateWords: ['scale', 'adapt', 'hold up', 'just work'],
    ctaPrimary: 'View projects',
    ctaSecondary: 'Get in touch',
    aboutLabel: '01 — About',
    aboutHeading: 'Building things that connect.',
    aboutP1: "I'm a full-stack developer based in Assiut, working across the Node.js and Python ecosystems. My focus sits at the point where backend architecture meets real data: authentication and permissions that actually hold up, and analytics that don't fall apart the moment the input changes shape.",
    aboutP2: "I'm a graduate of Information Systems from the Faculty of Computers and Information, Assiut University — which is also where most of my project ideas started, usually as a tool I wished already existed for a course or a team.",
    facts: [
      { dt: 'Based in', dd: 'Assiut, Egypt' },
      { dt: 'Graduated', dd: 'Information Systems, Assiut University' },
      { dt: 'Core stack', dd: 'Node.js · React · MongoDB · Python' },
      { dt: 'Currently', dd: 'Building GradeOS' },
    ],
    skillsLabel: '02 — Skills',
    skillsHeading: 'The stack, in four parts.',
    categories: [
      { id: 'backend', label: 'Backend', color: '#5CD6C0', skills: ['Node.js', 'Express', 'JWT & RBAC', 'REST APIs'] },
      { id: 'frontend', label: 'Frontend', color: '#9B8AFB', skills: ['React', 'Vite', 'Vanilla JS'] },
      { id: 'data', label: 'Data & Analytics', color: '#F0B85E', skills: ['MongoDB', 'Python', 'Streamlit', 'Pandas'] },
      { id: 'tools', label: 'Infra & Tools', color: '#8892A6', skills: ['Railway', 'Vercel', 'Git', 'Brevo API'] },
    ],
    projectsLabel: '03 — Projects',
    projectsHeading: "Things I've shipped.",
    projects: [
      {
        id: '01',
        name: 'GradeOS',
        tagline: 'Student grades management system',
        stack: ['Node.js', 'Express', 'MongoDB', 'React', 'JWT', 'Brevo API'],
        points: [
          "Role-based access control with JWT authentication for admins, teachers and students.",
          "OTP email verification for student sign-up, moved to Brevo's HTTP API after Railway blocked outbound SMTP.",
          "GPA calculation, filtering and CRUD APIs, deployed on Railway and Vercel.",
        ],
      },
      {
        id: '02',
        name: 'Educational Analytics',
        tagline: 'Universal analytics for any dataset',
        stack: ['Python', 'Streamlit', 'MongoDB', 'Pandas'],
        points: [
          "Rebuilt from a fixed student schema into a dynamic system that reads any CSV.",
          "Automatic column-type inference maps uploaded data into two MongoDB collections.",
          "Browser-based upload, so a new dataset never requires touching the code.",
        ],
      },
      {
        id: '03',
        name: 'OrderFlow',
        tagline: 'AI-powered order management',
        stack: ['AI', 'E-commerce', 'Team project'],
        points: [
          "Built with team Robotix as an Information Systems graduation project.",
          "Order management pipeline aimed at the Egyptian e-commerce market.",
          "Presented as a full technical and business walkthrough to a review panel.",
        ],
      },
    ],
    contactLabel: '04 — Contact',
    contactHeading: "Let's build something.",
    contactP: 'Open to full-stack roles, collaborations, and anything involving messy data, access control, or turning a spreadsheet into a real system.',
    footer: '© 2026 Mohamed El-Taher. Built with React & three.js.',
    footerHint: 'drag or click the graph in the hero',
  },
  ar: {
    dir: 'rtl',
    nav: { about: 'نبذة', skills: 'المهارات', projects: 'المشاريع', contact: 'تواصل' },
    eyebrow: 'أسيوط، مصر · مطور Full-Stack',
    name: 'محمد الطاهر',
    heroLead: 'بابني أنظمة باك إند',
    heroTrail: 'تحت الضغط — مصادقة حقيقية، بيانات حقيقية، مواعيد نهائية حقيقية.',
    rotateWords: ['تكبر', 'تتأقلم', 'تصمد', 'تشتغل بس'],
    ctaPrimary: 'شوف المشاريع',
    ctaSecondary: 'تواصل معايا',
    aboutLabel: '٠١ — نبذة',
    aboutHeading: 'بابني حاجات بتوصل ببعض.',
    aboutP1: 'أنا مطور full-stack من أسيوط، بشتغل على نظامي Node.js وPython. تركيزي الأساسي بيكون في النقطة اللي فيها بنية الباك إند بتقابل البيانات الحقيقية: صلاحيات ومصادقة بتصمد فعلاً، وتحليلات مش بتنهار أول ما شكل البيانات يتغير.',
    aboutP2: 'أنا خريج نظم معلومات من كلية الحاسبات والمعلومات، جامعة أسيوط — وهي كمان المكان اللي جت منه أغلب أفكار مشاريعي، غالبًا كأداة كنت محتاجها في مادة أو مشروع فريق.',
    facts: [
      { dt: 'مقيم في', dd: 'أسيوط، مصر' },
      { dt: 'خريج', dd: 'نظم المعلومات، جامعة أسيوط' },
      { dt: 'الأدوات الأساسية', dd: 'Node.js · React · MongoDB · Python' },
      { dt: 'حاليًا', dd: 'بابني GradeOS' },
    ],
    skillsLabel: '٠٢ — المهارات',
    skillsHeading: 'الـ Stack في أربع أجزاء.',
    categories: [
      { id: 'backend', label: 'الباك إند', color: '#5CD6C0', skills: ['Node.js', 'Express', 'JWT & RBAC', 'REST APIs'] },
      { id: 'frontend', label: 'الفرونت إند', color: '#9B8AFB', skills: ['React', 'Vite', 'Vanilla JS'] },
      { id: 'data', label: 'البيانات والتحليلات', color: '#F0B85E', skills: ['MongoDB', 'Python', 'Streamlit', 'Pandas'] },
      { id: 'tools', label: 'البنية التحتية والأدوات', color: '#8892A6', skills: ['Railway', 'Vercel', 'Git', 'Brevo API'] },
    ],
    projectsLabel: '٠٣ — المشاريع',
    projectsHeading: 'حاجات عملتها فعلاً.',
    projects: [
      {
        id: '01',
        name: 'GradeOS',
        tagline: 'نظام إدارة درجات الطلاب',
        stack: ['Node.js', 'Express', 'MongoDB', 'React', 'JWT', 'Brevo API'],
        points: [
          'نظام صلاحيات على أساس الأدوار باستخدام JWT للأدمن والمدرسين والطلاب.',
          "توثيق OTP عبر الإيميل لتسجيل الطلاب، اتحول لـ Brevo API بعد ما Railway منع الـ SMTP الصادر.",
          'حساب المعدل التراكمي، فلترة، وAPIs كاملة، متنشرة على Railway وVercel.',
        ],
      },
      {
        id: '02',
        name: 'Educational Analytics',
        tagline: 'تحليلات عامة لأي مجموعة بيانات',
        stack: ['Python', 'Streamlit', 'MongoDB', 'Pandas'],
        points: [
          'اتبنى من جديد من نظام ثابت لبيانات الطلاب لنظام ديناميكي بيقرأ أي ملف CSV.',
          'استنتاج نوع العمود تلقائيًا بيوزع البيانات المرفوعة على كولكشنين في MongoDB.',
          'رفع الملفات من المتصفح مباشرة، فمفيش داعي تلمس الكود عشان تضيف بيانات جديدة.',
        ],
      },
      {
        id: '03',
        name: 'OrderFlow',
        tagline: 'إدارة طلبات مدعومة بالذكاء الاصطناعي',
        stack: ['AI', 'E-commerce', 'Team project'],
        points: [
          'اتعمل مع فريق Robotix كمشروع تخرج نظم المعلومات.',
          'نظام إدارة طلبات مستهدف السوق المصري للتجارة الإلكترونية.',
          'اتعرض كعرض تقني وتجاري كامل قدام لجنة تحكيم.',
        ],
      },
    ],
    contactLabel: '٠٤ — تواصل',
    contactHeading: 'يلا نبني حاجة مع بعض.',
    contactP: 'متاح لوظائف full-stack، وتعاون على مشاريع، وأي حاجة فيها بيانات فوضوية، صلاحيات وصول، أو تحويل ملف إكسل لنظام حقيقي.',
    footer: '© 2026 محمد الطاهر. اتبنى باستخدام React وthree.js.',
    footerHint: 'اسحب أو دوس على الرسمة في الهيرو',
  },
};

function makeGlowTexture(hex) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, hex + 'ff');
  grad.addColorStop(0.35, hex + '88');
  grad.addColorStop(1, hex + '00');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function makeRingTexture(hex) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = hex;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 8, 0, Math.PI * 2);
  ctx.stroke();
  return new THREE.CanvasTexture(canvas);
}

const GRAPH_STRUCTURE = [
  { id: 'backend', color: '#5CD6C0', skillCount: 4 },
  { id: 'frontend', color: '#9B8AFB', skillCount: 3 },
  { id: 'data', color: '#F0B85E', skillCount: 4 },
  { id: 'tools', color: '#8892A6', skillCount: 4 },
];

function GraphCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0.3, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const graph = new THREE.Group();
    scene.add(graph);

    const coreColor = '#FFD98A';
    const edgeColor = new THREE.Color('#333B4A');

    const coreGeo = new THREE.SphereGeometry(0.22, 24, 24);
    const coreMat = new THREE.MeshBasicMaterial({ color: coreColor });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    graph.add(coreMesh);

    const coreGlowMat = new THREE.SpriteMaterial({ map: makeGlowTexture(coreColor), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const coreGlow = new THREE.Sprite(coreGlowMat);
    coreGlow.scale.set(1.4, 1.4, 1.4);
    coreMesh.add(coreGlow);

    const edgePositions = [];
    const particles = [];
    const clickable = [];
    const ripples = [];

    const catCount = GRAPH_STRUCTURE.length;
    GRAPH_STRUCTURE.forEach((cat, i) => {
      const angle = (i / catCount) * Math.PI * 2;
      const radius = 2.5;
      const y = Math.sin(angle * 2) * 0.5;
      const pos = new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);

      const geo = new THREE.SphereGeometry(0.15, 20, 20);
      const mat = new THREE.MeshBasicMaterial({ color: cat.color });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      mesh.userData.color = cat.color;
      mesh.userData.baseScale = 1;
      graph.add(mesh);
      clickable.push(mesh);

      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture(cat.color), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow.scale.set(0.9, 0.9, 0.9);
      mesh.add(glow);

      edgePositions.push(0, 0, 0, pos.x, pos.y, pos.z);
      particles.push({ from: new THREE.Vector3(0, 0, 0), to: pos.clone(), speed: 0.16 + Math.random() * 0.08, offset: Math.random(), small: false });

      Array.from({ length: cat.skillCount }).forEach((_, j) => {
        const sAngle = angle + (j - (cat.skillCount - 1) / 2) * 0.5;
        const sRadius = radius + 1.5;
        const sY = y + Math.cos(j * 1.7) * 0.6;
        const sPos = new THREE.Vector3(Math.cos(sAngle) * sRadius, sY, Math.sin(sAngle) * sRadius);

        const sGeo = new THREE.SphereGeometry(0.07, 12, 12);
        const sMat = new THREE.MeshBasicMaterial({ color: cat.color, transparent: true, opacity: 0.85 });
        const sMesh = new THREE.Mesh(sGeo, sMat);
        sMesh.position.copy(sPos);
        sMesh.userData.color = cat.color;
        sMesh.userData.baseScale = 1;
        graph.add(sMesh);
        clickable.push(sMesh);

        edgePositions.push(pos.x, pos.y, pos.z, sPos.x, sPos.y, sPos.z);
        particles.push({ from: pos.clone(), to: sPos.clone(), speed: 0.1 + Math.random() * 0.08, offset: Math.random(), small: true });
      });
    });

    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
    const edgeMat = new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: 0.45 });
    const edges = new THREE.LineSegments(edgeGeo, edgeMat);
    graph.add(edges);

    const particleSprites = particles.map((p) => {
      const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture('#FFFFFF'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      const s = p.small ? 0.13 : 0.22;
      spr.scale.set(s, s, s);
      graph.add(spr);
      return { spr, ...p };
    });

    let dragging = false;
    let downX = 0, downY = 0, lastX = 0, lastY = 0;
    let rotX = 0.15, rotY = 0.4;
    let targetTiltX = 0, targetTiltY = 0;

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const spawnRipple = (mesh) => {
      const ringTex = makeRingTexture(mesh.userData.color);
      const ring = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 1 }));
      ring.position.copy(mesh.position);
      ring.scale.set(0.3, 0.3, 0.3);
      graph.add(ring);
      ripples.push({ mesh, ring, start: performance.now() / 1000 });
    };

    const onDown = (e) => {
      dragging = true;
      downX = lastX = e.clientX;
      downY = lastY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onUp = (e) => {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (moved < 6) {
        const rect = mount.getBoundingClientRect();
        ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(clickable, false);
        if (hits.length) spawnRipple(hits[0].object);
      }
      dragging = false;
      renderer.domElement.style.cursor = 'grab';
    };
    const onMove = (e) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX; lastY = e.clientY;
        rotY += dx * 0.005;
        rotX = Math.max(-0.9, Math.min(0.9, rotX + dy * 0.005));
      } else {
        const rect = mount.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        if (nx >= -1.4 && nx <= 1.4 && ny >= -1.4 && ny <= 1.4) {
          targetTiltY = nx * 0.18;
          targetTiltX = ny * 0.12;
        }
      }
    };
    const el = renderer.domElement;
    el.style.cursor = 'grab';
    el.style.touchAction = 'none';
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointermove', onMove);

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let raf;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const now = performance.now() / 1000;

      if (!dragging && !reduceMotion) rotY += 0.0018;

      graph.rotation.x += (rotX + targetTiltX - graph.rotation.x) * 0.06;
      graph.rotation.y += (rotY + targetTiltY - graph.rotation.y) * 0.06;

      if (!reduceMotion) {
        graph.position.y = Math.sin(t * 0.6) * 0.16;
        graph.rotation.z = Math.sin(t * 0.3) * 0.05;
        coreGlowMat.color.setHSL(0.12 + Math.sin(t * 0.4) * 0.03, 0.75, 0.72);
      }

      const pulse = 1 + Math.sin(t * 2) * 0.08;
      coreMesh.scale.setScalar(pulse);

      if (!reduceMotion) {
        particleSprites.forEach((p) => {
          const tt = (t * p.speed + p.offset) % 1;
          p.spr.position.lerpVectors(p.from, p.to, tt);
          p.spr.material.opacity = Math.sin(tt * Math.PI);
        });
      } else {
        particleSprites.forEach((p) => { p.spr.material.opacity = 0; });
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        const age = now - r.start;
        const dur = 0.7;
        if (age > dur) {
          graph.remove(r.ring);
          r.ring.material.map.dispose();
          r.ring.material.dispose();
          r.mesh.scale.setScalar(r.mesh.userData.baseScale);
          ripples.splice(i, 1);
          continue;
        }
        const p = age / dur;
        r.mesh.scale.setScalar(1 + Math.sin(p * Math.PI) * 0.7);
        r.ring.scale.setScalar(0.3 + p * 2.4);
        r.ring.material.opacity = 1 - p;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointermove', onMove);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (obj.material.map) obj.material.map.dispose();
          obj.material.dispose();
        }
      });
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="mp-graph" aria-hidden="true" />;
}

function MagneticButton({ className, onClick, children }) {
  const ref = useRef(null);

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };
  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
    el.style.transform = 'translate(0px, 0px)';
    setTimeout(() => { if (el) el.style.transition = ''; }, 400);
  };
  const handleClick = (e) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'mp-ripple';
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      el.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    }
    if (onClick) onClick();
  };

  return (
    <button
      ref={ref}
      className={className}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}

function SkillCard({ cat }) {
  const ref = useRef(null);

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(700px) rotateX(${-py * 14}deg) rotateY(${px * 14}deg) translateY(-8px)`;
  };
  const onMouseLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = '';
  };

  return (
    <div
      ref={ref}
      className="mp-skill-card"
      style={{ '--dot': cat.color }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <h3><span className="mp-dot" style={{ background: cat.color }} />{cat.label}</h3>
      <ul>
        {cat.skills.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </div>
  );
}

function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        setPct(max > 0 ? (h.scrollTop / max) * 100 : 0);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="mp-progress" style={{ width: `${pct}%` }} />;
}

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0, rx: 0, ry: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (coarse) return;
    setEnabled(true);

    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    const onOver = (e) => {
      if (e.target.closest && e.target.closest('a, button, .mp-skill-card, .mp-project, .mp-graph')) {
        ringRef.current && ringRef.current.classList.add('mp-cursor-grow');
      }
    };
    const onOut = (e) => {
      if (e.target.closest && e.target.closest('a, button, .mp-skill-card, .mp-project, .mp-graph')) {
        ringRef.current && ringRef.current.classList.remove('mp-cursor-grow');
      }
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);

    let raf;
    const loop = () => {
      pos.current.rx += (pos.current.x - pos.current.rx) * 0.18;
      pos.current.ry += (pos.current.y - pos.current.ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.current.rx}px, ${pos.current.ry}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  return (
    <>
      <div ref={dotRef} className="mp-cursor-dot" />
      <div ref={ringRef} className="mp-cursor-ring" />
    </>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('mp-theme');
    if (saved) return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return window.localStorage.getItem('mp-lang') || 'en';
  });
  const heroRef = useRef(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    window.localStorage.setItem('mp-theme', theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem('mp-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', t.dir);
  }, [lang]);

  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % t.rotateWords.length), 2200);
    return () => clearInterval(id);
  }, [lang]);

  useEffect(() => {
    const sections = document.querySelectorAll('.mp-reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('mp-in');
        });
      },
      { threshold: 0.15 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty('--mx', `${x}%`);
      hero.style.setProperty('--my', `${y}%`);
    };
    hero.addEventListener('mousemove', onMove);
    return () => hero.removeEventListener('mousemove', onMove);
  }, []);

  const scrollTo = (id) => {
    setNavOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`mp-root ${theme === 'light' ? 'mp-light' : ''} ${lang === 'ar' ? 'mp-rtl' : ''}`} dir={t.dir}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Cairo:wght@400;500;600;700;800&display=swap');

        .mp-root {
          --bg: #0F1216;
          --panel: #161a20;
          --panel-2: #1b2028;
          --border: #262c36;
          --text: #E4E7EC;
          --muted: #94A0B2;
          --cyan: #5CD6C0;
          --violet: #9B8AFB;
          --amber: #F0B85E;
          --grey: #8892A6;
          --gold: #FFD98A;
          font-family: 'Inter', sans-serif;
          background: var(--bg);
          color: var(--text);
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
          cursor: none;
          transition: background 0.35s ease, color 0.35s ease;
        }
        .mp-root.mp-light {
          --bg: #F7F7F5;
          --panel: #FFFFFF;
          --panel-2: #F0F0EE;
          --border: #E2E1DD;
          --text: #1C1D1F;
          --muted: #6B6D72;
          --cyan: #1B9C86;
          --violet: #6E5CDB;
          --amber: #B9791E;
          --grey: #5B6472;
          --gold: #B9791E;
        }
        .mp-root.mp-light .mp-btn-primary { color: #FFFFFF; }
        .mp-root.mp-light .mp-blob { opacity: 0.12; }
        .mp-root * { box-sizing: border-box; }
        .mp-display { font-family: 'Bricolage Grotesque', sans-serif; }
        .mp-mono { font-family: 'JetBrains Mono', monospace; }

        .mp-root.mp-rtl { font-family: 'Cairo', sans-serif; }
        .mp-root.mp-rtl .mp-display,
        .mp-root.mp-rtl .mp-eyebrow,
        .mp-root.mp-rtl .mp-section-label,
        .mp-root.mp-rtl .mp-nav-links button,
        .mp-root.mp-rtl .mp-logo,
        .mp-root.mp-rtl .mp-project-id,
        .mp-root.mp-rtl .mp-fact dt,
        .mp-root.mp-rtl .mp-btn,
        .mp-root.mp-rtl .mp-kv a {
          font-family: 'Cairo', sans-serif;
        }
        .mp-root.mp-rtl .mp-fact-list { border-left: none; border-right: 2px solid var(--border); padding-left: 0; padding-right: 20px; }
        .mp-root.mp-rtl .mp-project { border-left: none; border-right: 3px solid transparent; }
        .mp-root.mp-rtl .mp-project:hover { border-right-color: var(--gold); }
        .mp-root.mp-rtl .mp-kv a:hover { transform: translateX(-8px); }
        .mp-root.mp-rtl .mp-kv a svg:last-child { margin-left: 0; margin-right: auto; }

        .mp-nav-controls { display: flex; align-items: center; gap: 10px; }
        .mp-toggle-btn {
          display: inline-flex; align-items: center; justify-content: center;
          width: 36px; height: 36px; border-radius: 8px;
          background: var(--panel); border: 1px solid var(--border); color: var(--text);
          cursor: none; transition: border-color 0.2s, transform 0.2s, background 0.2s;
        }
        .mp-toggle-btn:hover { border-color: var(--cyan); transform: translateY(-2px); }
        .mp-lang-btn { font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 600; letter-spacing: 0.03em; }

        @media (pointer: coarse) {
          .mp-root { cursor: auto; }
        }

        .mp-cursor-dot {
          position: fixed; top: 0; left: 0; width: 6px; height: 6px; border-radius: 50%;
          background: var(--gold); pointer-events: none; z-index: 200; margin: -3px;
        }
        .mp-cursor-ring {
          position: fixed; top: 0; left: 0; width: 34px; height: 34px; border-radius: 50%;
          border: 1.5px solid var(--cyan); pointer-events: none; z-index: 199; margin: -17px;
          transition: width 0.25s ease, height 0.25s ease, margin 0.25s ease, border-color 0.25s ease, background 0.25s ease;
        }
        .mp-cursor-ring.mp-cursor-grow {
          width: 56px; height: 56px; margin: -28px; background: rgba(92,214,192,0.08); border-color: var(--gold);
        }

        .mp-progress {
          position: fixed; top: 0; left: 0; height: 3px; z-index: 201;
          background: linear-gradient(90deg, var(--cyan), var(--violet), var(--amber));
        }

        @keyframes mp-fade-up {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes mp-word-in {
          from { opacity: 0; transform: translateY(10px) rotateX(70deg); }
          to { opacity: 1; transform: translateY(0) rotateX(0deg); }
        }
        @keyframes mp-float-blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(24px, -34px) scale(1.08); }
        }
        @keyframes mp-wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-10deg); }
          75% { transform: rotate(10deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .mp-blob { animation: none !important; }
          * { animation-duration: 0.001ms !important; }
        }

        .mp-ambient-layer { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
        .mp-blob {
          position: absolute; border-radius: 50%; filter: blur(70px); opacity: 0.18;
          animation: mp-float-blob 14s ease-in-out infinite;
        }
        .mp-blob-1 { width: 380px; height: 380px; background: var(--cyan); top: -100px; left: -80px; }
        .mp-blob-2 { width: 320px; height: 320px; background: var(--violet); top: 10%; right: -80px; animation-delay: -5s; animation-duration: 18s; }
        .mp-blob-3 { width: 300px; height: 300px; background: var(--amber); top: 45%; left: 10%; animation-delay: -9s; animation-duration: 16s; }
        .mp-blob-4 { width: 260px; height: 260px; background: var(--violet); bottom: 10%; right: 15%; animation-delay: -3s; animation-duration: 20s; }
        .mp-blob-5 { width: 340px; height: 340px; background: var(--cyan); bottom: -80px; left: 30%; animation-delay: -12s; animation-duration: 17s; }

        .mp-nav {
          position: sticky; top: 0; z-index: 50;
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 6vw;
          background: rgba(15,18,22,0.7);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
        }
        .mp-logo { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 19px; letter-spacing: 0.01em; display: inline-block; }
        .mp-logo:hover { animation: mp-wiggle 0.5s ease; }
        .mp-logo span { color: var(--gold); }
        .mp-nav-links { display: flex; gap: 30px; }
        .mp-nav-links button {
          position: relative; background: none; border: none; color: var(--muted); font-size: 14px;
          font-family: 'JetBrains Mono', monospace; cursor: none; letter-spacing: 0.03em;
          transition: color 0.25s; padding: 4px 0;
        }
        .mp-nav-links button::after {
          content: ''; position: absolute; left: 0; bottom: -2px; width: 0; height: 1px;
          background: var(--cyan); transition: width 0.25s ease;
        }
        .mp-nav-links button:hover, .mp-nav-links button:focus-visible { color: var(--text); }
        .mp-nav-links button:hover::after, .mp-nav-links button:focus-visible::after { width: 100%; }
        .mp-nav-toggle { display: none; background: none; border: none; color: var(--text); cursor: none; }

        @media (max-width: 720px) {
          .mp-nav-links { display: none; }
          .mp-nav-toggle { display: block; }
          .mp-nav-links.mp-open {
            display: flex; flex-direction: column; position: absolute; top: 62px; left: 0; right: 0;
            background: var(--panel); padding: 20px 6vw; border-bottom: 1px solid var(--border); gap: 18px; z-index: 60;
            animation: mp-fade-up 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          }
        }

        .mp-hero {
          position: relative; z-index: 1;
          display: grid; grid-template-columns: 1.1fr 1fr; align-items: center;
          gap: 40px; padding: 8vh 6vw 6vh; min-height: 88vh; overflow: hidden;
        }
        .mp-hero::before {
          content: ''; position: absolute; inset: 0; z-index: -1;
          background: radial-gradient(500px circle at var(--mx, 50%) var(--my, 30%), rgba(92,214,192,0.08), transparent 70%);
          transition: background 0.1s;
        }
        @media (max-width: 900px) {
          .mp-hero { grid-template-columns: 1fr; padding-top: 4vh; }
        }
        .mp-hero > * { min-width: 0; max-width: 100%; }
        .mp-eyebrow {
          font-family: 'JetBrains Mono', monospace; color: var(--cyan); font-size: 13px;
          letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 18px; display: block;
          opacity: 0; animation: mp-fade-up 0.7s ease forwards;
        }
        .mp-hero h1 {
          font-size: clamp(42px, 7vw, 76px); line-height: 1.02; margin: 0 0 20px;
          font-weight: 700;
          opacity: 0; animation: mp-fade-up 0.7s ease 0.12s forwards;
        }
        .mp-hero p {
          color: var(--muted); font-size: 18px; line-height: 1.65; max-width: 46ch; margin: 0 0 30px;
          opacity: 0; animation: mp-fade-up 0.7s ease 0.24s forwards;
        }
        .mp-rotate-word {
          display: inline-block; color: var(--cyan); font-family: 'JetBrains Mono', monospace;
          font-weight: 600; animation: mp-word-in 0.45s ease;
        }
        .mp-hero-cta {
          display: flex; gap: 16px; flex-wrap: wrap;
          opacity: 0; animation: mp-fade-up 0.7s ease 0.36s forwards;
        }
        .mp-btn {
          position: relative; overflow: hidden;
          font-family: 'JetBrains Mono', monospace; font-size: 14px; padding: 13px 22px;
          border-radius: 4px; cursor: none; display: inline-flex; align-items: center; gap: 8px;
          transition: background 0.2s, border-color 0.2s, box-shadow 0.2s;
          border: 1px solid var(--border); background: transparent; color: var(--text);
        }
        .mp-btn:hover { border-color: var(--cyan); }
        .mp-btn-primary { background: var(--gold); color: #14110A; border-color: var(--gold); font-weight: 600; }
        .mp-btn-primary:hover { background: #ffe4ab; box-shadow: 0 8px 24px rgba(255,217,138,0.25); }
        .mp-btn:focus-visible, .mp-nav-links button:focus-visible { outline: 2px solid var(--cyan); outline-offset: 2px; }
        .mp-ripple {
          position: absolute; border-radius: 50%; background: rgba(255,255,255,0.5);
          transform: translate(-50%, -50%); width: 8px; height: 8px; pointer-events: none;
          animation: mp-ripple-anim 0.6s ease-out forwards;
        }
        @keyframes mp-ripple-anim {
          to { width: 260px; height: 260px; opacity: 0; }
        }

        .mp-graph {
          width: 100%; height: 460px;
          opacity: 0; animation: mp-fade-up 0.9s ease 0.2s forwards;
        }
        @media (max-width: 900px) { .mp-graph { height: 340px; } }

        .mp-section { position: relative; z-index: 1; padding: 10vh 6vw; border-top: 1px solid var(--border); }
        .mp-section-label {
          font-family: 'JetBrains Mono', monospace; color: var(--muted); font-size: 13px;
          letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 14px; display: block;
        }
        .mp-section h2 { font-size: clamp(28px, 4vw, 40px); margin: 0 0 30px; font-weight: 600; }

        .mp-reveal { opacity: 0; transition: opacity 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .mp-reveal-up { transform: translateY(32px); }
        .mp-reveal-left { transform: translateX(-50px); }
        .mp-reveal-right { transform: translateX(50px); }
        .mp-reveal-scale { transform: scale(0.9); }
        .mp-reveal.mp-in { opacity: 1; transform: translate(0, 0) scale(1); }

        .mp-about-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 50px; }
        @media (max-width: 800px) { .mp-about-grid { grid-template-columns: 1fr; } }
        .mp-about-grid p { color: var(--muted); font-size: 17px; line-height: 1.75; margin-bottom: 16px; }

        .mp-hero-name-row { display: flex; align-items: center; gap: 22px; flex-wrap: nowrap; }
        .mp-hero-name-row h1 { flex: 1 1 auto; min-width: 0; }
        .mp-hero-avatar {
          width: clamp(140px, 15vw, 230px); height: clamp(140px, 15vw, 230px);
          border-radius: 50%; overflow: hidden; flex-shrink: 0;
          border: 2px solid var(--border); background: var(--panel);
          opacity: 0; animation: mp-fade-up 0.7s ease 0.12s forwards;
          box-shadow: 0 8px 24px rgba(0,0,0,0.25);
        }
        .mp-hero-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }

        @media (max-width: 640px) {
          .mp-hero-content { display: flex; flex-direction: column; align-items: stretch; text-align: center; width: 100%; max-width: 100%; min-width: 0; }
          .mp-eyebrow { width: 100%; max-width: 100%; overflow-wrap: break-word; }
          .mp-hero-name-row { flex-direction: column; gap: 16px; align-items: center; width: 100%; max-width: 100%; min-width: 0; }
          .mp-hero-name-row h1 { flex: none; width: 100%; max-width: 100%; min-width: 0; overflow-wrap: break-word; word-break: break-word; }
          .mp-hero-avatar { width: 132px; height: 132px; }
          .mp-hero p { max-width: 40ch; width: 100%; margin-left: auto; margin-right: auto; overflow-wrap: break-word; }
          .mp-hero-cta { justify-content: center; width: 100%; max-width: 100%; }
        }
        @media (max-width: 400px) {
          .mp-hero-avatar { width: 110px; height: 110px; }
        }

        .mp-fact-list { border-left: 2px solid var(--border); padding-left: 20px; }
        .mp-fact { margin-bottom: 18px; }
        .mp-fact dt { font-family: 'JetBrains Mono', monospace; color: var(--cyan); font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; }
        .mp-fact dd { margin: 4px 0 0; color: var(--text); font-size: 15px; }

        .mp-skills-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        @media (max-width: 900px) { .mp-skills-grid { grid-template-columns: repeat(2, 1fr); } }
        .mp-skill-card {
          background: var(--panel); border: 1px solid var(--border); border-radius: 8px; padding: 22px;
          border-top: 3px solid var(--dot);
          opacity: 0; transform: translateY(24px) scale(0.94);
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease, opacity 0.4s ease;
        }
        .mp-reveal.mp-in .mp-skill-card { opacity: 1; transform: none; }
        .mp-skills-grid .mp-skill-card:nth-child(1) { transition-delay: 0ms; }
        .mp-skills-grid .mp-skill-card:nth-child(2) { transition-delay: 90ms; }
        .mp-skills-grid .mp-skill-card:nth-child(3) { transition-delay: 180ms; }
        .mp-skills-grid .mp-skill-card:nth-child(4) { transition-delay: 270ms; }
        .mp-skill-card:hover { box-shadow: 0 16px 32px rgba(0,0,0,0.35); }
        .mp-skill-card h3 { font-size: 15px; margin: 0 0 14px; display: flex; align-items: center; gap: 8px; font-family: 'Bricolage Grotesque', sans-serif; }
        .mp-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--dot); display: inline-block; }
        .mp-skill-card ul { list-style: none; margin: 0; padding: 0; }
        .mp-skill-card li {
          font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--muted);
          padding: 6px 0; border-bottom: 1px solid var(--border); transition: color 0.2s;
        }
        .mp-skill-card li:last-child { border-bottom: none; }
        .mp-skill-card:hover li { color: var(--text); }

        .mp-projects { display: flex; flex-direction: column; gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
        .mp-project {
          background: var(--panel); padding: 32px; display: grid; grid-template-columns: 90px 1.3fr 1fr; gap: 30px;
          border-left: 3px solid transparent;
          opacity: 0; transform: translateX(40px);
          transition: border-color 0.25s ease, background 0.25s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s ease;
        }
        .mp-reveal.mp-in .mp-project { opacity: 1; transform: none; }
        .mp-projects .mp-project:nth-child(1) { transition-delay: 0ms; }
        .mp-projects .mp-project:nth-child(2) { transition-delay: 120ms; }
        .mp-projects .mp-project:nth-child(3) { transition-delay: 240ms; }
        .mp-project:hover { border-left-color: var(--gold); background: var(--panel-2); }
        @media (max-width: 900px) { .mp-project { grid-template-columns: 1fr; } }
        .mp-project-id { font-family: 'JetBrains Mono', monospace; color: var(--muted); font-size: 13px; }
        .mp-project h3 { font-size: 22px; margin: 0 0 6px; font-family: 'Bricolage Grotesque', sans-serif; }
        .mp-project .mp-tagline { color: var(--amber); font-size: 14px; margin: 0 0 16px; font-family: 'JetBrains Mono', monospace; }
        .mp-project ul { margin: 0; padding-left: 18px; color: var(--muted); font-size: 14.5px; line-height: 1.7; }
        .mp-stack { display: flex; flex-wrap: wrap; gap: 8px; align-content: flex-start; }
        .mp-chip {
          font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--text);
          background: var(--panel-2); border: 1px solid var(--border); padding: 5px 10px; border-radius: 4px;
          height: fit-content; transition: transform 0.2s, border-color 0.2s;
        }
        .mp-chip:hover { transform: translateY(-3px); border-color: var(--cyan); }

        .mp-contact { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
        @media (max-width: 800px) { .mp-contact { grid-template-columns: 1fr; } }
        .mp-contact p { color: var(--muted); font-size: 17px; line-height: 1.7; max-width: 42ch; }
        .mp-kv { display: flex; flex-direction: column; gap: 14px; }
        .mp-kv a {
          display: flex; align-items: center; gap: 12px; color: var(--text); text-decoration: none;
          font-family: 'JetBrains Mono', monospace; font-size: 15px; padding: 14px 18px;
          background: var(--panel); border: 1px solid var(--border); border-radius: 8px;
          transition: border-color 0.2s, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s;
        }
        .mp-kv a:hover { border-color: var(--cyan); transform: translateX(8px); background: var(--panel-2); }
        .mp-kv a svg:first-child { transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .mp-kv a:hover svg:first-child { transform: scale(1.2) rotate(-10deg); }
        .mp-kv a svg:last-child { margin-left: auto; opacity: 0.5; transition: transform 0.2s, opacity 0.2s; }
        .mp-kv a:hover svg:last-child { opacity: 1; transform: translate(3px, -3px); }

        .mp-footer {
          position: relative; z-index: 1;
          padding: 26px 6vw; border-top: 1px solid var(--border);
          display: flex; justify-content: space-between; color: var(--muted);
          font-family: 'JetBrains Mono', monospace; font-size: 12.5px; flex-wrap: wrap; gap: 8px;
        }
      `}</style>

      <CustomCursor />
      <ScrollProgress />

      <div className="mp-ambient-layer">
        <div className="mp-blob mp-blob-1" />
        <div className="mp-blob mp-blob-2" />
        <div className="mp-blob mp-blob-3" />
        <div className="mp-blob mp-blob-4" />
        <div className="mp-blob mp-blob-5" />
      </div>

      <nav className="mp-nav">
        <div className="mp-logo">MT<span>.</span>dev</div>
        <div className={`mp-nav-links ${navOpen ? 'mp-open' : ''}`}>
          <button onClick={() => scrollTo('about')}>{t.nav.about}</button>
          <button onClick={() => scrollTo('skills')}>{t.nav.skills}</button>
          <button onClick={() => scrollTo('projects')}>{t.nav.projects}</button>
          <button onClick={() => scrollTo('contact')}>{t.nav.contact}</button>
        </div>
        <div className="mp-nav-controls">
          <button
            className="mp-toggle-btn"
            onClick={() => setTheme((th) => (th === 'dark' ? 'light' : 'dark'))}
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="mp-toggle-btn mp-lang-btn"
            onClick={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
            aria-label="Toggle language"
            title={lang === 'en' ? 'العربية' : 'English'}
          >
            {lang === 'en' ? 'AR' : 'EN'}
          </button>
          <button className="mp-nav-toggle" onClick={() => setNavOpen(!navOpen)} aria-label="Toggle menu">
            {navOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <section className="mp-hero" ref={heroRef}>
        <div className="mp-hero-content">
          <span className="mp-eyebrow">{t.eyebrow}</span>
          <div className="mp-hero-name-row">
            <h1 className="mp-display">{t.name}</h1>
            <div className="mp-hero-avatar">
              <img src={profilePhoto} alt={t.name} />
            </div>
          </div>
          <p>
            {t.heroLead} <span className="mp-rotate-word" key={wordIndex}>{t.rotateWords[wordIndex]}</span> {t.heroTrail}
          </p>
          <div className="mp-hero-cta">
            <MagneticButton className="mp-btn mp-btn-primary" onClick={() => scrollTo('projects')}>
              {t.ctaPrimary} <ArrowUpRight size={16} />
            </MagneticButton>
            <MagneticButton className="mp-btn" onClick={() => scrollTo('contact')}>
              {t.ctaSecondary}
            </MagneticButton>
          </div>
        </div>
        <GraphCanvas />
      </section>

      <section id="about" className="mp-section mp-reveal mp-reveal-left">
        <span className="mp-section-label">{t.aboutLabel}</span>
        <h2 className="mp-display">{t.aboutHeading}</h2>
        <div className="mp-about-grid">
          <div>
            <p>{t.aboutP1}</p>
            <p>{t.aboutP2}</p>
          </div>
          <dl className="mp-fact-list">
            {t.facts.map((f) => (
              <div className="mp-fact" key={f.dt}><dt>{f.dt}</dt><dd>{f.dd}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="skills" className="mp-section mp-reveal mp-reveal-scale">
        <span className="mp-section-label">{t.skillsLabel}</span>
        <h2 className="mp-display">{t.skillsHeading}</h2>
        <div className="mp-skills-grid">
          {t.categories.map((cat) => <SkillCard cat={cat} key={cat.id} />)}
        </div>
      </section>

      <section id="projects" className="mp-section mp-reveal mp-reveal-right">
        <span className="mp-section-label">{t.projectsLabel}</span>
        <h2 className="mp-display">{t.projectsHeading}</h2>
        <div className="mp-projects">
          {t.projects.map((p) => (
            <div className="mp-project" key={p.id}>
              <div className="mp-project-id">{p.id}</div>
              <div>
                <h3 className="mp-display">{p.name}</h3>
                <p className="mp-tagline">{p.tagline}</p>
                <ul>
                  {p.points.map((pt, i) => <li key={i}>{pt}</li>)}
                </ul>
              </div>
              <div className="mp-stack">
                {p.stack.map((s) => <span className="mp-chip" key={s}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mp-section mp-reveal mp-reveal-up">
        <span className="mp-section-label">{t.contactLabel}</span>
        <h2 className="mp-display">{t.contactHeading}</h2>
        <div className="mp-contact">
          <p>{t.contactP}</p>
          <div className="mp-kv">
            <a href="mailto:mohamedeltaher043@gmail.com">
              <Mail size={18} /> mohamedeltaher043@gmail.com <ArrowUpRight size={16} />
            </a>
            <a href="https://www.linkedin.com/in/mohamed-eltaher-a23b8633b?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} /> linkedin.com/in/mohamed-eltaher-a23b8633b <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <footer className="mp-footer">
        <span>{t.footer}</span>
        <span>{t.footerHint}</span>
      </footer>
    </div>
  );
}