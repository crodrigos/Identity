import { PivotControls } from "@react-three/drei";
import { useControls } from "leva";
import React, { useRef } from "react";
import { Mesh, BufferGeometry, MeshStandardMaterial, Group } from "three";

interface ISphereProps {}

export const Sphere: React.FC<ISphereProps> = (props) => {
  const sphereRef = useRef<Mesh<BufferGeometry, MeshStandardMaterial>>(null)
  const pivotRef = useRef<Group>(null)

  const { position, color, gizmo } = useControls('Sphere', {
    position: [0, 0, 0],
    color: 'darkorange',
    gizmo: false,
  })

  return (
    <PivotControls anchor={[0, 0, 0]} depthTest={false} visible={gizmo} ref={pivotRef}>
      <mesh position={position} ref={sphereRef} castShadow>
        <sphereGeometry args={[1, 30, 30]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </PivotControls>
  )
};
