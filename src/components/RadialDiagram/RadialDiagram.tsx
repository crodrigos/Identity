import React, { useEffect, useRef, useState } from 'react'
import { Euler, Vector3 } from 'three'
import { Line, PivotControls } from '@react-three/drei'
import { CSS2DObject, CSS3DObject, LineMaterial } from 'three/examples/jsm/Addons.js'
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js'

interface IRadialDiagramProps {
  position?: Vector3
  rotation?: Euler
  points: number[]
  radius: number
  color?: string
  pointsRadius?: number
  showBars?: boolean
}

export const RadialDiagram: React.FC<IRadialDiagramProps> = ({
  position,
  rotation,
  points,
  radius,
  color = 'red',
  pointsRadius = 0.04,
  showBars = true,
}) => {
  const personalityPositions = React.useRef<[number, number, number][]>([])

  const onHoverRef = useRef<boolean>(false)

  useEffect(() => {
    personalityPositions.current = calculatePersonalityPositions()
  }, [points, radius])

  const calculatePersonalityPositions = () => {
    if (!points || points.length === 0) {
      return []
    }

    const angleStep = (Math.PI * 2) / points.length

    // If values look normalized (max <= 1) scale them by `radius`.
    const scale = radius <= 1 ? radius : 1

    const pts: [number, number, number][] = points.map((val, i) => {
      const ang = i * angleStep + angleStep/2 + Math.PI/16
      const r = val * scale
      const x = Math.cos(ang) * r
      const y = Math.sin(ang) * r
      return [x, y, 0]
    })

    console.log({
      points: pts,
      step: angleStep,
      scale: scale,
    })

    return pts
  }

  return (
    <group position={position} rotation={rotation}>
      {personalityPositions.current.map((point, index) => (
        <>
          <mesh key={index} position={point}>
            <sphereGeometry args={[pointsRadius, 16, 16]} />
            <meshStandardMaterial color={color} />
          </mesh>
          {showBars && (
            <Line
              key={`line-${index}`}
              points={[
                [0, 0, 0],
                [point[0], point[1], point[2]],
              ]}
              color={color}
            />
          )}
        </>
      ))}
      {showBars && personalityPositions.current.length != 0 && (
        <Line
          points={[...personalityPositions.current, personalityPositions.current[0]]}
          color={color}
        />
      )}
    </group>
  )
}
