'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export interface GalleryImage {
  src: string;
  alt: string;
}

interface InfiniteGalleryProps {
  /** Keep this array stable (define it outside the component). */
  images: GalleryImage[];
  speed?: number;
  className?: string;
}

const DEPTH = 30;

// Golden-angle spread: fills the screen evenly and keeps the centre clear
function getSlot(i: number): [number, number] {
  const angle = i * 2.39996;
  const radius = 0.55 + ((i * 7) % 10) * 0.05;
  return [Math.cos(angle) * radius, Math.sin(angle) * radius];
}

const vertexShader = `
  uniform float bend;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z -= dot(pos.xy, pos.xy) * bend;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D map;
  uniform float opacity;
  varying vec2 vUv;
  void main() {
    vec4 color = texture2D(map, vUv);
    gl_FragColor = vec4(color.rgb, color.a * opacity);
  }
`;

/** Loads images one by one, so a slow or broken image never blocks the rest. */
function useProgressiveTextures(images: GalleryImage[]) {
  const [textures, setTextures] = useState<Record<string, THREE.Texture>>({});

  useEffect(() => {
    let active = true;
    const loaded: THREE.Texture[] = [];
    const loader = new THREE.TextureLoader();

    images.forEach(({ src }) => {
      loader.load(
        src,
        (texture) => {
        if (!active) {
          texture.dispose();
          return;
        }
        loaded.push(texture);
        setTextures((prev) => ({ ...prev, [src]: texture }));
        },
        undefined,
        () => console.warn(`Gallery image not found: ${src}`),
      );
    });

    return () => {
      active = false;
      loaded.forEach((texture) => texture.dispose());
    };
  }, [images]);

  return textures;
}

interface Motion {
  progress: number;
  pending: number; // scroll distance not yet applied
  bend: number;
}

function Plane({
  texture,
  slot,
  offset,
  motion,
  reducedMotion,
}: {
  texture: THREE.Texture;
  slot: [number, number];
  offset: number;
  motion: RefObject<Motion>;
  reducedMotion: boolean;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const appear = useRef(reducedMotion ? 1 : 0);
  const aspect = useThree((state) => state.size.width / state.size.height);
  const [uniforms] = useState(() => ({
    map: { value: texture },
    opacity: { value: 0 },
    bend: { value: 0 },
  }));

  const image = texture.image as { width: number; height: number };
  const ratio = image.width / image.height;
  const size = aspect < 1 ? 1.8 : 3;
  const width = ratio > 1 ? size * Math.min(ratio, 1.6) : size;
  const height = width / ratio;

  useFrame((_, delta) => {
    if (!mesh.current || !material.current) return;
    const p = THREE.MathUtils.euclideanModulo(offset + motion.current.progress, 1);
    appear.current = Math.min(1, appear.current + delta * 1.5);

    mesh.current.position.set(slot[0] * 7 * aspect, slot[1] * 6, -DEPTH + p * DEPTH);

    const fadeIn = THREE.MathUtils.smoothstep(p, 0, 0.2);
    const fadeOut = 1 - THREE.MathUtils.smoothstep(p, 0.72, 0.9);
    material.current.uniforms.opacity.value = fadeIn * fadeOut * appear.current;
    material.current.uniforms.bend.value = motion.current.bend;
  });

  return (
    <mesh ref={mesh} scale={[width, height, 1]}>
      <planeGeometry args={[1, 1, 12, 12]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function Scene({
  images,
  speed,
  reducedMotion,
}: {
  images: GalleryImage[];
  speed: number;
  reducedMotion: boolean;
}) {
  const textures = useProgressiveTextures(images);
  const motion = useRef<Motion>({ progress: 0.05, pending: 0, bend: 0 });

  // Page scrolling drives the gallery without blocking the scroll
  useEffect(() => {
    if (reducedMotion) return;
    let lastY = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      motion.current.pending += dy * 0.00025;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const step = Math.min(delta, 0.05);
    const m = motion.current;
    const eased = m.pending * (1 - Math.pow(0.9, step * 60));
    m.pending -= eased;
    m.progress += step * 0.02 * speed + eased;
    m.bend = THREE.MathUtils.clamp(eased * 8, -0.1, 0.1);
  });

  return images.map(({ src }, i) =>
    textures[src] ? (
      <Plane
        key={src}
        texture={textures[src]}
        slot={getSlot(i)}
        offset={i / images.length}
        motion={motion}
        reducedMotion={reducedMotion}
      />
    ) : null,
  );
}

export default function InfiniteGallery({
  images,
  speed = 1,
  className,
}: InfiniteGalleryProps) {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    setWebgl(Boolean(document.createElement('canvas').getContext('webgl2')));

    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // Stop rendering when the hero is off screen
  useEffect(() => {
    if (!container.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className={className}>
      {webgl ? (
        <Canvas
          camera={{ position: [0, 0, 0], fov: 55 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true }}
          frameloop={!visible ? 'never' : reducedMotion ? 'demand' : 'always'}
        >
          <Scene images={images} speed={speed} reducedMotion={reducedMotion} />
        </Canvas>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            height: '100%',
            overflow: 'hidden',
            opacity: 0.5,
          }}
        >
          {images.map(({ src, alt }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={alt}
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ))}
        </div>
      )}
    </div>
  );
}