import { useRef, useMemo, useState, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Text, Sky } from "@react-three/drei";
import * as THREE from "three";
import { careerVillages, type CareerVillage, type Career } from "@/data/careerData";

/* ═══════════════════════════════════════════
   HELPER: Procedural village layout
   ═══════════════════════════════════════════ */

// Each village is centered at a world position, homes arranged around a village square
const VILLAGE_CENTERS: Record<string, [number, number, number]> = {
  technology: [0, 0, 0],
  healthcare: [50, 0, 0],
  agriculture: [0, 0, 50],
  "skilled-trades": [-50, 0, 0],
  business: [0, 0, -50],
};

function getHomePositions(count: number, radius: number = 6): [number, number, number][] {
  const positions: [number, number, number][] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    positions.push([
      Math.cos(angle) * radius,
      0,
      Math.sin(angle) * radius,
    ]);
  }
  return positions;
}

/* ═══════════════════════════════════════════
   COMPONENTS: Village Elements
   ═══════════════════════════════════════════ */

/* ─── Detailed Home ─── */
function CareerHome({
  career,
  position,
  color,
  onClick,
  isSelected,
}: {
  career: Career;
  position: [number, number, number];
  color: string;
  onClick: () => void;
  isSelected: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const baseColor = new THREE.Color(color);
  const roofColor = baseColor.clone().multiplyScalar(0.6);
  const wallColor = new THREE.Color("#F5E6D3");

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetY = hovered || isSelected ? 0.15 : 0;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 5);
  });

  return (
    <group position={position}>
      <group
        ref={groupRef}
        onClick={(e) => { e.stopPropagation(); onClick(); }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = "default"; }}
      >
        {/* Foundation */}
        <mesh position={[0, 0.05, 0]} receiveShadow>
          <boxGeometry args={[2.2, 0.1, 2.2]} />
          <meshStandardMaterial color="#8D6E63" roughness={1} />
        </mesh>

        {/* Walls */}
        <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.8, 1.5, 1.8]} />
          <meshStandardMaterial color={wallColor} roughness={0.9} />
        </mesh>

        {/* Colored accent stripe */}
        <mesh position={[0, 0.15, 0.91]}>
          <boxGeometry args={[1.8, 0.1, 0.02]} />
          <meshStandardMaterial color={baseColor} roughness={0.7} />
        </mesh>

        {/* Door */}
        <mesh position={[0, 0.5, 0.91]} castShadow>
          <boxGeometry args={[0.5, 0.9, 0.05]} />
          <meshStandardMaterial color="#5D4037" roughness={1} />
        </mesh>
        {/* Door handle */}
        <mesh position={[0.15, 0.5, 0.95]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#FFB74D" roughness={0.3} />
        </mesh>

        {/* Windows */}
        {[[-0.55, 0.9, 0.91], [0.55, 0.9, 0.91], [0.91, 0.9, -0.3], [-0.91, 0.9, 0.3]].map((pos, i) => (
          <group key={i} position={pos as [number, number, number]}>
            <mesh>
              <boxGeometry args={i < 2 ? [0.35, 0.35, 0.06] : [0.06, 0.35, 0.35]} />
              <meshStandardMaterial color="#BBDEFB" roughness={0.5} transparent opacity={0.7} />
            </mesh>
            {/* Window frame */}
            <mesh>
              <boxGeometry args={i < 2 ? [0.4, 0.4, 0.04] : [0.04, 0.4, 0.4]} />
              <meshStandardMaterial color="#795548" roughness={1} />
            </mesh>
          </group>
        ))}

        {/* Roof */}
        <mesh position={[0, 1.95, 0]} castShadow rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.6, 1, 4]} />
          <meshStandardMaterial color={roofColor} roughness={0.9} />
        </mesh>

        {/* Chimney */}
        <mesh position={[0.5, 2.1, -0.3]} castShadow>
          <boxGeometry args={[0.25, 0.5, 0.25]} />
          <meshStandardMaterial color="#795548" roughness={1} />
        </mesh>

        {/* Smoke particles from chimney */}
        <SmokeParticles position={[0.5, 2.4, -0.3]} />

        {/* Interior glow */}
        {(hovered || isSelected) && (
          <pointLight position={[0, 0.8, 0.5]} color="#FFCC80" intensity={3} distance={4} />
        )}

        {/* Name label */}
        <Float speed={1.5} floatIntensity={0.2}>
          <Text
            position={[0, 3, 0]}
            fontSize={0.22}
            color="#5D4037"
            anchorX="center"
            anchorY="middle"
            maxWidth={3}
            textAlign="center"
          >
            {career.name}
          </Text>
        </Float>

        {/* Small garden in front */}
        <mesh position={[0, 0.02, 1.4]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.4, 16]} />
          <meshStandardMaterial color="#66BB6A" roughness={1} />
        </mesh>
        {/* Flower */}
        <mesh position={[0.15, 0.15, 1.4]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color={baseColor} roughness={0.8} />
        </mesh>
        <mesh position={[-0.15, 0.12, 1.35]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#FFAB91" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

/* ─── Smoke from chimneys ─── */
function SmokeParticles({ position }: { position: [number, number, number] }) {
  const count = 5;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const phase = (t * 0.4 + i * 0.8) % 4;
      dummy.position.set(
        position[0] + Math.sin(t * 0.3 + i) * 0.1,
        position[1] + phase * 0.3,
        position[2] + Math.cos(t * 0.2 + i) * 0.08
      );
      const s = 0.04 + phase * 0.02;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#D7CCC8" transparent opacity={0.3} />
    </instancedMesh>
  );
}

/* ─── Tree with variety ─── */
function Tree({ position, scale = 1, treeType = 0 }: { position: [number, number, number]; scale?: number; treeType?: number }) {
  const colors = ["#4CAF50", "#66BB6A", "#43A047", "#81C784"];
  const leafColor = colors[treeType % colors.length];

  const groupRef = useRef<THREE.Group>(null);
  const [wiggle, setWiggle] = useState(0);

  useFrame((_, delta) => {
    if (groupRef.current && wiggle > 0) {
      groupRef.current.rotation.z = Math.sin(wiggle * 15) * 0.1 * wiggle;
      groupRef.current.rotation.x = Math.cos(wiggle * 12) * 0.05 * wiggle;
      setWiggle((w) => Math.max(0, w - delta * 1.5));
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        setWiggle(1);
      }}
      onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { document.body.style.cursor = "default"; }}
    >
      {/* Trunk */}
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.1, 1.2, 6]} />
        <meshStandardMaterial color="#6D4C41" roughness={1} />
      </mesh>
      {/* Canopy layers */}
      {treeType % 2 === 0 ? (
        <>
          <mesh position={[0, 1.4, 0]} castShadow>
            <sphereGeometry args={[0.5, 8, 8]} />
            <meshStandardMaterial color={leafColor} roughness={0.9} />
          </mesh>
          <mesh position={[0.15, 1.7, 0.1]} castShadow>
            <sphereGeometry args={[0.3, 8, 8]} />
            <meshStandardMaterial color={new THREE.Color(leafColor).multiplyScalar(1.1)} roughness={0.9} />
          </mesh>
        </>
      ) : (
        <mesh position={[0, 1.5, 0]} castShadow>
          <coneGeometry args={[0.55, 1.4, 8]} />
          <meshStandardMaterial color={leafColor} roughness={0.9} />
        </mesh>
      )}
    </group>
  );
}

