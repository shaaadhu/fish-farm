/// <reference types="vite/client" />
import React, { useState, useEffect, useRef } from 'react';
import {
  Fish,
  Droplets,
  Sparkles,
  ArrowUpRight,
  Instagram,
  Youtube,
  Facebook,
  MapPin,
  Navigation,
  ChevronLeft,
  ChevronRight,
  Phone,
  Waves,
  CheckCircle2,
  TreePine,
  Compass,
  Eye,
  Menu,
  X,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
  Feather,
  Sun,
  Moon,
  Play,
  Star,
  Mail
} from 'lucide-react';

// --- AUTO-LOAD GALLERY PHOTOS & VIDEOS FROM src/assets/gallery/ ---
const GALLERY_MODULES = import.meta.glob(
  './src/assets/gallery/*.{jpg,jpeg,png,webp,mp4,webm,JPG,JPEG,PNG,WEBP,MP4,WEBM}',
  { eager: true, import: 'default' }
) as Record<string, string>;

type GalleryGridItem =
  | { type: 'photo' | 'video'; src: string; caption: string }
  | { type: 'review'; initials: string; name: string; city: string; quote: string };

const formatGalleryCaption = (filePath: string): string => {
  const fileName = filePath.split('/').pop() || '';
  const baseName = fileName.replace(/\.[^.]+$/, '').replace(/^\d+[-_]?/, '');
  return baseName
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
};

const CUSTOMER_REVIEWS: Array<Extract<GalleryGridItem, { type: 'review' }>> = [
  {
    type: 'review',
    initials: 'AN',
    name: 'Arjun Nair',
    city: 'Bengaluru, KA',
    quote:
      'Ordered two pairs of Scarlet Crimson Endlers to Bengaluru. Packing was spotless and every fish arrived active, vibrant, and settled into my planted tank within hours.'
  },
  {
    type: 'review',
    initials: 'PM',
    name: 'Priya Menon',
    city: 'Kochi, KL',
    quote:
      'Received my Sapphire Blue Moscow pair in insulated oxygen bags. Zero stress during transit, rich metallic coloration right out of the bag, and great pre-dispatch video updates.'
  },
  {
    type: 'review',
    initials: 'KS',
    name: 'Karthik Subramanian',
    city: 'Chennai, TN',
    quote:
      'Strong, healthy home-bred strains raised in clean spring water. My Emerald Top-Sword Wild guppies started feeding within an hour and are thriving in my outdoor tub.'
  }
];

const GALLERY_MEDIA_ITEMS: Array<Extract<GalleryGridItem, { type: 'photo' | 'video' }>> = Object.entries(
  GALLERY_MODULES
)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([filePath, src]) => ({
    type: /\.(mp4|webm)$/i.test(filePath) ? 'video' : 'photo',
    src,
    caption: formatGalleryCaption(filePath)
  }));

// --- SOCIAL CHANNEL CONFIGURATION ---
const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/midhula_farm_hut/',
  youtube: 'https://www.youtube.com/@Midhula_Farm_Hut',
  facebook: 'https://www.facebook.com/people/Midhula-Farm-Hut'
};

const MAPS_LINK = "https://www.google.com/maps/place/Midhula+Farm+Hut/@10.3974253,76.3461262,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba7f91940835a23:0x2cdafc117da5a927!8m2!3d10.3974253!4d76.3461262!16s%2Fg%2F11jdh34gzb?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D";
const FARM_ADDRESS = "Midhula Farm Hut, Nooluvally, Mupliyam - Chembuchira Rd, Keralam 680312";

// --- NATURAL SHORT-TAIL & WILD ENDLER GUPPY PALETTES ---
const WILD_GUPPY_PALETTES = [
  {
    name: 'Wild Stream Endler',
    bodyPrimary: '#93a392',
    bodySecondary: '#e0dfd5',
    accentColor: '#e76f51', // Bright orange flank stripe
    emeraldFlank: '#2a9d8f', // Metallic iridescent green patch
    blackSpots: true,
    tailPrimary: 'rgba(231, 111, 81, 0.75)',
    tailBorder: '#264653',
    glow: '#86efac'
  },
  {
    name: 'Wild River Silver-Blue',
    bodyPrimary: '#a8dadc',
    bodySecondary: '#f1faee',
    accentColor: '#457b9d',
    emeraldFlank: '#2ec4b6',
    blackSpots: true,
    tailPrimary: 'rgba(69, 123, 157, 0.75)',
    tailBorder: '#1d3557',
    glow: '#67e8f9'
  },
  {
    name: 'Tiger Spade Wild Type',
    bodyPrimary: '#b08968',
    bodySecondary: '#ede0d4',
    accentColor: '#e09f3e',
    emeraldFlank: '#588157',
    blackSpots: true,
    tailPrimary: 'rgba(224, 159, 62, 0.8)',
    tailBorder: '#3d2614',
    glow: '#fef08a'
  },
  {
    name: 'Emerald Top-Sword Wild',
    bodyPrimary: '#606c38',
    bodySecondary: '#fefae0',
    accentColor: '#d4a373',
    emeraldFlank: '#38b000',
    blackSpots: false,
    tailPrimary: 'rgba(56, 176, 0, 0.7)',
    tailBorder: '#283618',
    glow: '#a7f3d0'
  },
  {
    name: 'Opal Stream Female (Natural Translucent)',
    bodyPrimary: '#bfc0c0',
    bodySecondary: '#ffffff',
    accentColor: '#f4a261',
    emeraldFlank: '#84a59d',
    blackSpots: false,
    tailPrimary: 'rgba(216, 226, 220, 0.65)',
    tailBorder: '#6c757d',
    glow: '#e2e8f0'
  },
  {
    name: 'Scarlet Crimson Wild Endler (Red)',
    bodyPrimary: '#881337', // Deep crimson ruby body
    bodySecondary: '#fecdd3', // Soft rose iridescent shimmer
    accentColor: '#ef4444', // Radiant scarlet flame flank streak
    emeraldFlank: '#b91c1c', // Metallic ruby-red iridescent patch
    blackSpots: true,
    tailPrimary: 'rgba(239, 68, 68, 0.85)', // Vivid fiery red short tail
    tailBorder: '#4c0519', // Deep maroon border
    glow: '#f87171'
  },
  {
    name: 'Midnight Obsidian Wild Type (Black)',
    bodyPrimary: '#18181b', // Velvet charcoal black body
    bodySecondary: '#3f3f46', // Metallic smoke-graphite sheen
    accentColor: '#52525b', // Smoked silver-slate flank streak
    emeraldFlank: '#09090b', // Glossy obsidian jet sheen
    blackSpots: true,
    tailPrimary: 'rgba(24, 24, 27, 0.85)', // Translucent smoke-black short tail
    tailBorder: '#000000', // Jet black border
    glow: '#71717a'
  }
];

// --- REALISTIC SHORT-TAIL GUPPY WITH NATURAL ANATOMY & AGILE FLICK HYDRODYNAMICS ---
class ShortTailGuppy {
  x: number = 0;
  y: number = 0;
  palette: any;
  numJoints: number = 8;
  jointDist: number = 4;
  joints: Array<{ x: number; y: number }> = [];
  angle: number = 0;
  baseSpeed: number = 1.3;
  speed: number = 1.3;
  burstTimer: number = 0;
  tailWave: number = 0;
  tailWaveSpeed: number = 0.22;
  tailLength: number = 12;
  tailSpread: number = 8;
  depth: number = 0.5;

  constructor(w: number, h: number, index: number) {
    this.x = (w * 0.2) + Math.random() * (w * 0.6);
    this.y = (h * 0.2) + Math.random() * (h * 0.6);
    this.palette = WILD_GUPPY_PALETTES[index % WILD_GUPPY_PALETTES.length];

    // Slender, natural body proportions (8 articulated vertebrae)
    this.numJoints = 8;
    this.jointDist = 3.6 + Math.random() * 0.8; // Compact spine
    this.joints = [];
    for (let i = 0; i < this.numJoints; i++) {
      this.joints.push({ x: this.x - i * this.jointDist, y: this.y });
    }

    this.angle = Math.random() * Math.PI * 2;
    // Wild guppies are nimble with rapid burst flicks
    this.baseSpeed = 1.3 + Math.random() * 0.8;
    this.speed = this.baseSpeed;
    this.burstTimer = Math.random() * 80;
    this.tailWave = Math.random() * 100;
    this.tailWaveSpeed = 0.22 + Math.random() * 0.1;

    // Small, realistic tail size (compact round/spade fan, only 10-14px)
    this.tailLength = 11 + Math.random() * 3.5;
    this.tailSpread = 7 + Math.random() * 2.5;

    this.depth = 0.4 + Math.random() * 0.6; // depth layer
  }

