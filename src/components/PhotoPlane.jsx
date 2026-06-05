import { useMemo, useRef, useState } from "react";
import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";

export default function PhotoPlane({ img,onClick }) {
    // console.log("PhotoPlane received:", onClick);
    console.log(img);
  const texture = useTexture(img.url);
if (!texture?.image) {
  return null;
}
  const aspectRatio =
  texture.image
    ? texture.image.width / texture.image.height
    : 1;

    const baseSize = 8;

const width =
  aspectRatio >= 1
    ? baseSize
    : baseSize * aspectRatio;

const height =
  aspectRatio >= 1
    ? baseSize / aspectRatio
    : baseSize;
    
  const meshRef = useRef();

  const [hovered, setHovered] = useState(false);

const position = useMemo(() => {
  const radius = 40+Math.random() * 40;

  const theta = Math.random() * Math.PI * 2;
  const phi = Math.random() * Math.PI;

  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.sin(phi) * Math.sin(theta);
  const z = radius * Math.cos(phi);

  return [x, y, z];
}, []);


  const floatOffset = useMemo(
    () => Math.random() * Math.PI * 2,
    []
  );

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.elapsedTime;

 meshRef.current.position.y =
  position[1] + Math.sin(time + floatOffset) * 2;

// Always face camera
// meshRef.current.lookAt(state.camera.position);

    const targetScale = hovered ? 1.6: 1;

    meshRef.current.scale.x +=
      (targetScale - meshRef.current.scale.x) * 0.08;

    meshRef.current.scale.y +=
      (targetScale - meshRef.current.scale.y) * 0.08;

    meshRef.current.scale.z +=
      (targetScale - meshRef.current.scale.z) * 0.08;
  });

  return (
   <Billboard position={position}>
  <mesh
    ref={meshRef}
    onPointerOver={() => setHovered(true)}
    onPointerOut={() => setHovered(false)}
    onClick={() => {
      console.log("clicked");
      onClick(img);
    }}
  >
  <planeGeometry
  args={[width, height]}
/>
    <meshBasicMaterial
      map={texture}
      transparent
    />
  </mesh>
</Billboard>
  );
}