/* ─── Fence segments ─── */
function FenceSegment({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
  const dx = end[0] - start[0];
  const dz = end[2] - start[2];
  const length = Math.sqrt(dx * dx + dz * dz);
  const angle = Math.atan2(dx, dz);
  const cx = (start[0] + end[0]) / 2;
  const cz = (start[2] + end[2]) / 2;
  const postCount = Math.max(2, Math.floor(length / 1.5));

  return (
    <group>
      {/* Horizontal rail */}
      <mesh position={[cx, 0.35, cz]} rotation={[0, angle, 0]}>
        <boxGeometry args={[0.04, 0.04, length]} />
        <meshStandardMaterial color="#8D6E63" roughness={1} />
      </mesh>
      <mesh position={[cx, 0.55, cz]} rotation={[0, angle, 0]}>
        <boxGeometry args={[0.04, 0.04, length]} />
        <meshStandardMaterial color="#8D6E63" roughness={1} />
      </mesh>
      {/* Posts */}
      {Array.from({ length: postCount }).map((_, i) => {
        const t = i / (postCount - 1);
        return (
          <mesh key={i} position={[start[0] + dx * t, 0.35, start[2] + dz * t]}>
            <boxGeometry args={[0.06, 0.7, 0.06]} />
            <meshStandardMaterial color="#6D4C41" roughness={1} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ─── Well (village center piece) ─── */
function Well({ position }: { position: [number, number, number] }) {
  const bucketRef = useRef<THREE.Mesh>(null);
  const [bucketState, setBucketState] = useState<"idle" | "down" | "up">("idle");
  const [bucketY, setBucketY] = useState(0.8);

  useFrame((_, delta) => {
    if (!bucketRef.current) return;

    if (bucketState === "down") {
      setBucketY((y) => {
        const nextY = y - delta;
        if (nextY <= 0.1) {
          setBucketState("up");
          return 0.1;
        }
        return nextY;
      });
    } else if (bucketState === "up") {
      setBucketY((y) => {
        const nextY = y + delta;
        if (nextY >= 0.8) {
          setBucketState("idle");
          return 0.8;
        }
        return nextY;
      });
    }

    bucketRef.current.position.y = bucketY;
  });

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        if (bucketState === "idle") setBucketState("down");
      }}
      onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { document.body.style.cursor = "default"; }}
    >
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.6, 0.7, 0.6, 12]} />
        <meshStandardMaterial color="#8D6E63" roughness={1} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.1, 12]} />
        <meshStandardMaterial color="#42A5F5" roughness={0.5} transparent opacity={0.7} />
      </mesh>
      {/* Roof supports */}
      <mesh position={[-0.4, 0.9, 0]}>
        <boxGeometry args={[0.06, 1.2, 0.06]} />
        <meshStandardMaterial color="#5D4037" roughness={1} />
      </mesh>
      <mesh position={[0.4, 0.9, 0]}>
        <boxGeometry args={[0.06, 1.2, 0.06]} />
        <meshStandardMaterial color="#5D4037" roughness={1} />
      </mesh>
      {/* Little roof */}
      <mesh position={[0, 1.6, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.7, 0.4, 4]} />
        <meshStandardMaterial color="#795548" roughness={1} />
      </mesh>

      {/* Rope (simple cylinder) */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.8, 4]} />
        <meshStandardMaterial color="#E0E0E0" />
      </mesh>

      {/* Bucket */}
      <mesh ref={bucketRef} position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.15, 0.1, 0.2, 8]} />
        <meshStandardMaterial color="#A1887F" />
      </mesh>
    </group>
  );
}

