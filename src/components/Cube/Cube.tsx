import { useFrame } from '@react-three/fiber'
import React, { forwardRef, Ref, useRef } from 'react'
import {
  Mesh,
  BufferGeometry,
  Material,
  NormalBufferAttributes,
  Object3DEventMap,
} from 'three'

export type CubeRefType = Mesh<
  BufferGeometry<NormalBufferAttributes>,
  Material | Material[],
  Object3DEventMap
>

export interface ICubeProps {}

export const Cube: React.FC<ICubeProps> = (props) => {

  const cubeRef = useRef<CubeRefType>(null)

  useFrame((state, delta) => {
    cubeRef.current?.rotateX(5)
  })

  return (
    <mesh ref={cubeRef} position-x={2} castShadow>
      <boxGeometry args={[0, 0, 0]} />
      <meshStandardMaterial color={'mediumpurple'} />
    </mesh>
  )
}
