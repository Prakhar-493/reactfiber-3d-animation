import React from 'react'
import { Canvas } from '@react-three/fiber'
import './style.css'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

import { OrbitControls, useTexture } from '@react-three/drei'

const CylinderWithTexture = () => {
  const texture = useTexture('/pic.png')

  const ref = React.useRef()
  // Rotation along y axis - using delta time for smooth, frame-rate independent animation
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.5; // Rotate at 0.5 radians per second
    }
  });

  return (
    <mesh ref={ref} rotation={[0, 0, 0]}>
      <cylinderGeometry args={[1, 1, 1, 60, 60, true]} />
      <meshStandardMaterial side={THREE.DoubleSide} map={texture} transparent />
    </mesh>
  )
}

const App = () => {
  return (
    <>
      <Canvas camera={{ fov: 30 }}>
        <OrbitControls />
        <ambientLight />
        <CylinderWithTexture />
      </Canvas>
      <div className="animated-text">
        <p>Rotating 3D Cylinder</p>
      </div>
    </>
  )
}

export default App