/* ─── Windmill ─── */
function Windmill({ position }: { position: [number, number, number] }) {
  const bladeRef = useRef<THREE.Group>(null);
  const [speed, setSpeed] = useState(0.6);

  useFrame((_, delta) => {
    if (bladeRef.current) bladeRef.current.rotation.z -= delta * speed;
    // Gradually slow down to base speed
    if (speed > 0.6) {
      setSpeed((s) => Math.max(0.6, s - delta * 0.5));
    }
  });

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        setSpeed(4.0); // Spin fast on click
      }}
      onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { document.body.style.cursor = "default"; }}
    >
      <mesh position={[0, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.35, 3.6, 8]} />
        <meshStandardMaterial color="#BCAAA4" roughness={0.9} />
      </mesh>
      <group ref={bladeRef} position={[0, 3.6, 0.3]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
            <boxGeometry args={[0.12, 1.8, 0.02]} />
            <meshStandardMaterial color="#6D4C41" roughness={1} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ─── Lamp Post ─── */
function LampPost({ position }: { position: [number, number, number] }) {
  const [isOn, setIsOn] = useState(true);

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        setIsOn(!isOn);
      }}
      onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { document.body.style.cursor = "default"; }}
    >
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.03, 0.05, 2, 6]} />
        <meshStandardMaterial color="#5D4037" roughness={1} />
      </mesh>
      <mesh position={[0, 2.1, 0]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshBasicMaterial color={isOn ? "#FFF9C4" : "#555"} />
      </mesh>
      {isOn && <pointLight position={[0, 2.1, 0]} color="#FFCC80" intensity={1.5} distance={5} />}
    </group>
  );
}

/* ─── Road connecting villages ─── */
function VillageRoad({ from, to }: { from: [number, number, number]; to: [number, number, number] }) {
  const dx = to[0] - from[0];
  const dz = to[2] - from[2];
  const length = Math.sqrt(dx * dx + dz * dz);
  const angle = Math.atan2(dx, dz);
  const cx = (from[0] + to[0]) / 2;
  const cz = (from[2] + to[2]) / 2;

  return (
    <mesh position={[cx, 0.01, cz]} rotation={[-Math.PI / 2, 0, -angle]}>
      <planeGeometry args={[1.2, length]} />
      <meshStandardMaterial color="#A1887F" roughness={1} />
    </mesh>
  );
}