  update(width, height, mouse, sectionTheme) {
    // Burst and glide locomotion typical of small Poecilia
    this.burstTimer--;
    if (this.burstTimer <= 0) {
      this.burstTimer = 60 + Math.random() * 120;
      this.speed = this.baseSpeed * (1.8 + Math.random() * 1.2); // Quick dart kick
    } else {
      // Natural water friction drag
      this.speed += (this.baseSpeed - this.speed) * 0.04;
    }

    this.tailWave += this.tailWaveSpeed * (this.speed / this.baseSpeed);

    // Pointer flee reaction (quick evasive dart)
    let isFleeing = false;
    if (mouse.x !== null && mouse.y !== null) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      const fleeRadius = 140;

      if (dist < fleeRadius && dist > 1) {
        isFleeing = true;
        const fleeAngle = Math.atan2(dy, dx);
        const diff = fleeAngle - this.angle;
        this.angle += Math.sin(diff) * 0.28;
        this.speed = this.baseSpeed * 3.2; // Quick scatter dart
      }
    }

    // Gentle wandering & current alignment
    if (!isFleeing) {
      const currentAngle = sectionTheme === 'harvest' ? Math.PI * 0.2 : Math.sin(this.tailWave * 0.1) * 0.5;
      this.angle += (Math.random() - 0.5) * 0.12 + (currentAngle - this.angle) * 0.015;
    }

    // Velocity integration
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;

    // Boundary steering
    const pad = 60;
    if (this.x < pad) this.angle += 0.09;
    if (this.x > width - pad) this.angle -= 0.09;
    if (this.y < pad) this.angle += 0.09;
    if (this.y > height - pad) this.angle -= 0.09;

    // Seamless wrap
    if (this.x < -80) this.x = width + 40;
    if (this.x > width + 80) this.x = -40;
    if (this.y < -80) this.y = height + 40;
    if (this.y > height + 80) this.y = -40;

    // Spine Inverse Kinematics propagation with rapid small tail oscillation
    this.joints[0].x = this.x;
    this.joints[0].y = this.y;

