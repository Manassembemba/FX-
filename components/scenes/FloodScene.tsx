import React, { useRef, useState, useMemo } from 'react';
// FIX: Import Vector3 and PlaneGeometry from three to avoid using require() which causes an error.
import { Vector3, PlaneGeometry } from 'three';
import type { Group, Mesh, Texture } from 'three';
import { useFrame, useLoader } from '@react-three/fiber';
import { Box, Plane } from '@react-three/drei';
import { TextureLoader } from 'three/src/loaders/TextureLoader';
// @ts-ignore
import { Water } from 'three-stdlib';

const Sandbag: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <Box position={position} args={[0.8, 0.4, 0.4]}>
      <meshStandardMaterial color="#d2b48c" />
    </Box>
  );
};

const SubmergedCrop: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh>
      <cylinderGeometry args={[0.05, 0.05, 0.8, 4]} />
      <meshStandardMaterial color="#556b2f" />
    </mesh>
  </group>
);

const RisingWater = () => {
    const ref = useRef<Mesh>(null!);
    const normalMap = useLoader(TextureLoader, 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/waternormals.jpg') as Texture;
    normalMap.wrapS = normalMap.wrapT = 1000;
    
    const waterOptions = useMemo(() => ({
        textureWidth: 512,
        textureHeight: 512,
        waterNormals: normalMap,
        // FIX: Use imported Vector3 instead of require('three').Vector3.
        sunDirection: new Vector3(),
        sunColor: 0xffffff,
        waterColor: 0x001e0f,
        distortionScale: 3.7,
        fog: false,
    }), [normalMap]);

    useFrame((state, delta) => {
        if(ref.current) {
            (ref.current.material as any).uniforms.time.value += delta * 0.5;
            if(ref.current.position.y < 0.3) {
                ref.current.position.y += delta * 0.02;
            }
        }
    });

    return (
        // @ts-ignore
        // FIX: Use imported PlaneGeometry instead of require('three').PlaneGeometry.
        <Water ref={ref} args={[new PlaneGeometry(20, 20), waterOptions]} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} />
    );
};


const FloodScene: React.FC = () => {
  const [sandbags, setSandbags] = useState<[number, number, number][]>([]);
  const [draggedBag, setDraggedBag] = useState<[number, number, number] | null>(null);
  const palletRef = useRef<Group>(null!);

  const crops = useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    id: i,
    position: [(Math.random() - 0.5) * 18, 0.4, (Math.random() - 0.5) * 18] as [number, number, number],
  })), []);
  
  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    if (e.object.parent.name === 'pallet') {
        const palletPosition = palletRef.current.position;
        setDraggedBag([palletPosition.x, palletPosition.y, palletPosition.z]);
    }
  };

  const handlePointerMove = (e: any) => {
    if (draggedBag) {
      e.stopPropagation();
      setDraggedBag([e.point.x, 0.2, e.point.z]);
    }
  };

  const handlePointerUp = (e: any) => {
    if (draggedBag) {
      e.stopPropagation();
      setSandbags(prev => [...prev, draggedBag]);
      setDraggedBag(null);
    }
  };

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 10, 7]} intensity={0.8} castShadow />
      <fog attach="fog" args={['#172b3c', 5, 25]} />
      
      {crops.map(crop => <SubmergedCrop key={crop.id} position={crop.position} />)}

      <Plane args={[20, 20]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow onPointerMove={handlePointerMove} onPointerUp={handlePointerUp}>
        <meshStandardMaterial color="#4a3c30" />
      </Plane>
      
      <RisingWater />

      <group name="pallet" ref={palletRef} position={[-8, 0.2, 8]} onPointerDown={handlePointerDown}>
        <Box args={[1, 0.1, 1.5]}>
          <meshStandardMaterial color="saddlebrown" />
        </Box>
        <Sandbag position={[0, 0.2, 0]} />
        <Sandbag position={[0, 0.2, 0.5]} />
        <Sandbag position={[0, 0.2, -0.5]} />
      </group>
      
      {sandbags.map((pos, i) => <Sandbag key={i} position={pos} />)}
      {draggedBag && <Sandbag position={draggedBag} />}
    </>
  );
};

export default FloodScene;