/* ─── Village Sign ─── */
function VillageSign({ position, name, icon }: { position: [number, number, number]; name: string; icon: string }) {
  return (
    <group position={position}>
      {/* Post */}
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[0.08, 1.2, 0.08]} />
        <meshStandardMaterial color="#5D4037" roughness={1} />
      </mesh>
      {/* Sign board */}
      <mesh position={[0, 1.3, 0]}>
        <boxGeometry args={[2.2, 0.6, 0.06]} />
        <meshStandardMaterial color="#FFFDE7" roughness={0.8} />
      </mesh>
      <Text
        position={[0, 1.3, 0.04]}
        fontSize={0.22}
        color="#5D4037"
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
      >
        {icon} {name}
      </Text>
    </group>
  );
}

/* ─── Fireflies ─── */
function Fireflies({ center, radius = 12 }: { center: [number, number, number]; radius?: number }) {
  const count = 15;
  const ref = useRef<THREE.InstancedMesh>(null);
  const offsets = useMemo(() =>
    Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * radius * 2,
      y: 0.5 + Math.random() * 3,
      z: (Math.random() - 0.5) * radius * 2,
      speed: 0.2 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
    })),
    [radius]
  );

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const dummy = new THREE.Object3D();
    offsets.forEach((o, i) => {
      dummy.position.set(
        center[0] + o.x + Math.sin(t * o.speed + o.phase) * 0.8,
        o.y + Math.sin(t * o.speed * 1.5 + o.phase) * 0.4,
        center[2] + o.z + Math.cos(t * o.speed + o.phase) * 0.8
      );
      const s = 0.03 + Math.sin(t * 2 + o.phase) * 0.015;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      ref.current!.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#FFF9C4" transparent opacity={0.85} />
    </instancedMesh>
  );
}

/* ─── Animated Birds ─── */
function Birds({ center }: { center: [number, number, number] }) {
  const count = 5;
  const ref = useRef<THREE.InstancedMesh>(null);
  const data = useMemo(() =>
    Array.from({ length: count }, () => ({
      radius: 5 + Math.random() * 8,
      height: 5 + Math.random() * 4,
      speed: 0.15 + Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
    })),
    []
  );

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const dummy = new THREE.Object3D();
    data.forEach((b, i) => {
      const angle = t * b.speed + b.phase;
      dummy.position.set(
        center[0] + Math.cos(angle) * b.radius,
        b.height + Math.sin(t * 0.5 + b.phase) * 0.5,
        center[2] + Math.sin(angle) * b.radius
      );
      dummy.rotation.y = -angle + Math.PI / 2;
      dummy.scale.set(0.08, 0.02, 0.15);
      dummy.updateMatrix();
      ref.current!.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#5D4037" />
    </instancedMesh>
  );
}

/* ─── Bench ─── */
function Bench({ position, rotation = [0, 0, 0] }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation as [number, number, number]}>
      {/* Seat */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.6, 0.08, 0.5]} />
        <meshStandardMaterial color="#8D6E63" roughness={0.9} />
      </mesh>
      {/* Backrest */}
      <mesh position={[0, 0.8, -0.2]} rotation={[0.2, 0, 0]} castShadow>
        <boxGeometry args={[1.6, 0.4, 0.08]} />
        <meshStandardMaterial color="#8D6E63" roughness={0.9} />
      </mesh>
      {/* Legs left */}
      <mesh position={[-0.6, 0.2, 0.1]} castShadow>
        <boxGeometry args={[0.08, 0.4, 0.08]} />
        <meshStandardMaterial color="#4E342E" roughness={1} />
      </mesh>
      <mesh position={[-0.6, 0.2, -0.1]} castShadow>
        <boxGeometry args={[0.08, 0.4, 0.08]} />
        <meshStandardMaterial color="#4E342E" roughness={1} />
      </mesh>
      {/* Legs right */}
      <mesh position={[0.6, 0.2, 0.1]} castShadow>
        <boxGeometry args={[0.08, 0.4, 0.08]} />
        <meshStandardMaterial color="#4E342E" roughness={1} />
      </mesh>
      <mesh position={[0.6, 0.2, -0.1]} castShadow>
        <boxGeometry args={[0.08, 0.4, 0.08]} />
        <meshStandardMaterial color="#4E342E" roughness={1} />
      </mesh>
    </group>
  );
}

