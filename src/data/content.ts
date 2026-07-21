export interface ShowcaseCard {
  id: string;
  title: string;
  category: string;
  description: string;
  img: string;
  color: string;
}

export interface FeatureRow {
  title: string;
  subtitle: string;
  description: string;
  statNumber: string;
  statLabel: string;
  img: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface TimelineStep {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  accentIndex: number;
}

export const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: '01',
    title: 'VALORANT SAGA',
    category: 'CHIBI COLLECTIBLES',
    description: 'High fidelity stylized 3D miniatures designed for digital asset collections and physical desktop setups.',
    img: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png',
    color: '#F4845F',
  },
  {
    id: '02',
    title: 'NEO-TOKYO MECHA',
    category: 'TOY ENGINEERING',
    description: 'Futuristic mechanized battle figurines optimized with high contrast palettes and articulated joint meshes.',
    img: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png',
    color: '#6BBF7A',
  },
  {
    id: '03',
    title: 'CYBERPUNK NEKO',
    category: 'CHARACTER DESIGN',
    description: 'Stylized character models fusing street apparel and high-tech augmentations in stunning detail.',
    img: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png',
    color: '#E882B4',
  },
  {
    id: '04',
    title: 'ASTRAL EXPEDITION',
    category: 'VIRTUAL ENVIRONMENT',
    description: 'Low-poly celestial exploration dioramas with responsive spatial soundscapes and particle simulation.',
    img: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png',
    color: '#6EB5FF',
  },
];

export const FEATURE_ROWS: FeatureRow[] = [
  {
    title: 'PRISTINE POLYGON RENDERS',
    subtitle: 'THE PERFECT SURFACE',
    description: 'Every mesh is optimized for screen fidelity and potential physical prototyping. We sculpt with extreme precision to ensure curvature continuity and flawless highlights under any dynamic studio lighting environments.',
    statNumber: '99.8%',
    statLabel: 'Mesh Quad Optimization',
    img: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png',
  },
  {
    title: 'IMMERSIVE CHROME MATERIALS',
    subtitle: 'SURFACE SUB-SURFACE TEXTURES',
    description: 'Our proprietary material library features real-time sub-surface scattering, anisotropic metallics, and procedural dust-wear coating. This yields hyper-tactile rendering output that invites the touch.',
    statNumber: '120+',
    statLabel: 'Procedural Shader Nodes',
    img: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png',
  },
  {
    title: 'SKELETAL ANIMATION SKELETONS',
    subtitle: 'PLAYFUL KINEMATICS',
    description: 'Fitted with standardized, robust rigging skeletons compatible with Mixamo, Unity, and Unreal Engine. Enjoy squash-and-stretch capabilities that infuse pure lifelike soul into static structural shapes.',
    statNumber: '60 FPS',
    statLabel: 'Rig Translation Rate',
    img: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png',
  },
];

export const STATS: StatItem[] = [
  { value: 250, suffix: '+', label: 'PREMIUM PROJECTS' },
  { value: 40, suffix: '+', label: 'GLOBAL BRAND PARTNERS' },
  { value: 12, suffix: ' AWRD', label: 'INDUSTRY DESIGN RECOGNITIONS' },
  { value: 98, suffix: '%', label: 'USER RETENTION RATE' },
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    number: '01',
    title: 'CONCEPT SCULPTING',
    description: 'We translate raw 2D sketches into primitive 3D forms, focusing strictly on silhouette balance and character volume.',
    details: ['Ideation & silhouette studies', 'Primitive low-poly blocking', 'Symmetry & gesture capture'],
  },
  {
    number: '02',
    title: 'DETAILED RETOPOLOGY',
    description: 'Refining high-poly CAD models into game-ready, super-clean quad topology with clean edge loops.',
    details: ['Clean quad flow mapping', 'Poly-count optimization', 'Seam selection & custom UV layout'],
  },
  {
    number: '03',
    title: 'TACTILE SHADING',
    description: 'Applying physically based shaders, baked occlusion, and colorful micro-detail decals for tactile reality.',
    details: ['PBR procedural texturing', 'Sub-surface scattering tuning', 'Emission map placement'],
  },
  {
    number: '04',
    title: 'RIGGING & PERFORMANCE',
    description: 'Injecting dynamic weight paints and joint constraints to support rich gesture, expressions, and motion cycles.',
    details: ['Full-body custom bone rigging', 'IK/FK controller switches', 'Facial blendshape integration'],
  },
  {
    number: '05',
    title: 'MULTIVERSE EXPORT',
    description: 'Deploying high-performance assets formatted perfectly for WebGL, augmented reality, or high-end 3D printing.',
    details: ['Optimized GLTF/GLB files', 'AR QuickLook configuration', 'Stl watertight mesh verification'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: 'The artwork is stunning, shipped fully prepared. The finish is a absolute vision, the 3D craft is flawless. Many thanks! Wishing you the win.',
    author: 'Elena Rostova',
    role: 'Lead Art Director',
    company: 'Saga Games Studio',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    accentIndex: 0,
  },
  {
    quote: 'DIGIHUB transformed our initial doodles into striking collectible assets. The fluid viewport, rigging capabilities, and custom palettes were exactly what our tech stack needed.',
    author: 'Marcus Vance',
    role: 'Founder & Architect',
    company: 'MetaForge Collectibles',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    accentIndex: 1,
  },
  {
    quote: 'Unprecedented speed and absolute fidelity. The meshes are clean quads, the shaders are hyper-tactile, and the team communicates design like master artisans.',
    author: 'Suki Tanaka',
    role: 'Creative VP',
    company: 'Tokyo Neon Labs',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    accentIndex: 2,
  },
  {
    quote: 'Our community was stunned by the high-fidelity AR models. Having clean WebGL exports saves us countless hours of manual web optimization.',
    author: 'Devon Carter',
    role: 'Platform Engineering Lead',
    company: 'Omniverse Inc',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    accentIndex: 3,
  },
];
