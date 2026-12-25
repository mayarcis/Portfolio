
import { useRef, Suspense } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

function Mascot() {
    const model = useLoader(GLTFLoader, "/models/mascot.glb");
    const modelRef = useRef(null);

    useFrame((state, delta) => {
        if (modelRef.current) {
            modelRef.current.rotation.y += delta * 0.7;
        }
    });

    return (
        <primitive
            ref={modelRef}
            object={model.scene}
            scale={1.1}
            position={[0, -1, 0]}
        />
    );
}

export default function RotatingMascot() {
    return (
        <Canvas
            camera={{ position: [0, 0, 4], fov: 40 }}
            gl={{ alpha: true, antialias: true }}
            style={{ width: "100%", height: "100%" }}
        >
            <ambientLight intensity={1.5} />
            <directionalLight position={[3, 4, 5]} intensity={2} />

            <Suspense fallback={null}>
                <Mascot />
            </Suspense>
        </Canvas>
    );
}
