import {useLayoutEffect} from 'react';
import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import {Vector3} from 'three';
import type {Who} from '../chars/charparts';
import {Character} from '../chars/rig';

const cam = new Vector3(0, 1.0, 4.6);

const StillCamera = () => {
  const camera = useThree((state) => state.camera);

  useLayoutEffect(() => {
    camera.layers.enable(3); // NOINK character parts (rig.tsx); matches ink.ts:226.
    camera.position.copy(cam);
    camera.lookAt(0, 0.9, 0);
    camera.updateMatrixWorld();
  }, [camera]);

  return null;
};

export const CharStill = ({who = 'goldman'}: {who: Who}) => (
  <ThreeCanvas
    width={1080}
    height={1920}
    shadows="percentage"
    gl={{antialias: false}}
    camera={{fov: 38, near: 0.05, far: 450}}
  >
    <color attach="background" args={['#2a2a33']} />
    <StillCamera />
    <Character
      c={{who, p: [0, 0, 0], act: 'idle', expr: 'neutral', view: 'front', gaze: 'cam'}}
      f={30}
      cam={cam}
      vel={null}
    />
  </ThreeCanvas>
);
