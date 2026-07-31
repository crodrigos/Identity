import React, { useEffect, useRef, useState } from 'react'
import { Cube, CubeRefType } from '../Cube/Cube'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import {
  BoxGeometry,
  Euler,
  GridHelper,
  Mesh,
  MeshBasicMaterial,
  Object3DEventMap,
  Scene as THREE_Scene,
} from 'three'
import { Sphere } from '../Sphere/Sphere'
import { RadialDiagram } from '../RadialDiagram/RadialDiagram'
import { useControls } from 'leva'

interface ISceneProps {}

const Scene: React.FC<ISceneProps> = (props) => {
  const controls = useControls('Radial Diagram', {
    showRads: true,
    numberPoints: {
      value: 5,
      min: 1,
      max: 12,
      step: 1,
    },
  })

  const [Points, setPoints] = useState<number[]>([])

  useEffect(() => {
    setPoints(generatePoints(controls.numberPoints))
  }, [controls.numberPoints])

  useEffect(() => {
    setPoints(generatePoints(controls.numberPoints))
  }, [])

  const generatePoints = (N: number): number[] => {
    let ps = []
    for (let i = 0; i < N; i++) {
      ps.push(Math.max(Math.random(), Math.random(), Math.random()))
    }
    return ps
  }

  return (
    <>
      <RadialDiagram radius={3} points={Points} showBars={controls.showRads} />

      <directionalLight
        position={[-2, 2, 3]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[1024 * 2, 1024 * 2]}
      />
      <ambientLight intensity={0.2} />

      <gridHelper position={[0, 0, 0]} />

      <OrbitControls position={[0, 5, -5]} />
      <PerspectiveCamera position={[0, 3, 5]} rotation={[0, 0, 0]} />
    </>
  )
}

export const SceneWrapper: React.FC<ISceneProps> = (props) => {
  return (
    <Canvas>
      <Scene />
    </Canvas>
  )
}

export default SceneWrapper