/* ─── Bush ─── */
function Bush({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const wiggleOffset = useMemo(() => Math.random() * Math.PI * 2, []);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      // Gentle constant rustle
      const t = clock.getElapsedTime() * 2 + wiggleOffset;
      groupRef.current.rotation.y = Math.sin(t) * 0.03;
      groupRef.current.rotation.z = Math.cos(t * 0.8) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh position={[0, 0.3, 0]} castShadow>
        <sphereGeometry args={[0.6, 12, 12]} />
        <meshStandardMaterial color="#388E3C" roughness={0.9} />
      </mesh>
      <mesh position={[-0.3, 0.2, 0.2]} castShadow>
        <sphereGeometry args={[0.4, 8, 8]} />
        <meshStandardMaterial color="#4CAF50" roughness={0.9} />
      </mesh>
      <mesh position={[0.3, 0.25, -0.1]} castShadow>
        <sphereGeometry args={[0.5, 8, 8]} />
        <meshStandardMaterial color="#2E7D32" roughness={0.9} />
      </mesh>
      {/* Little berries */}
      <mesh position={[0.2, 0.6, 0.4]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#E53935" roughness={0.5} />
      </mesh>
      <mesh position={[-0.4, 0.4, 0.4]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#E53935" roughness={0.5} />
      </mesh>
    </group>
  );
}

/* ─── Decorative Cart ─── */
function Cart({ position, rotation = [0, 0, 0] }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation as [number, number, number]}>
      {/* Base */}
      <mesh position={[0, 0.6, 0]} castShadow>
        <boxGeometry args={[2, 0.2, 1.2]} />
        <meshStandardMaterial color="#795548" roughness={0.9} />
      </mesh>

      {/* Sides */}
      <mesh position={[0, 0.9, 0.55]} castShadow>
        <boxGeometry args={[2, 0.4, 0.1]} />
        <meshStandardMaterial color="#8D6E63" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.9, -0.55]} castShadow>
        <boxGeometry args={[2, 0.4, 0.1]} />
        <meshStandardMaterial color="#8D6E63" roughness={0.9} />
      </mesh>
      <mesh position={[-0.95, 0.9, 0]} castShadow>
        <boxGeometry args={[0.1, 0.4, 1]} />
        <meshStandardMaterial color="#8D6E63" roughness={0.9} />
      </mesh>

      {/* Handles */}
      <mesh position={[1.4, 0.7, 0.4]} rotation={[0, 0, -0.2]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 1]} />
        <meshStandardMaterial color="#5D4037" roughness={1} />
      </mesh>
      <mesh position={[1.4, 0.7, -0.4]} rotation={[0, 0, -0.2]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 1]} />
        <meshStandardMaterial color="#5D4037" roughness={1} />
      </mesh>

      {/* Wheels */}
      <group position={[-0.4, 0.4, 0.65]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.1, 16]} />
          <meshStandardMaterial color="#5D4037" roughness={0.8} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.12, 16]} />
          <meshStandardMaterial color="#3E2723" roughness={0.9} />
        </mesh>
      </group>
      <group position={[-0.4, 0.4, -0.65]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.1, 16]} />
          <meshStandardMaterial color="#5D4037" roughness={0.8} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.12, 16]} />
          <meshStandardMaterial color="#3E2723" roughness={0.9} />
        </mesh>
      </group>

      {/* Front stand */}
      <mesh position={[0.6, 0.25, 0]} castShadow>
        <boxGeometry args={[0.1, 0.5, 0.8]} />
        <meshStandardMaterial color="#5D4037" roughness={1} />
      </mesh>

      {/* Cargo (Boxes/Sacks) */}
      <mesh position={[-0.5, 0.85, 0]} rotation={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.6, 0.5, 0.6]} />
        <meshStandardMaterial color="#D7CCC8" roughness={0.8} />
      </mesh>
      <mesh position={[0.3, 0.8, 0.1]} rotation={[0, -0.1, 0]} castShadow>
        <boxGeometry args={[0.7, 0.4, 0.5]} />
        <meshStandardMaterial color="#E8F5E9" roughness={0.8} />
      </mesh>
    </group>
  );
}