    for (let i = 1; i < this.numJoints; i++) {
      const prev = this.joints[i - 1];
      const cur = this.joints[i];
      const angle = Math.atan2(cur.y - prev.y, cur.x - prev.x);

      // Fine sinusoidal wiggle focused on the rear 3 vertebrae
      const wiggleAmp = i > 4 ? (i - 4) * 0.55 : 0.15;
      const undulation = Math.sin(this.tailWave - i * 0.65) * wiggleAmp;

      cur.x = prev.x + Math.cos(angle) * this.jointDist + Math.cos(angle + Math.PI / 2) * (undulation * 0.25);
      cur.y = prev.y + Math.sin(angle) * this.jointDist + Math.sin(angle + Math.PI / 2) * (undulation * 0.25);
    }
  }

  draw(ctx, sectionTheme) {
    ctx.save();

    // Section Visibility & Atmospheric Blending
    let opacity = 0.75 + this.depth * 0.25;
    if (sectionTheme === 'story') {
      opacity *= 0.25; // Subtle under text cards
    } else if (sectionTheme === 'harvest') {
      opacity *= 0.9;
    } else if (sectionTheme === 'twilight') {
      opacity = 0.95; // Night water bioluminescence
    }

    ctx.globalAlpha = Math.min(Math.max(opacity, 0.18), 1.0);

    if (sectionTheme === 'twilight') {
      ctx.shadowBlur = 12;
      ctx.shadowColor = this.palette.glow;
    }

    const head = this.joints[0];
    const tailJoint = this.joints[this.numJoints - 1];
    const prevTail = this.joints[this.numJoints - 2];
    const tailAngle = Math.atan2(tailJoint.y - prevTail.y, tailJoint.x - prevTail.x);

    // 1. COMPACT NATURAL SHORT TAIL (ROUND / SPADE WILD FIN)
    ctx.save();
    ctx.translate(tailJoint.x, tailJoint.y);
    ctx.rotate(tailAngle);

    const flick = Math.sin(this.tailWave * 1.5) * 2.2;
    const tl = this.tailLength;
    const ts = this.tailSpread;

    // Small translucent fan gradient
    const tailGrad = ctx.createRadialGradient(0, 0, 2, tl, 0, tl * 1.2);
    tailGrad.addColorStop(0, this.palette.bodyPrimary);
    tailGrad.addColorStop(0.5, this.palette.tailPrimary);
    tailGrad.addColorStop(1, 'rgba(255, 255, 255, 0.15)');

    ctx.fillStyle = tailGrad;
    ctx.strokeStyle = this.palette.tailBorder;
    ctx.lineWidth = 0.6;

    // Natural round/spade-tail shape (not elongated)
    ctx.beginPath();
    ctx.moveTo(0, -1.8);
    // Upper contour
    ctx.bezierCurveTo(tl * 0.4, -ts * 0.9, tl * 0.8, -ts + flick, tl, -ts * 0.4 + flick);
    // Rounded paddle back edge
    ctx.quadraticCurveTo(tl * 1.15, flick, tl, ts * 0.4 + flick);
    // Lower contour
    ctx.bezierCurveTo(tl * 0.8, ts + flick, tl * 0.4, ts * 0.9, 0, 1.8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Natural fine fin rays (5 delicate striations)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 0.5;
    for (let r = -2; r <= 2; r++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(tl * 0.95, (r * (ts * 0.35)) + flick);
      ctx.stroke();
    }
    ctx.restore();

    // 2. SLENDER NATURAL GUPPY BODY CONTOUR
    const leftPoints = [];
    const rightPoints = [];

    // Realistic thickness taper: slender wild profile
    for (let i = 0; i < this.numJoints; i++) {
      const j = this.joints[i];
      const next = this.joints[Math.min(i + 1, this.numJoints - 1)];
      const segmentAngle = Math.atan2(next.y - j.y, next.x - j.x);
      const normal = segmentAngle + Math.PI / 2;

      // Realistic wild thickness: deepest at chest (index 1-2), slender peduncle at rear
      let thickness;
      if (i === 0) thickness = 2.4;
      else if (i === 1) thickness = 4.2; // Chest
      else if (i === 2) thickness = 4.0; // Belly
      else if (i === 3) thickness = 3.4;
      else if (i === 4) thickness = 2.8;
      else if (i === 5) thickness = 2.2;
      else thickness = 1.4; // Slender tail base

      leftPoints.push({
        x: j.x + Math.cos(normal) * thickness,
        y: j.y + Math.sin(normal) * thickness
      });
      rightPoints.push({
        x: j.x - Math.cos(normal) * thickness,
        y: j.y - Math.sin(normal) * thickness
      });
    }

    ctx.beginPath();
    ctx.moveTo(head.x, head.y);
    for (const pt of leftPoints) ctx.lineTo(pt.x, pt.y);
    ctx.lineTo(tailJoint.x, tailJoint.y);
    for (let i = rightPoints.length - 1; i >= 0; i--) ctx.lineTo(rightPoints[i].x, rightPoints[i].y);
    ctx.closePath();

    const bodyGrad = ctx.createLinearGradient(head.x, head.y, tailJoint.x, tailJoint.y);
    bodyGrad.addColorStop(0, '#f8fafc');
    bodyGrad.addColorStop(0.3, this.palette.bodyPrimary);
    bodyGrad.addColorStop(0.7, this.palette.bodySecondary);
    bodyGrad.addColorStop(1, this.palette.bodyPrimary);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // 3. WILD ENDLER MARKINGS: Iridescent Metallic Green Flank & Vivid Orange Spot
    const flankJoint = this.joints[2];
    const midJoint = this.joints[3];
    const bodyAngle = Math.atan2(midJoint.y - flankJoint.y, midJoint.x - flankJoint.x);

    ctx.save();
    ctx.translate(flankJoint.x, flankJoint.y);
    ctx.rotate(bodyAngle);

    // Metallic emerald shine spot (classic wild guppy feature)
    ctx.fillStyle = this.palette.emeraldFlank;
    ctx.beginPath();
    ctx.ellipse(1, 0, 4, 1.8, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Vivid Endler orange stripe
    ctx.fillStyle = this.palette.accentColor;
    ctx.beginPath();
    ctx.ellipse(-2, -0.6, 2.8, 1.2, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Wild camo black spot
    if (this.palette.blackSpots) {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(3.5, 0.5, 1.1, 0, Math.PI * 2);
      ctx.arc(-4, 0.2, 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Small dorsal fin (compact round fan on back)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.strokeStyle = this.palette.tailBorder;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(-1, -2.5);
    ctx.quadraticCurveTo(-3, -7.5 + Math.sin(this.tailWave) * 1.2, -7, -3.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();

    // 4. PECTORAL FINS & EYES AT HEAD
    const gillJoint = this.joints[1];
    const headAngle = Math.atan2(head.y - gillJoint.y, head.x - gillJoint.x);

    ctx.save();
    ctx.translate(gillJoint.x, gillJoint.y);
    ctx.rotate(headAngle);

    // Rapid fluttering pectoral fins
    const finFlutter = Math.sin(this.tailWave * 2.2) * 0.45;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.beginPath();
    ctx.ellipse(0.5, -4.5, 3.8, 1.6, -Math.PI / 4 + finFlutter, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0.5, 4.5, 3.8, 1.6, Math.PI / 4 - finFlutter, 0, Math.PI * 2);
    ctx.fill();

    // Realistic natural eye with golden iris & dark pupil
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(4, -1.8, 1.5, 0, Math.PI * 2);
    ctx.arc(4, 1.8, 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(4.3, -1.8, 0.9, 0, Math.PI * 2);
    ctx.arc(4.3, 1.8, 0.9, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    ctx.restore();
  }
}

// --- 3 TO 5 SUBTLE GUPPY RIVERBED STONES (PRESERVES FOREGROUND CONTRAST) ---
class GuppyStone {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rotation: number;

  constructor(x: number, y: number, rx: number, ry: number, rotation: number) {
    this.x = x;
    this.y = y;
    this.rx = rx;
    this.ry = ry;
    this.rotation = rotation;
  }

  draw(ctx, isDark) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);

    // 1. Soft ambient underwater shadow (diffused, low opacity so text remains readable)
    ctx.save();
    ctx.shadowColor = isDark ? 'rgba(0, 0, 0, 0.4)' : 'rgba(100, 116, 139, 0.15)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.rx, this.ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = isDark ? 'rgba(15, 20, 28, 0.5)' : 'rgba(203, 213, 225, 0.5)';
    ctx.fill();
    ctx.restore();

    // 2. Smooth 3D radial gradient (harmonizes with background theme)
    const grad = ctx.createRadialGradient(
      -this.rx * 0.3, -this.ry * 0.3, this.rx * 0.1,
      0, 0, Math.max(this.rx, this.ry)
    );

    if (isDark) {
      grad.addColorStop(0, '#384434'); // Highlight from underwater sanctuary lamp
      grad.addColorStop(0.65, '#222B20'); // Natural nocturnal stone tone
      grad.addColorStop(1, '#111710'); // Dark riverbed edge
    } else {
      grad.addColorStop(0, '#FFFDF7'); // Sunlit pebble sheen
      grad.addColorStop(0.65, '#EFE8D6'); // Smooth daytime river stone
      grad.addColorStop(1, '#D8D2C0'); // Soft shadowed rim
    }

    ctx.beginPath();
    ctx.ellipse(0, 0, this.rx, this.ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // 3. Delicate mineral rim sheen
    ctx.strokeStyle = isDark ? 'rgba(169, 185, 159, 0.28)' : 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = isDark ? 1.0 : 0.8;
    ctx.stroke();

    ctx.restore();
  }
}

// --- CORNER HANGING PLANTS & OVERHANGING RIVER CANOPY VINES ---
class CornerHangingPlants {
  corner: string;
  vines: any[];

  constructor(corner: string, width: number, height: number) {
    this.corner = corner; // 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
    this.vines = [];
    const count = 4 + Math.floor(Math.random() * 3); // 4-6 trailing fronds

    for (let i = 0; i < count; i++) {
      let originX, originY, baseAngle;
      if (corner === 'top-left') {
        originX = Math.random() * 90;
        originY = Math.random() * 50;
        baseAngle = (Math.PI / 4) + (Math.random() - 0.5) * 0.35; // Hanging down-right
      } else if (corner === 'top-right') {
        originX = width - Math.random() * 90;
        originY = Math.random() * 50;
        baseAngle = (Math.PI * 3 / 4) + (Math.random() - 0.5) * 0.35; // Hanging down-left
      } else if (corner === 'bottom-left') {
        originX = Math.random() * 80;
        originY = height - Math.random() * 40;
        baseAngle = (-Math.PI / 4) + (Math.random() - 0.5) * 0.35; // Floating up-right
      } else {
        originX = width - Math.random() * 80;
        originY = height - Math.random() * 40;
        baseAngle = (-Math.PI * 3 / 4) + (Math.random() - 0.5) * 0.35; // Floating up-left
      }

      this.vines.push({
        originX,
        originY,
        baseAngle,
        length: 120 + Math.random() * 110,
        leafCount: 7 + Math.floor(Math.random() * 4),
        waveSpeed: 0.012 + Math.random() * 0.01,
        waveOffset: Math.random() * Math.PI * 2,
        amplitude: 10 + Math.random() * 12
      });
    }
  }

  draw(ctx, time, isDark) {
    ctx.save();

    this.vines.forEach((v) => {
      ctx.save();
      ctx.translate(v.originX, v.originY);
      ctx.rotate(v.baseAngle);

      const segments = 5;
      const segLen = v.length / segments;
      const pts = [{ x: 0, y: 0 }];

      for (let s = 1; s <= segments; s++) {
        const sway = Math.sin(time * v.waveSpeed + v.waveOffset + s * 0.5) * (v.amplitude * (s / segments));
        pts.push({ x: sway, y: s * segLen });
      }

      // 1. Slender trailing vine stem
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let s = 1; s <= segments; s++) {
        ctx.lineTo(pts[s].x, pts[s].y);
      }
      ctx.strokeStyle = isDark ? 'rgba(34, 197, 94, 0.4)' : 'rgba(21, 128, 61, 0.5)';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // 2. Cascading translucent leaves along the vine
      for (let l = 1; l < v.leafCount; l++) {
        const t = l / v.leafCount;
        const segIdx = Math.min(Math.floor(t * segments), segments - 1);
        const nextIdx = segIdx + 1;
        const localT = (t * segments) - segIdx;
        const lx = pts[segIdx].x + (pts[nextIdx].x - pts[segIdx].x) * localT;
        const ly = pts[segIdx].y + (pts[nextIdx].y - pts[segIdx].y) * localT;

        const leafSize = (1 - t * 0.35) * (11 + (l % 2) * 4);
        const side = l % 2 === 0 ? 1 : -1;
        const leafAngle = (side * Math.PI / 3) + Math.sin(time * v.waveSpeed + l) * 0.2;

        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(leafAngle);

        // Soft botanical gradient with high transparency so foreground text contrast stays clean
        const leafGrad = ctx.createRadialGradient(0, 0, 1, 0, leafSize * 0.6, leafSize);
        if (isDark) {
          leafGrad.addColorStop(0, 'rgba(169, 185, 159, 0.55)');   // Luminous soft sage highlight from pool lamp
          leafGrad.addColorStop(0.7, 'rgba(44, 74, 54, 0.35)');  // Deep forest green body
          leafGrad.addColorStop(1, 'rgba(15, 20, 16, 0.2)');     // Nocturnal rim
        } else {
          leafGrad.addColorStop(0, 'rgba(215, 230, 195, 0.70)');  // Sun-drenched fresh leaf
          leafGrad.addColorStop(0.7, 'rgba(44, 74, 54, 0.45)');   // Clear stream forest green
          leafGrad.addColorStop(1, 'rgba(31, 51, 38, 0.25)');    // Natural leaf edge
        }

        ctx.beginPath();
        ctx.ellipse(0, leafSize * 0.5, leafSize * 0.32, leafSize * 0.65, 0, 0, Math.PI * 2);
        ctx.fillStyle = leafGrad;
        ctx.fill();

        ctx.strokeStyle = isDark ? 'rgba(169, 185, 159, 0.25)' : 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 0.5;
        ctx.stroke();

        ctx.restore();
      }

      ctx.restore();
    });

    ctx.restore();
  }
}

// Generate exactly 3-5 smooth resting stones and corner hanging plants
function generateBackgroundElements(width, height) {
  // Exactly 4 smooth guppy resting stones placed at non-intrusive coordinates
  const stones = [
    new GuppyStone(width * 0.16, height * 0.30, 48, 32, 0.4),
    new GuppyStone(width * 0.84, height * 0.26, 52, 36, -0.45),
    new GuppyStone(width * 0.22, height * 0.82, 44, 28, 0.75),
    new GuppyStone(width * 0.78, height * 0.76, 56, 38, -0.3)
  ];

  // Hanging corner plants framing the edges
  const cornerPlants = [
    new CornerHangingPlants('top-left', width, height),
    new CornerHangingPlants('top-right', width, height),
    new CornerHangingPlants('bottom-left', width, height),
    new CornerHangingPlants('bottom-right', width, height)
  ];

  return { stones, cornerPlants };
}

// --- FLUID CAUSTIC LIGHT RIPPLE PARTICLES (MURK EFFECT) ---
class FluidRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
  expandSpeed: number;

  constructor(x: number, y: number, speedMult = 1) {
    this.x = x;
    this.y = y;
    this.radius = 2;
    this.maxRadius = 110 * speedMult;
    this.opacity = 0.55;
    this.expandSpeed = 2.4 * speedMult;
  }
  update() {
    this.radius += this.expandSpeed;
    this.opacity -= 0.012;
  }
  draw(ctx, isDark) {
    if (this.opacity <= 0) return;
    ctx.save();
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.strokeStyle = isDark
      ? `rgba(169, 185, 159, ${this.opacity * 0.75})`
      : `rgba(44, 74, 54, ${this.opacity * 0.65})`;
    ctx.lineWidth = 1.6;
    if (isDark) {
      ctx.shadowBlur = 6;
      ctx.shadowColor = 'rgba(169, 185, 159, 0.5)';
    }
    ctx.stroke();
    ctx.restore();
  }
}

export default function App() {
  const canvasRef = useRef(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('midhula-theme');
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMedia, setActiveMedia] = useState<{ type: 'photo' | 'video'; src: string } | null>(null);
  const [isGalleryHovered, setIsGalleryHovered] = useState(false);
  const galleryScrollRef = useRef<HTMLDivElement>(null);

  // Smooth horizontal auto-switch when gallery has > 4 media items
  useEffect(() => {
    if (GALLERY_MEDIA_ITEMS.length <= 4 || isGalleryHovered || activeMedia) return;
    const el = galleryScrollRef.current;
    if (!el) return;

    const timer = window.setInterval(() => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 4) return;

      const step = Math.max(el.clientWidth * 0.5, 260);
      const nextLeft = el.scrollLeft + step;
      if (el.scrollLeft >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollTo({ left: Math.min(nextLeft, maxScroll), behavior: 'smooth' });
      }
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isGalleryHovered, activeMedia]);
  const mouseRef = useRef({ x: null, y: null, lastX: 0, lastY: 0, speed: 0 });
  const ripplesRef = useRef([]);
  const themeRef = useRef(theme);

  // Sync theme state with DOM data-theme attribute and localStorage
  useEffect(() => {
    themeRef.current = theme;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('midhula-theme', theme);
    } catch { }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const [guppyCategory, setGuppyCategory] = useState<'ALL' | 'WILD ENDLERS' | 'SHOW GRADE'>('ALL');

  // Setup Murk Fluid Canvas Animation Loop with 7 Short-Tail Guppies (including Red & Black varieties)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const getCanvasSize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      return {
        w: rect && rect.width > 0 ? Math.round(rect.width) : window.innerWidth,
        h: rect && rect.height > 0 ? Math.round(rect.height) : window.innerHeight
      };
    };

    const initialSize = getCanvasSize();
    let width = (canvas.width = initialSize.w);
    let height = (canvas.height = initialSize.h);

    // Initialize 3-5 background stones & corner hanging plants
    let bgElements = generateBackgroundElements(width, height);

    const onResize = () => {
      const { w, h } = getCanvasSize();
      width = canvas.width = w;
      height = canvas.height = h;
      bgElements = generateBackgroundElements(width, height);
    };
    window.addEventListener('resize', onResize);
    const resizeObserver = canvas.parentElement
      ? new ResizeObserver(onResize)
      : null;
    if (resizeObserver && canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Initialize exactly 7 realistic short-tail / wild guppy fishes (original 5 + red + black)
    const GUPPY_COUNT = 7;
    const guppyFlock = Array.from({ length: GUPPY_COUNT }, (_, index) => new ShortTailGuppy(width, height, index));

    // Suspended aquatic motes (sunlight-catching bubbles/dust by day, bioluminescent water sparks by night)
    const MOTE_COUNT = 24;
    const waterMotes = Array.from({ length: MOTE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.0 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.15 - Math.random() * 0.3,
      alpha: 0.2 + Math.random() * 0.55,
      pulseSpeed: 0.02 + Math.random() * 0.03,
      pulseOffset: Math.random() * Math.PI * 2
    }));

    // Pointer Tracker for Murk Fluid displacement (scoped to hero canvas)
    const onPointerMove = (e) => {
      const rawX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
      const rawY = e.clientY ?? (e.touches && e.touches[0]?.clientY);
      if (rawX !== undefined && rawY !== undefined) {
        const rect = canvas.getBoundingClientRect();
        const clientX = rawX - rect.left;
        const clientY = rawY - rect.top;

        if (clientX < 0 || clientX > rect.width || clientY < 0 || clientY > rect.height) {
          mouseRef.current.x = null;
          mouseRef.current.y = null;
          return;
        }

        const dx = clientX - (mouseRef.current.lastX ?? clientX);
        const dy = clientY - (mouseRef.current.lastY ?? clientY);
        const dist = Math.hypot(dx, dy);

        mouseRef.current = {
          x: clientX,
          y: clientY,
          lastX: clientX,
          lastY: clientY,
          speed: dist
        };

        // Create fluid ripples based on speed
        if (dist > 6 && Math.random() > 0.4) {
          ripplesRef.current.push(new FluidRipple(clientX, clientY, Math.min(dist / 10, 1.8)));
        }
      }
    };

    const onPointerLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);

    // Water Caustic Grid Clock
    let causticTime = 0;

    const render = () => {
      causticTime += 0.02;
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';

      // 1. BASE WATER COLUMN (FRESH SUNLIT DAY STREAM vs ILLUMINATED NOCTURNAL SANCTUARY STREAM)
      let bgGrad = ctx.createLinearGradient(0, 0, width, height);
      if (isDark) {
        // Deep nocturnal stream water under night sky
        bgGrad.addColorStop(0, '#090D0A');
        bgGrad.addColorStop(0.45, '#101612');
        bgGrad.addColorStop(1, '#070A08');
      } else {
        // Clear, sunlit botanical pond / river water matching --bg-surface-alt (#ECF5EF)
        bgGrad.addColorStop(0, '#F3FAF5');
        bgGrad.addColorStop(0.45, '#ECF5EF');
        bgGrad.addColorStop(1, '#DCECE2');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      if (!isDark) {
        // ==========================================
        // DAYTIME: NATURAL SUNLIGHT SHAFTS (GOD RAYS)
        // ==========================================
        ctx.save();
        const rayCount = 4;
        for (let r = 0; r < rayCount; r++) {
          const sway = Math.sin(causticTime * 0.4 + r * 1.5) * 35;
          const startX = width * (0.1 + r * 0.25) + sway;
          const rayW = width * 0.14;
          const rayGrad = ctx.createLinearGradient(startX, 0, startX + 160, height);
          rayGrad.addColorStop(0, 'rgba(255, 255, 255, 0.26)');
          rayGrad.addColorStop(0.35, 'rgba(236, 245, 239, 0.14)');
          rayGrad.addColorStop(0.8, 'rgba(220, 236, 226, 0.04)');
          rayGrad.addColorStop(1, 'rgba(220, 236, 226, 0)');

          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(startX - 40, 0);
          ctx.lineTo(startX + rayW + 40, 0);
          ctx.lineTo(startX + rayW + 220, height);
          ctx.lineTo(startX + 60, height);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      } else {
        // ==========================================
        // NIGHTTIME: UNDERWATER SANCTUARY LIGHTING & MOONBEAM ("WITH SOME LIGHTING")
        // ==========================================
        ctx.save();

        // Cool silver lunar light shaft slanting from top right
        const moonGrad = ctx.createLinearGradient(width * 0.72, 0, width * 0.58, height);
        moonGrad.addColorStop(0, 'rgba(165, 195, 215, 0.09)');
        moonGrad.addColorStop(0.5, 'rgba(140, 180, 205, 0.035)');
        moonGrad.addColorStop(1, 'rgba(10, 15, 12, 0)');
        ctx.fillStyle = moonGrad;
        ctx.beginPath();
        ctx.moveTo(width * 0.62, 0);
        ctx.lineTo(width * 0.88, 0);
        ctx.lineTo(width * 0.74, height);
        ctx.lineTo(width * 0.44, height);
        ctx.closePath();
        ctx.fill();

        // Submerged sanctuary lighting pools / ambient underwater landscape lamps
        const sanctuaryLights = [
          { x: width * 0.22, y: height * 0.36, r: 260, color: '169, 185, 159' }, // Stone cluster illumination
          { x: width * 0.76, y: height * 0.66, r: 290, color: '145, 180, 150' }, // Lower stream lantern
          { x: width * 0.50, y: height * 0.20, r: 200, color: '185, 195, 155' }  // Upper pool lamp
        ];

        sanctuaryLights.forEach((spot, idx) => {
          const pulse = 1 + Math.sin(causticTime * 0.7 + idx * 2.2) * 0.06;
          const rad = spot.r * pulse;
          const spotGrad = ctx.createRadialGradient(spot.x, spot.y, 4, spot.x, spot.y, rad);
          spotGrad.addColorStop(0, `rgba(${spot.color}, 0.22)`);
          spotGrad.addColorStop(0.35, `rgba(${spot.color}, 0.11)`);
          spotGrad.addColorStop(0.7, `rgba(${spot.color}, 0.035)`);
          spotGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

          ctx.fillStyle = spotGrad;
          ctx.beginPath();
          ctx.arc(spot.x, spot.y, rad, 0, Math.PI * 2);
          ctx.fill();

          // Submerged stone lantern glow emitter
          ctx.beginPath();
          ctx.arc(spot.x, spot.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 230, 0.65)';
          ctx.shadowBlur = 12;
          ctx.shadowColor = `rgba(${spot.color}, 0.8)`;
          ctx.fill();
          ctx.shadowBlur = 0;
        });

        ctx.restore();
      }

      // 2. SMOOTH RESTING RIVER STONES
      bgElements.stones.forEach((stone) => {
        stone.draw(ctx, isDark);
      });

      // 3. ORGANIC WATER CAUSTIC SIMULATION (DAYLIGHT SUN REFLECTIONS vs NIGHT WATER GLOW)
      ctx.save();
      ctx.globalAlpha = isDark ? 0.15 : 0.11;
      ctx.strokeStyle = isDark ? '#A9B99F' : '#15803D';
      ctx.lineWidth = isDark ? 1.3 : 1.1;

      const step = 80;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        for (let y = 0; y < height; y += 40) {
          const xOffset = Math.sin(y * 0.02 + causticTime + x * 0.01) * 16;
          if (y === 0) ctx.moveTo(x + xOffset, y);
          else ctx.lineTo(x + xOffset, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // 4. SUSPENDED AQUATIC MOTES (SUNLIGHT PARTICLES vs ILLUMINATED NOCTURNAL PLANKTON)
      ctx.save();
      waterMotes.forEach((m) => {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const pulse = Math.sin(causticTime * 2 + m.pulseOffset) * 0.2;
        const currentAlpha = Math.max(0.1, m.alpha + pulse);

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);

        if (isDark) {
          ctx.fillStyle = `rgba(169, 185, 159, ${currentAlpha * 0.65})`;
          ctx.shadowBlur = 6;
          ctx.shadowColor = 'rgba(169, 185, 159, 0.7)';
        } else {
          ctx.fillStyle = `rgba(255, 252, 235, ${currentAlpha * 0.45})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      });
      ctx.restore();

      // 5. FLUID RIPPLES
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const r = ripplesRef.current[i];
        r.update();
        r.draw(ctx, isDark);
        if (r.opacity <= 0) ripplesRef.current.splice(i, 1);
      }

      // 6. 7 SHORT-TAIL GUPPY AGENTS (NATURAL DAY SHIMMER vs NIGHT BIOLUMINESCENCE WITH LIGHTING)
      guppyFlock.forEach((guppy) => {
        guppy.update(width, height, mouseRef.current, isDark ? 'twilight' : 'day');
        guppy.draw(ctx, isDark ? 'twilight' : 'day');
      });

      // 7. CORNER HANGING PLANTS (Cascading foliage framing the viewport corners)
      bgElements.cornerPlants.forEach((cp) => {
        cp.draw(ctx, causticTime, isDark);
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  const openWhatsApp = (msg?: string) => {
    const text = encodeURIComponent(
      msg || "Hi Midhula Farm Hut, I would like to inquire about ordering live guppy varieties."
    );
    window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
  };

  return (
    <div
      className="relative min-h-screen font-sans selection:bg-[var(--accent-primary)] selection:text-white overflow-x-hidden transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)'
      }}
    >

      {/* FLOATING THEME SWITCH TOGGLE BUTTON (BOTTOM-LEFT CORNER) */}
      <button
        onClick={toggleTheme}
        aria-label="Switch Theme"
        title={theme === 'dark' ? "Switch to Fresh Organic Light Theme" : "Switch to Premium Organic Dark Theme"}
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 p-3.5 sm:p-4 rounded-full border shadow-2xl backdrop-blur-xl hover:scale-110 active:scale-95 transition-all cursor-pointer flex items-center gap-2 group"
        style={{
          backgroundColor: theme === 'dark' ? 'rgba(38, 44, 34, 0.94)' : 'rgba(255, 253, 247, 0.96)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)'
        }}
      >
        {theme === 'dark' ? (
          <Sun className="w-5 h-5 text-[var(--accent-primary)] transition-transform duration-300 group-hover:rotate-45" />
        ) : (
          <Moon className="w-5 h-5 text-[var(--accent-primary)] transition-transform duration-300 group-hover:-rotate-12" />
        )}
        <span className="hidden sm:inline-block max-w-0 overflow-hidden whitespace-nowrap sm:group-hover:max-w-xs transition-all duration-300 text-xs uppercase tracking-wider font-bold">
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </span>
      </button>

      {/* EDITORIAL FLOATING NAVIGATION BAR (SAME AS FOOTER BACKGROUND) */}
      <header
        className="sticky top-0 z-40 backdrop-blur-xl border-b transition-colors duration-300 shadow-md"
        style={{
          backgroundColor: 'var(--bg-nav-footer)',
          borderColor: 'var(--border-color)',
          color: '#F3F4F6'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          {/* Brand Identity */}
          <a href="#hero" className="flex items-center gap-3.5 group">
            <div
              className="w-11 h-11 rounded-full overflow-hidden border-2 shadow-lg group-hover:scale-105 transition-all bg-black flex items-center justify-center flex-shrink-0"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <img
                src="/logo.jpg"
                alt="Midhula Farm Hut Logo"
                className="w-full h-full object-cover scale-105"
              />
            </div>
            <div>
              <span className="font-serif tracking-[0.22em] text-lg font-bold uppercase block leading-tight text-[#F3F4F6]">
                Midhula
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] font-semibold block text-[#188c57]">
                Farm Hut
              </span>
            </div>
          </a>

          {/* Desktop Editorial Menu */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3F4F6]/80">
            <a href="#story" className="hover:text-[var(--accent-primary)] transition-colors">About</a>
            <a href="#dispatches" className="hover:text-[var(--accent-primary)] transition-colors">Gallery</a>
            <a href="#location" className="hover:text-[var(--accent-primary)] transition-colors">Location</a>
            <a href="#footer" className="hover:text-[var(--accent-primary)] transition-colors">Contact</a>
          </nav>

          {/* Direct CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#harvest"
              className="px-6 py-2.5 rounded-full text-white text-xs font-semibold uppercase tracking-widest shadow-md transition-all flex items-center gap-2 hover:opacity-90 active:scale-95 cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              <span>Order Guppies</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full border text-[#F3F4F6] transition-colors"
              style={{
                backgroundColor: 'var(--bg-nav)',
                borderColor: 'var(--border-color)'
              }}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {
          mobileMenuOpen && (
            <div
              className="md:hidden px-6 py-8 border-b flex flex-col gap-6 text-sm uppercase tracking-widest font-semibold animate-in fade-in shadow-2xl"
              style={{
                backgroundColor: 'var(--bg-nav-footer)',
                borderColor: 'var(--border-color)',
                color: '#F3F4F6'
              }}
            >


              <a href="#story" onClick={() => setMobileMenuOpen(false)} className="hover:text-[var(--accent-primary)] transition-colors">About</a>
              <a href="#dispatches" onClick={() => setMobileMenuOpen(false)} className="hover:text-[var(--accent-primary)] transition-colors">Gallery</a>
              <a href="#location" onClick={() => setMobileMenuOpen(false)} className="hover:text-[var(--accent-primary)] transition-colors">Location</a>
              <a href="#footer" onClick={() => setMobileMenuOpen(false)} className="hover:text-[var(--accent-primary)] transition-colors">Contact</a>
              <a
                href="#harvest"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 rounded-full text-white flex items-center justify-center gap-2 font-semibold tracking-wider hover:opacity-90 transition-opacity"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                <span>Order Guppies</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div >
          )
        }
      </header >

      {/* 1. HERO SECTION: SUNLIT FLUID POND */}
      < section id="hero" className="relative z-10 min-h-[92vh] flex flex-col justify-center items-center px-6 text-center overflow-hidden" >

        {/* HERO-SCOPED MURK FLUID CANVAS LAYER */}
        < canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-auto z-0"
        />

        {/* HERO VIGNETTE & GRAIN REFLECTION */}
        < div
          className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-500"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.2) 100%)',
            opacity: theme === 'dark' ? 0.6 : 0.2
          }
          }
        />

        {/* Large Editorial Title */}
        <h1
          className="relative z-10 font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight uppercase leading-[0.92]"
          style={{ color: 'var(--text-primary)' }}
        >
          Midhula <br />
          <span
            className="font-bold transition-colors duration-300"
            style={{ color: 'var(--accent-primary)' }}
          >
            Farm Hut
          </span>
        </h1>

        <p
          className="relative z-10 max-w-xl mx-auto mt-8 text-sm sm:text-base md:text-lg font-normal leading-relaxed transition-colors duration-300"
          style={{ color: 'var(--text-secondary)' }}
        >
          Where cold, unpolluted mountain streams meet native wild guppies, natural clay huts, and restorative farm living.
        </p>

        {/* Hero Actions */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 mt-10">
          <button
            onClick={() => openWhatsApp("Hi, I want to book a Visit at Midhula Farm Hut.")}
            className="w-full sm:w-auto px-8 py-4 rounded-full text-white text-xs font-semibold uppercase tracking-[0.25em] shadow-xl transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            Explore Experiences
          </button>
          <a
            href="#story"
            className="w-full sm:w-auto px-8 py-4 rounded-full border text-xs font-semibold uppercase tracking-[0.25em] transition-all backdrop-blur-md hover:opacity-80"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)'
            }}
          >
            The Ecosystem
          </a>
        </div>

        {/* Scroll Prompt */}
        <div
          className="relative z-10 mt-10 flex flex-col items-center gap-2 opacity-60"
          style={{ color: 'var(--text-secondary)' }}
        >
          {/* <span className="text-[10px] uppercase tracking-[0.3em]">Scroll Down</span> */}
          <div
            className="w-px h-8 animate-pulse"
            style={{ backgroundColor: 'var(--border-color)' }}
          />
        </div>
      </section >

      {/* 2. ABOUT & FROSTED GLASS SECTION */}
      < section
        id="story"
        className="relative z-10 py-32 px-6 transition-colors duration-300"
        style={{ backgroundColor: 'transparent' }}
      >
        <div className="max-w-6xl mx-auto">

          <div className="grid md:grid-cols-12 gap-12 items-center">

            <div className="md:col-span-5">
              <span
                className="text-xs font-semibold uppercase tracking-[0.3em] block mb-3"
                style={{ color: 'var(--accent-eyebrow)' }}
              >
                ABOUT MIDHULA FARM HUT
              </span>
              <h2
                className="font-serif text-3xl sm:text-5xl font-semibold leading-tight mb-6"
                style={{ color: 'var(--text-primary)' }}
              >
                Rooted in Nature. Bred with Care.
              </h2>
              <p
                className="text-sm sm:text-base font-normal leading-relaxed mb-6"
                style={{ color: 'var(--text-secondary)' }}
              >
                Midhula Farm Hut is dedicated to raising healthy, vibrant, and hardy guppies. With a focus on clean environments and attentive care, we nurture quality bloodlines that adapt easily to both home aquariums and outdoor ponds. Every fish is thoughtfully selected for its color, vigor, and resilience before it ever leaves our farm. Whether you are setting up your first tank or expanding a dedicated collection, we aim to bring reliable quality and lasting beauty to your aquatic space.
              </p>

              <div
                className="p-6 rounded-3xl border shadow-sm space-y-4 backdrop-blur-xl"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <div className="flex items-center gap-3">
                  <Waves className="w-5 h-5" style={{ color: 'var(--accent-micro)' }} />
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                    HEALTHY, HARDY BLOODLINES
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Feather className="w-5 h-5" style={{ color: 'var(--accent-secondary)' }} />
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                    CLEAN, RESPONSIBLE BREEDING
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5" style={{ color: 'var(--accent-primary)' }} />
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                    CAREFULLY SELECTED STRAINS
                  </span>
                </div>
              </div>
            </div>

            {/* Editorial Visual Collage */}
            <div className="md:col-span-7 grid grid-cols-2 gap-4">
              <div
                className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border group"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1544943910-4c1dc44aab44?auto=format&fit=crop&w=800&q=80"
                  alt="Clear brook with river stones"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div
                className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border mt-8 group"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80"
                  alt="Bamboo eco-cottage"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

          </div>

        </div>
      </section >

      {/* 3. ORDER GUPPY VARIETIES SECTION */}
      < section
        id="harvest"
        className="relative z-10 py-16 sm:py-24 px-3 sm:px-6 border-t border-b transition-colors duration-300"
        style={{
          backgroundColor: theme === 'light' ? '#F2F8F5' : 'var(--bg-surface-alt)',
          borderColor: 'var(--border-color)'
        }}
      >
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-4">
            <div>
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.25em] block mb-1.5"
                style={{ color: 'var(--accent-eyebrow)' }}
              >
                Our Guppy Collection
              </span>
              <h2
                className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-bold leading-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                Order Guppy Varieties
              </h2>
            </div>

            {/* Category Filter Pills & View All */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <div
                className="inline-flex items-center p-1 rounded-full border shadow-sm max-w-full overflow-x-auto no-scrollbar"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-color)'
                }}
              >
                {(['ALL', 'WILD ENDLERS', 'SHOW GRADE'] as const).map((cat) => {
                  const active = guppyCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setGuppyCategory(cat)}
                      className="px-3 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer"
                      style={{
                        backgroundColor: active ? '#157A3E' : 'transparent',
                        color: active ? '#FFFFFF' : 'var(--text-secondary)'
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setGuppyCategory('ALL')}
                className="inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap hover:underline cursor-pointer"
                style={{ color: theme === 'light' ? '#157A3E' : 'var(--accent-eyebrow)' }}
              >
                <span>View All</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          {/* Responsive Product Grid: 2 cols mobile (Flipkart-style), 3 cols tablet, 4 cols desktop */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6 mb-12 sm:mb-16">
            {[
              {
                title: "Scarlet Crimson Wild Endler",
                category: "WILD ENDLERS" as const,
                rate: "₹499 / Pair",
                subtitle: "Vibrant scarlet flanks · Hardy pond & tank",
                img: "/guppies/scarlet-crimson-wild-endler.jpg"
              },
              {
                title: "Midnight Obsidian Wild Type",
                category: "WILD ENDLERS" as const,
                rate: "₹549 / Pair",
                subtitle: "Velvet dark body · Cold-stream resilient",
                img: "/guppies/midnight-obsidian-wild-type.jpg"
              },
              {
                title: "Wild Stream Endler",
                category: "WILD ENDLERS" as const,
                rate: "₹399 / Pair",
                subtitle: "Iridescent lime & orange · Active swimmer",
                img: "/guppies/wild-stream-endler.jpg"
              },
              {
                title: "Emerald Top-Sword Wild",
                category: "WILD ENDLERS" as const,
                rate: "₹599 / Pair",
                subtitle: "Metallic green swordtail · Peaceful community",
                img: "/guppies/emerald-top-sword-wild.jpg"
              },
              {
                title: "Koi Tuxedo Show Guppy",
                category: "SHOW GRADE" as const,
                rate: "₹699 / Pair",
                subtitle: "Coral-red cap & dark tuxedo · Bred for vigor",
                img: "/guppies/koi-tuxedo-show-guppy.jpg"
              },
              {
                title: "Sapphire Blue Moscow",
                category: "SHOW GRADE" as const,
                rate: "₹749 / Pair",
                subtitle: "Metallic royal blue · Full delta tail",
                img: "/guppies/sapphire-blue-moscow.jpg"
              },
              {
                title: "Golden Full Platinum",
                category: "SHOW GRADE" as const,
                rate: "₹649 / Pair",
                subtitle: "Luminous pearl-gold sheen · Balanced finnage",
                img: "/guppies/golden-full-platinum.jpg"
              },
              {
                title: "Sunset Dragon Mosaic",
                category: "SHOW GRADE" as const,
                rate: "₹799 / Pair",
                subtitle: "Amber-red mosaic tail · Strong farm bloodline",
                img: "/guppies/sunset-dragon-mosaic.jpg"
              }
            ]
              .filter((card) => guppyCategory === 'ALL' || card.category === guppyCategory)
              .map((card, i) => (
                <div
                  key={i}
                  onClick={() => openWhatsApp(`Hello Midhula Farm Hut, I would like to order the ${card.title} (${card.rate}).`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openWhatsApp(`Hello Midhula Farm Hut, I would like to order the ${card.title} (${card.rate}).`);
                    }
                  }}
                  aria-label={`Order ${card.title} (${card.rate}) via WhatsApp`}
                  className="group rounded-xl sm:rounded-2xl border p-2.5 sm:p-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full min-w-0 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  <div className="min-w-0">
                    <div className="h-32 sm:h-44 lg:h-48 w-full rounded-lg sm:rounded-xl overflow-hidden mb-2.5 sm:mb-3.5">
                      <img
                        src={card.img}
                        alt={card.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>

                    <h3
                      className="font-serif text-sm sm:text-base font-bold leading-snug line-clamp-2 min-h-[2.5rem] sm:min-h-[3rem] mb-1 transition-colors group-hover:text-[#157A3E]"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {card.title}
                    </h3>

                    <p
                      className="font-sans text-xs font-normal leading-relaxed line-clamp-1 sm:line-clamp-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="mt-3 sm:mt-4 pt-1 flex items-center justify-between gap-2">
                    <span
                      className="font-sans text-sm sm:text-base font-semibold whitespace-nowrap"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {card.rate}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openWhatsApp(`Hello Midhula Farm Hut, I would like to order the ${card.title} (${card.rate}).`);
                      }}
                      aria-label={`Order ${card.title} via WhatsApp`}
                      title={`Order ${card.title} via WhatsApp`}
                      className="h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-full text-white flex items-center justify-center gap-1 sm:gap-1.5 shrink-0 shadow-sm hover:opacity-90 active:scale-95 transition-all cursor-pointer font-sans text-[11px] sm:text-xs font-semibold"
                      style={{ backgroundColor: '#157A3E' }}
                    >
                      <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span>Order</span>
                    </button>
                  </div>
                </div>
              ))}
          </div>

          {/* Delivery & Care Trust Badges */}
          <div
            className="rounded-3xl border p-8 sm:p-10 transition-colors duration-300"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)'
            }}
          >
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--accent-secondary)'
                  }}
                >
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-primary)' }}>
                    Live Arrival Guarantee
                  </h4>
                  <p className="text-xs font-normal" style={{ color: 'var(--text-secondary)' }}>
                    100% replacement or refund guarantee on all nationwide live shipments.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--accent-secondary)'
                  }}
                >
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-primary)' }}>
                    Spring Acclimatized
                  </h4>
                  <p className="text-xs font-normal" style={{ color: 'var(--text-secondary)' }}>
                    Raised in fresh mineral-rich mountain water with natural live feeds.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--accent-secondary)'
                  }}
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-primary)' }}>
                    Oxygen Thermal Packing
                  </h4>
                  <p className="text-xs font-normal" style={{ color: 'var(--text-secondary)' }}>
                    Breathable pure oxygen bags encased in insulated thermocol shipping crates.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: 'var(--bg-surface-alt)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--accent-secondary)'
                  }}
                >
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-primary)' }}>
                    Pre-Dispatch Video
                  </h4>
                  <p className="text-xs font-normal" style={{ color: 'var(--text-secondary)' }}>
                    Receive WhatsApp videos of your exact selected pair before they are packaged.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section >

      {/* 4. GALLERY & TESTIMONIAL SECTION */}
      < section
        id="dispatches"
        className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 border-t transition-colors duration-300"
        style={{
          backgroundColor: theme === 'light' ? '#F2F8F5' : 'var(--bg-surface-alt)',
          borderColor: 'var(--border-color)'
        }}
      >
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.25em] block mb-1.5"
                style={{ color: 'var(--accent-eyebrow)' }}
              >
                Farm Visuals &amp; Customer Reviews
              </span>
              <h2
                className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                Gallery &amp; Testimonial
              </h2>
            </div>

            {/* Social Channels stacked under small caption */}
            <div className="flex flex-col items-start md:items-end gap-2.5">
              <p
                className="font-sans text-xs sm:text-sm font-normal"
                style={{ color: 'var(--text-secondary)' }}
              >
                Follow &amp; subscribe for daily live updates.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all border hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                  title="Follow on Instagram"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />
                  <span>Instagram</span>
                </a>

                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all border hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                  title="Subscribe on YouTube"
                >
                  <Youtube className="w-3.5 h-3.5 text-[#FF0000]" />
                  <span>YouTube</span>
                </a>

                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all border hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                  title="Connect on Facebook"
                >
                  <Facebook className="w-3.5 h-3.5 text-[#1877F2]" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          {/* Row 1 — Media Gallery (Horizontal Switch for Photos & Videos Only) */}
          <div
            className="relative group/gallery"
            onMouseEnter={() => setIsGalleryHovered(true)}
            onMouseLeave={() => setIsGalleryHovered(false)}
          >
            {GALLERY_MEDIA_ITEMS.length > 2 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const el = galleryScrollRef.current;
                    if (!el) return;
                    const step = Math.max(el.clientWidth * 0.5, 260);
                    if (el.scrollLeft <= 8) {
                      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
                    } else {
                      el.scrollBy({ left: -step, behavior: 'smooth' });
                    }
                  }}
                  aria-label="Previous gallery items"
                  className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border items-center justify-center shadow-lg backdrop-blur-md opacity-90 hover:opacity-100 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const el = galleryScrollRef.current;
                    if (!el) return;
                    const step = Math.max(el.clientWidth * 0.5, 260);
                    const maxScroll = el.scrollWidth - el.clientWidth;
                    if (el.scrollLeft >= maxScroll - 8) {
                      el.scrollTo({ left: 0, behavior: 'smooth' });
                    } else {
                      el.scrollBy({ left: step, behavior: 'smooth' });
                    }
                  }}
                  aria-label="Next gallery items"
                  className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border items-center justify-center shadow-lg backdrop-blur-md opacity-90 hover:opacity-100 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            <div
              ref={galleryScrollRef}
              className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar py-1"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {GALLERY_MEDIA_ITEMS.map((item, idx) => {
                const isVideo = item.type === 'video';
                return (
                  <div
                    key={`media-${idx}`}
                    onClick={() => setActiveMedia({ type: item.type, src: item.src })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveMedia({ type: item.type, src: item.src });
                      }
                    }}
                    className="w-[calc(50%-10px)] lg:w-[calc(25%-15px)] shrink-0 snap-start group relative rounded-2xl overflow-hidden shadow-md border h-[250px] sm:h-[360px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                    style={{ borderColor: 'var(--border-color)' }}
                  >
                    {isVideo ? (
                      <video
                        src={item.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt="Midhula Farm Hut gallery"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}

                    {/* Centered Circular White Play Button for Videos */}
                    {isVideo && (
                      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                        <div className="w-14 h-14 rounded-full bg-white/95 shadow-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Play className="w-6 h-6 text-[#157A3E] fill-[#157A3E] ml-0.5" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Row 2 — Customer Reviews (Separate 3-Column Row) */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {CUSTOMER_REVIEWS.map((review, idx) => (
              <div
                key={`review-${idx}`}
                className="rounded-2xl border p-6 shadow-md flex flex-col justify-between h-full min-h-[290px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#DCFCE7] text-[#157A3E]">
                    Customer Review
                  </span>

                  <div className="flex items-center gap-1 mt-4" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 text-[#157A3E] fill-[#157A3E]"
                      />
                    ))}
                  </div>

                  <p
                    className="font-sans text-sm font-normal leading-relaxed mt-4"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div
                  className="pt-4 mt-6 border-t flex items-center gap-3"
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  <div className="w-9 h-9 rounded-full bg-[#DCFCE7] text-[#157A3E] font-sans font-semibold text-xs flex items-center justify-center shrink-0">
                    {review.initials}
                  </div>
                  <div className="min-w-0">
                    <p
                      className="font-sans text-sm font-semibold leading-tight truncate"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {review.name}
                    </p>
                    <p
                      className="font-sans text-xs font-normal truncate"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {review.city}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Full-View Media Modal (Photos & Videos) */}
        {
          activeMedia && (
            <div
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setActiveMedia(null)}
            >
              <div
                className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/15 flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setActiveMedia(null)}
                  aria-label="Close media viewer"
                  className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                {activeMedia.type === 'video' ? (
                  <video
                    src={activeMedia.src}
                    controls
                    autoPlay
                    className="w-full max-h-[85vh] bg-black"
                  />
                ) : (
                  <img
                    src={activeMedia.src}
                    alt="Midhula Farm Hut gallery full view"
                    className="w-full max-h-[85vh] object-contain bg-black"
                  />
                )}
              </div>
            </div>
          )
        }
      </section >

      {/* 5. LOCATION & MAP VIEW SECTION */}
      < section
        id="location"
        className="relative z-10 py-16 sm:py-24 px-3 sm:px-6 border-t transition-colors duration-300"
        style={{
          backgroundColor: theme === 'light' ? '#ffffffff' : 'var(--bg-surface-alt)',
          borderColor: 'var(--border-color)'
        }}
      >
        <div className="max-w-7xl mx-auto">

          {/* <div
            className="rounded-3xl border p-4 sm:p-8 lg:p-10 shadow-sm transition-colors duration-300"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)'
            }}
          > */}
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 sm:mb-8 gap-5">
            <div className="min-w-0">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.25em] block mb-1.5"
                style={{ color: 'var(--accent-eyebrow)' }}
              >
                Sanctuary Coordinates
              </span>
              <h2
                className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-bold leading-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                Find Midhula Farm Hut
              </h2>
              <p
                className="mt-2 font-sans text-xs sm:text-sm font-normal"
                style={{ color: 'var(--text-secondary)' }}
              >
                Nooluvally, Mupliyam - Chembuchira Rd, Kerala 680312.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end shrink-0">
              <ul className="space-y-1.5 font-sans text-xs sm:text-[13px] font-normal" style={{ color: 'var(--text-secondary)' }}>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#157A3E] shrink-0" />
                  <span>Open for scheduled farm visits</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#157A3E] shrink-0" />
                  <span>Guppy tank consultations</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#157A3E] shrink-0" />
                  <span>Live strain collections</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Interactive Map View with Floating Pin Card & Farm Tubs Inset */}
          <div className="relative">
            <div
              className="relative rounded-2xl border overflow-hidden shadow-inner"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <div className="w-full h-[300px] sm:h-[440px] relative">
                <iframe
                  title="Midhula Farm Hut Location Map"
                  src="https://maps.google.com/maps?q=10.3974253,76.3461262&hl=en&z=16&t=k&output=embed"
                  className="w-full h-full border-0 filter contrast-[1.04] brightness-[0.98]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                {/* Bottom-Left Quick Location Pill (Desktop / Tablet) */}
                <div
                  className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border shadow-md text-xs font-medium absolute bottom-5 left-5 z-20"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                >
                  <TreePine className="w-3.5 h-3.5 text-[#157A3E]" />
                  <span>Nooluvally, Mupliyam · Kerala 680312</span>
                </div>

                {/* Bottom-Right Farm Tubs Photo Inset (Desktop / Tablet) */}
                <div className="hidden sm:block absolute bottom-5 right-5 z-20 w-56 md:w-72 lg:w-80 aspect-[16/10] rounded-xl overflow-hidden border-4 border-white shadow-xl">
                  <img
                    src="/farm-tubs.jpg"
                    alt="Midhula Farm Hut outdoor guppy breeding tubs"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Info Card (Overlay top-left on sm+, stacked cleanly below map on mobile) */}
            <div
              className="mt-3 sm:mt-0 sm:absolute sm:top-5 sm:left-5 sm:z-20 sm:max-w-[270px] p-4 rounded-2xl border shadow-lg transition-all"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)'
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm shrink-0 mt-0.5"
                  style={{ backgroundColor: '#157A3E' }}
                >
                  <MapPin className="w-4 h-4" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#157A3E] inline-block" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#157A3E]">
                      Live Location Pin
                    </span>
                  </div>
                  <h3
                    className="font-serif text-base font-bold leading-tight mt-0.5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Midhula Farm Hut
                  </h3>
                  <p
                    className="font-sans text-[11px] font-normal mt-1 leading-snug"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Nooluvally, Mupliyam - Chembuchira Rd
                  </p>
                  <p
                    className="font-sans text-[11px] font-normal leading-snug"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Kerala 680312 · 10°23&apos;50.7&quot;N 76°20&apos;46.1&quot;E
                  </p>
                  <a
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider hover:underline"
                    style={{ color: theme === 'light' ? '#157A3E' : 'var(--accent-eyebrow)' }}
                  >
                    <span>Open Live Navigation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>


        </div>
      </section >

      {/* 5. TWILIGHT FOOTER (CHARCOAL NAV/FOOTER AS SPECIFIED) */}
      < footer
        id="footer"
        className="relative z-10 pt-28 pb-16 px-6 border-t transition-colors duration-300"
        style={{
          backgroundColor: 'var(--bg-nav-footer)',
          borderColor: 'var(--border-color)',
          color: '#F3F4F6'
        }}
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 mb-20">

          <div className="md:col-span-6">
            <div className="flex items-center gap-4 mb-5">
              <div
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 shadow-xl bg-black/60 flex-shrink-0 flex items-center justify-center"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <img
                  src="/logo.jpg"
                  alt="Midhula Farm Hut Emblem"
                  className="w-full h-full object-cover scale-105"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-[15px] sm:text-2xl md:text-3xl font-bold tracking-[0.06em] sm:tracking-[0.15em] uppercase leading-none text-[#F3F4F6] whitespace-nowrap">
                  Midhula Farm Hut
                </h3>
                <span
                  className="text-[10px] uppercase tracking-[0.3em] block mt-1.5 font-medium text-[#4ADE80]"
                >
                  Living Stream & Ecological Sanctuary
                </span>
              </div>
            </div>
            <p className="text-sm font-normal max-w-md leading-relaxed mb-6 text-[#D1D5DB]">
              A serene ecological dwelling designed around living spring water and native flora.
            </p>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'var(--border-color)'
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse bg-[#4ADE80]"
              />
              <span className="text-[#D1D5DB]">Eco Sanctuary active. Watch native guppy stream trails.</span>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-[#D1D5DB] mt-5 max-w-md">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#4ADE80]" />
              <span className="leading-relaxed">
                Nooluvally, Mupliyam - Chembuchira Rd, Keralam 680312
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#D1D5DB] mt-3 max-w-md">
              <a
                href="tel:+918129120437"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 shrink-0 text-[#4ADE80]" />
                <span>Call or Text: +91 8129120437</span>
              </a>
              <a
                href="mailto:midhulafarmhut@gmail.com"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0 text-[#4ADE80]" />
                <span>midhulafarmhut@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4
              className="text-xs uppercase font-semibold tracking-[0.25em] mb-4 text-[#4ADE80]"
            >
              Navigation
            </h4>
            <ul className="space-y-3 text-xs uppercase tracking-widest text-[#9CA3AF]">
              <li><a href="#story" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#harvest" className="hover:text-white transition-colors">Guppy Varieties</a></li>
              <li><a href="#dispatches" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#location" className="hover:text-white transition-colors">Location</a></li>
            </ul>

            <div className="flex items-center gap-3 mt-6">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border flex items-center justify-center text-[#9CA3AF] hover:text-[#E1306C] hover:border-[#E1306C] transition-colors"
                style={{ borderColor: 'var(--border-color)' }}
                title="Follow on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border flex items-center justify-center text-[#9CA3AF] hover:text-[#FF0000] hover:border-[#FF0000] transition-colors"
                style={{ borderColor: 'var(--border-color)' }}
                title="Subscribe on YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border flex items-center justify-center text-[#9CA3AF] hover:text-[#1877F2] hover:border-[#1877F2] transition-colors"
                style={{ borderColor: 'var(--border-color)' }}
                title="Connect on Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4
              className="text-xs uppercase font-semibold tracking-[0.25em] mb-4 text-[#4ADE80]"
            >
              Order Directly
            </h4>
            <p className="text-xs font-normal text-[#D1D5DB] mb-6">Reach our farm team directly on WhatsApp for live stock orders & safe nationwide shipping.</p>
            <button
              onClick={() => openWhatsApp("Hello Midhula Farm Hut, I would like to order live guppy varieties.")}
              className="w-full py-3.5 rounded-full text-white font-semibold text-xs uppercase tracking-[0.2em] transition-all hover:opacity-90 active:scale-95 shadow-lg cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              Order Live Guppies via WhatsApp
            </button>
          </div>

        </div>

        <div
          className="max-w-7xl mx-auto pt-8 border-t flex flex-col sm:flex-row items-center justify-between text-[11px] uppercase tracking-widest text-[#9CA3AF]/60"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <p>© {new Date().getFullYear()} Midhula Farm Hut. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">
            Developed BY{' '}
            <a
              href="https://shaadhu-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4ADE80] hover:underline transition-colors"
            >
              @M.Shahad
            </a>
          </p>
        </div>
      </footer >

      {/* FLOATING WHATSAPP BUTTON (BOTTOM-RIGHT) */}
      < div
        onClick={() => openWhatsApp()}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 p-3.5 sm:p-4 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer flex items-center gap-2 group"
      >
        <MessageCircle className="w-5 h-5 fill-white" />
        <span className="hidden sm:inline-block max-w-0 overflow-hidden whitespace-nowrap sm:group-hover:max-w-xs transition-all duration-300 text-xs uppercase tracking-wider font-bold">
          Chat With Us
        </span>
      </div >

    </div >
  );
}