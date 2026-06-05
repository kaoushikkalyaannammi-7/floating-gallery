import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import PhotoPlane from "./PhotoPlane";


function GalaxyBackground() {
  const texture = useLoader(
    THREE.TextureLoader,
    "/galaxy-bg.jpeg"
  );

  return (
    <mesh position={[0, 0, -500]}>
      <planeGeometry args={[1000, 400]} />
      <meshBasicMaterial
        map={texture}
      />
    </mesh>
  );
}

export default function Scene({ images,onImageClick }) {
    // console.log("Scene received:", onImageClick);
  return (
    <Canvas
      camera={{
        position: [0, 0, 60],
        fov: 75,
      }}
      
    >
      
        <fog attach="fog" args={["#020205", 50, 300]} />
      {/* Lighting */}
      <>
  <ambientLight intensity={1.2} />

  <pointLight
    position={[50, 50, 50]}
    intensity={2}
  />

  <pointLight
    position={[-50, -50, -50]}
    intensity={1}
  />
</>

      {/* Star Background */}
      <>
  <Stars
    radius={100}
    depth={20}
    count={2000}
    factor={2}
    fade
  />

  <Stars
    radius={300}
    depth={60}
    count={5000}
    factor={4}
    fade
  />

  <Stars
    radius={600}
    depth={120}
    count={10000}
    factor={6}
    fade
  />
</>
      {/* Camera Controls */}
      <OrbitControls
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        dampingFactor={0.05}
      />

      <mesh position={[0, 0, -250]}>
  <sphereGeometry args={[40, 32, 32]} />

  <meshBasicMaterial
    color="#4c6fff"
    transparent
    opacity={0.12}
  />
</mesh>


      {/* Images */}
      {images.map((img) => (
        <PhotoPlane
          key={img.id}
          img={img}
          onClick={onImageClick}
        />
      ))}
    </Canvas>
  );
}