/* ─── Pond ─── */
function Pond({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  const [ripple, setRipple] = useState(0);

  useFrame(({ clock }, delta) => {
    if (ref.current) {
      (ref.current.material as THREE.MeshStandardMaterial).opacity = 0.6 + Math.sin(clock.getElapsedTime() * 0.5) * 0.1;

      if (ripple > 0) {
        const scale = 1 + Math.sin((1 - ripple) * Math.PI * 4) * 0.1 * ripple;
        ref.current.scale.set(scale, scale, 1);
        setRipple((r) => Math.max(0, r - delta * 1.5));
      } else {
        ref.current.scale.set(1, 1, 1);
      }
    }
  });

  return (
    <mesh
      ref={ref}
      position={position}
      rotation={[-Math.PI / 2, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        setRipple(1);
      }}
      onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { document.body.style.cursor = "default"; }}
    >
      <circleGeometry args={[1.5, 24]} />
      <meshStandardMaterial color="#42A5F5" roughness={0.3} transparent opacity={0.6} />
    </mesh>
  );
}

/* ═══════════════════════════════════════════
   COMPLETE VILLAGE
   ═══════════════════════════════════════════ */
function Village({
  village,
  onSelectCareer,
  selectedCareerId,
}: {
  village: CareerVillage;
  onSelectCareer: (careerId: string) => void;
  selectedCareerId: string | null;
}) {
  const center = VILLAGE_CENTERS[village.id] || [0, 0, 0];
  const homePositions = getHomePositions(village.careers.length, 7);

  // Generate trees around the village
  const trees = useMemo(() => {
    const result: { pos: [number, number, number]; scale: number; type: number }[] = [];
    for (let i = 0; i < 18; i++) {
      const angle = (i / 18) * Math.PI * 2 + Math.random() * 0.3;
      const r = 11 + Math.random() * 5;
      result.push({
        pos: [center[0] + Math.cos(angle) * r, 0, center[2] + Math.sin(angle) * r],
        scale: 0.7 + Math.random() * 0.6,
        type: i,
      });
    }
    // Inner trees
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + 0.5;
      const r = 3 + Math.random() * 2;
      result.push({
        pos: [center[0] + Math.cos(angle) * r, 0, center[2] + Math.sin(angle) * r],
        scale: 0.5 + Math.random() * 0.4,
        type: i + 18,
      });
    }
    return result;
  }, [center]);

  return (
    <group>
      {/* Village ground (circular clearing) */}
      <mesh position={[center[0], 0.005, center[2]]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[14, 32]} />
        <meshStandardMaterial color="#C5B89A" roughness={1} />
      </mesh>

      {/* Inner village square */}
      <mesh position={[center[0], 0.01, center[2]]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.5, 6]} />
        <meshStandardMaterial color="#D7CCC8" roughness={1} />
      </mesh>

      {/* Village sign */}
      <VillageSign
        position={[center[0], 0, center[2] + 12]}
        name={village.name}
        icon={village.icon}
      />

      {/* Well in center */}
      <Well position={[center[0], 0, center[2]]} />

      {/* Career Homes */}
      {village.careers.map((career, i) => (
        <CareerHome
          key={career.id}
          career={career}
          position={[
            center[0] + homePositions[i][0],
            0,
            center[2] + homePositions[i][2],
          ]}
          color={village.color}
          onClick={() => onSelectCareer(career.id)}
          isSelected={selectedCareerId === career.id}
        />
      ))}

      {/* Paths from center to each home */}
      {homePositions.map((pos, i) => (
        <VillageRoad
          key={i}
          from={[center[0], 0, center[2]]}
          to={[center[0] + pos[0], 0, center[2] + pos[2]]}
        />
      ))}

      {/* Fences around outer edge */}
      <FenceSegment
        start={[center[0] - 10, 0, center[2] + 10]}
        end={[center[0] + 10, 0, center[2] + 10]}
      />
      <FenceSegment
        start={[center[0] + 10, 0, center[2] + 10]}
        end={[center[0] + 10, 0, center[2] - 8]}
      />
      <FenceSegment
        start={[center[0] - 10, 0, center[2] + 10]}
        end={[center[0] - 10, 0, center[2] - 8]}
      />

      {/* Trees */}
      {trees.map((t, i) => (
        <Tree key={i} position={t.pos as [number, number, number]} scale={t.scale} treeType={t.type} />
      ))}

      {/* Lamp posts */}
      <LampPost position={[center[0] + 3, 0, center[2] + 3]} />
      <LampPost position={[center[0] - 3, 0, center[2] - 3]} />

      {/* Pond */}
      <Pond position={[center[0] + 9, 0.02, center[2] - 5]} />

      {/* Benches */}
      <Bench position={[center[0] + 4, 0, center[2] + 4]} rotation={[0, Math.PI / 4, 0]} />
      <Bench position={[center[0] - 4, 0, center[2] - 4]} rotation={[0, -Math.PI * 0.75, 0]} />

      {/* Bushes */}
      <Bush position={[center[0] + 2, 0, center[2] + 5]} scale={1.2} />
      <Bush position={[center[0] - 5, 0, center[2] + 2]} scale={0.8} />
      <Bush position={[center[0] + 8, 0, center[2] - 2]} scale={1.5} />
      <Bush position={[center[0] - 2, 0, center[2] - 6]} scale={1} />

      {/* Decorative Carts (only spawn in some villages) */}
      {village.id === "agriculture" || village.id === "business" ? (
        <Cart position={[center[0] - 6, 0, center[2] + 4]} rotation={[0, 0.5, 0]} />
      ) : null}

      {/* Windmill */}
      <Windmill position={[center[0] - 9, 0, center[2] - 4]} />

      {/* Fireflies */}
      <Fireflies center={center as [number, number, number]} />

      {/* Birds */}
      <Birds center={center as [number, number, number]} />
    </group>
  );
}

