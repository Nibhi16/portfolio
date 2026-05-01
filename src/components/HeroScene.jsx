import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const NODE_COUNT = 18

function NeuralNetwork() {
  const groupRef = useRef(null)

  const { positions, edges } = useMemo(() => {
    const generatedPositions = Array.from({ length: NODE_COUNT }, () => {
      const radius = 1.4 + Math.random() * 1.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      return new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.75,
        radius * Math.sin(phi) * Math.sin(theta),
      )
    })

    const generatedEdges = []
    generatedPositions.forEach((start, index) => {
      const distances = generatedPositions
        .map((end, endIndex) => ({
          endIndex,
          distance: start.distanceTo(end),
        }))
        .filter((item) => item.endIndex !== index)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 3)

      distances.forEach(({ endIndex }) => {
        if (index < endIndex) {
          generatedEdges.push([index, endIndex])
        }
      })
    })

    return {
      positions: generatedPositions,
      edges: generatedEdges,
    }
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current) return

    const targetX = THREE.MathUtils.clamp(-state.pointer.y * 0.16, -0.3, 0.3)
    const targetZ = THREE.MathUtils.clamp(state.pointer.x * 0.14, -0.28, 0.28)

    groupRef.current.rotation.y += delta * 0.18
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.06,
    )
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetZ, 0.06)

    const pulse = 0.55 + Math.sin(state.clock.elapsedTime * 1.8) * 0.12
    groupRef.current.children.forEach((child) => {
      if (child.material?.opacity !== undefined && child.userData.edge) {
        child.material.opacity = pulse
      }
    })
  })

  return (
    <group ref={groupRef}>
      {edges.map(([startIndex, endIndex]) => {
        const points = [positions[startIndex], positions[endIndex]]
        const geometry = new THREE.BufferGeometry().setFromPoints(points)
        return (
          <line key={`${startIndex}-${endIndex}`} geometry={geometry} userData={{ edge: true }}>
            <lineBasicMaterial color="#8b8db8" transparent opacity={0.52} />
          </line>
        )
      })}

      {positions.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.08, 18, 18]} />
          <meshStandardMaterial color="#f6f3ee" emissive="#e6e3ff" emissiveIntensity={0.8} />
        </mesh>
      ))}
    </group>
  )
}

function HeroScene() {
  return (
    <div className="h-[350px] w-full md:h-[430px]">
      <Canvas camera={{ position: [0, 0, 5.4], fov: 48 }} gl={{ alpha: true }} dpr={[1, 1.8]}>
        <ambientLight intensity={0.55} />
        <pointLight position={[3, 4, 4]} intensity={1.2} color="#d9dbff" />
        <pointLight position={[-4, -2, -2]} intensity={0.45} color="#f8efe4" />
        <NeuralNetwork />
      </Canvas>
    </div>
  )
}

export default HeroScene