/* ═══════════════════════════════════════════
   WORLD GROUND
   ═══════════════════════════════════════════ */
function WorldGround() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[200, 200]} />
      <meshStandardMaterial color="#A5D6A7" roughness={1} />
    </mesh>
  );
}

/* ─── Roads between villages ─── */
function InterVillageRoads() {
  const centers = Object.values(VILLAGE_CENTERS);
  // Connect center village to all others
  return (
    <group>
      {centers.slice(1).map((c, i) => (
        <VillageRoad key={i} from={centers[0]} to={c} />
      ))}
    </group>
  );
}

/* ─── Hot Air Balloon ─── */
function HotAirBalloon({
  startPos,
  color,
  speed,
  radius
}: {
  startPos: [number, number, number],
  color: string,
  speed: number,
  radius: number
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime() * speed + offset;

    // Circular path with slight vertical bobbing
    groupRef.current.position.x = startPos[0] + Math.cos(t) * radius;
    groupRef.current.position.z = startPos[2] + Math.sin(t) * radius;
    groupRef.current.position.y = startPos[1] + Math.sin(t * 2) * 2;

    // Slight tilt in direction of movement
    groupRef.current.rotation.z = Math.sin(t) * 0.1;
    groupRef.current.rotation.x = Math.cos(t) * 0.1;
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = "default"; }}
    >
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Balloon envelop */}
        <mesh position={[0, 3, 0]} castShadow>
          <sphereGeometry args={[1.5, 32, 32]} />
          <meshStandardMaterial color={hovered ? new THREE.Color(color).lerp(new THREE.Color("#fff"), 0.3) : color} roughness={0.7} />
        </mesh>
        {/* Balloon base scale */}
        <mesh position={[0, 1.8, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.8, 1, 16]} />
          <meshStandardMaterial color={color} roughness={0.7} />
        </mesh>

        {/* Basket ropes */}
        <mesh position={[-0.4, 1.2, -0.4]} rotation={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.02, 0.02, 1]} />
          <meshStandardMaterial color="#8D6E63" />
        </mesh>
        <mesh position={[0.4, 1.2, -0.4]} rotation={[0, 0, 0.2]}>
          <cylinderGeometry args={[0.02, 0.02, 1]} />
          <meshStandardMaterial color="#8D6E63" />
        </mesh>
        <mesh position={[-0.4, 1.2, 0.4]} rotation={[-0.2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1]} />
          <meshStandardMaterial color="#8D6E63" />
        </mesh>
        <mesh position={[0.4, 1.2, 0.4]} rotation={[0.2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1]} />
          <meshStandardMaterial color="#8D6E63" />
        </mesh>

        {/* Basket */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[1, 0.8, 1]} />
          <meshStandardMaterial color="#6D4C41" roughness={1} />
        </mesh>

        {/* Burner fire */}
        <mesh position={[0, 1.2, 0]}>
          <coneGeometry args={[0.3, 0.6, 8]} />
          <meshBasicMaterial color="#FFB74D" transparent opacity={0.8} />
        </mesh>
        <pointLight position={[0, 1.2, 0]} color="#FF9800" intensity={2} distance={5} />
      </Float>
    </group>
  );
}

/* ═══════════════════════════════════════════
   SKY ELEMENTS
   ═══════════════════════════════════════════ */

/* ─── Procedural Clouds ─── */
function Clouds() {
  const count = 20;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const cloudData = useMemo(() =>
    Array.from({ length: count }, () => {
      // Create random positions in a large area high above the ground
      const angle = Math.random() * Math.PI * 2;
      const radius = 20 + Math.random() * 80;
      return {
        x: Math.cos(angle) * radius,
        y: 40 + Math.random() * 20, // Height
        z: Math.sin(angle) * radius,
        scale: 2 + Math.random() * 4,
        speed: 0.1 + Math.random() * 0.3,
        rotationOffset: Math.random() * Math.PI
      };
    }),
    []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const dummy = new THREE.Object3D();

    cloudData.forEach((cloud, i) => {
      // Slowly drift clouds across the sky
      const driftX = cloud.x + t * cloud.speed;
      // Wrap around if they go too far
      const finalX = ((driftX + 150) % 300) - 150;

      dummy.position.set(finalX, cloud.y, cloud.z);
      dummy.rotation.set(0, cloud.rotationOffset, 0);

      // Make them slightly squashed
      dummy.scale.set(cloud.scale * 1.5, cloud.scale * 0.6, cloud.scale);

      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial
        color="#FFFFFF"
        transparent
        opacity={0.6}
        roughness={1}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

/* ═══════════════════════════════════════════
   CAMERA CONTROLLER
   ═══════════════════════════════════════════ */
function CameraController({ targetVillageId }: { targetVillageId: string | null }) {
  const { camera } = useThree();
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const center = targetVillageId
      ? VILLAGE_CENTERS[targetVillageId] || [0, 0, 0]
      : [0, 0, 0];

    const camDest = targetVillageId
      ? new THREE.Vector3(center[0] + 8, 10, center[2] + 14)
      : new THREE.Vector3(0, 25, 35);

    const lookDest = new THREE.Vector3(center[0], 0, center[2]);

    camera.position.lerp(camDest, delta * 1.5);
    lookTarget.current.lerp(lookDest, delta * 1.5);
    camera.lookAt(lookTarget.current);
  });

  return null;
}

/* ═══════════════════════════════════════════
   MAIN EXPORTED SCENE
   ═══════════════════════════════════════════ */
interface VillageSceneProps {
  selectedVillageId: string | null;
  selectedCareerId: string | null;
  onSelectCareer: (careerId: string) => void;
  onDeselectAll: () => void;
}

const VillageScene = ({ selectedVillageId, selectedCareerId, onSelectCareer, onDeselectAll }: VillageSceneProps) => {
  return (
    <div className="w-full h-screen">
      <Canvas
        shadows
        camera={{ position: [0, 25, 35], fov: 50 }}
        onPointerMissed={onDeselectAll}
      >
        {/* Warm sunset lighting */}
        <ambientLight intensity={0.35} color="#FFE0B2" />
        <directionalLight
          position={[20, 30, 20]}
          intensity={1.2}
          color="#FFCC80"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-far={100}
          shadow-camera-left={-40}
          shadow-camera-right={40}
          shadow-camera-top={40}
          shadow-camera-bottom={-40}
        />
        <directionalLight position={[-15, 15, -15]} intensity={0.25} color="#B3E5FC" />
        <hemisphereLight color="#FFE0B2" groundColor="#8D6E63" intensity={0.3} />

        <fog attach="fog" args={["#E8D5C4", 30, 80]} />

        <Sky
          sunPosition={[10, 2, -5]}
          turbidity={8}
          rayleigh={2}
          mieCoefficient={0.005}
          mieDirectionalG={0.8}
        />

        <CameraController targetVillageId={selectedVillageId} />

        <WorldGround />
        <InterVillageRoads />
        <Clouds />

        {/* Hot Air Balloons drifting over the landscape */}
        <HotAirBalloon startPos={[20, 18, -30]} color="#FF5252" speed={0.05} radius={40} />
        <HotAirBalloon startPos={[-40, 25, 20]} color="#448AFF" speed={0.02} radius={60} />
        <HotAirBalloon startPos={[0, 30, 0]} color="#FFB300" speed={0.08} radius={25} />

        {/* Render all villages */}
        {careerVillages.map((village) => (
          <Village
            key={village.id}
            village={village}
            onSelectCareer={onSelectCareer}
            selectedCareerId={selectedCareerId}
          />
        ))}
      </Canvas>
    </div>
  );
};

export default VillageScene;
