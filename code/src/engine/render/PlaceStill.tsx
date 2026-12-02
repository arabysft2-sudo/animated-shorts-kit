// PlaceStill — one 1080x1920 still per place kit, for the fleet place-stills run.
// Pattern: CharStill (ThreeCanvas 1080x1920, fov 38, near 0.05, far 450, shadows
// "percentage"). Two differences, both deliberate:
//   1. LIGHTS. Characters are MeshBasicMaterial (unlit), so CharStill needs no
//      lights. Places are MeshToonMaterial (lookToon), which is black without
//      lights — PlaceStill adds the fixed day rig from LOOK_LIGHT / LOOK_PREM
//      (same values as Video.tsx Lights at mood 0, no story-dependent bits:
//      no mood, no INTERIOR, no spot/pool lights). No fog, no InkPass, no
//      grade — the stills are raw kit renders, like the contact sheet.
//   2. CAMERA. One wide camera per place from ENVIRONMENTS.md (see WIDE).
//      Only the wide angle is tabled: angle 'medium' | 'close' currently
//      resolve to the wide camera (the fleet run uses wide only).
// Places only — no Character, no layer 3.
// Downtown has no useMats (Town builds its own materials); it gets its own
// scene (Town day + StreetClock 12:00). Grocery's Set takes f (required);
// the scene() factory always passes f={0}.
import {useLayoutEffect, useMemo, type ComponentType, type FC} from 'react';
import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {LOOK_LIGHT, LOOK_PREM, LOOK_BG} from '../look/look';
import {V, type V3} from '../core/clock';
import {useMats as useAirplaneMats, Airplane} from '../kits/airplane/airplane';
import {useMats as useAirportMats, Airport} from '../kits/airport/airport';
import {useMats as useAlleyMats, Alley} from '../kits/alley/alley';
import {useMats as useBankMats, Bank} from '../kits/bank/bank';
import {useMats as useBedroomMats, Bedroom} from '../kits/bedroom/bedroom';
import {useMats as useBunkerMats, Bunker} from '../kits/bunker/bunker';
import {useMats as useCampsiteMats, Campsite} from '../kits/campsite/campsite';
import {useMats as useCarMats, CarInterior} from '../kits/car/car';
import {useMats as useCastleMats, Castle} from '../kits/castle/castle';
import {useMats as useCaveMats, Cave} from '../kits/cave/cave';
import {useMats as useCemeteryMats, Cemetery} from '../kits/cemetery/cemetery';
import {useMats as useConstructionMats, Construction} from '../kits/construction/construction';
import {useMats as useCourtroomMats, Courtroom} from '../kits/courtroom/courtroom';
import {useMats as useDesertMats, Desert} from '../kits/desert/desert';
import {Town, StreetClock} from '../kits/downtown/town';
import {useMats as useElevatorMats, Elevator} from '../kits/elevator/elevator';
import {useMats as useFactoryMats, Factory} from '../kits/factory/factory';
import {useMats as useFarmMats, Farm} from '../kits/farm/farm';
import {useMats as useForestMats, Forest} from '../kits/forest/forest';
import {useMats as useGarageMats, Garage} from '../kits/garage/garage';
import {useMats as useGasStationMats, GasStation} from '../kits/gasstation/gasstation';
import {useMats as useGroceryMats, Set} from '../kits/grocery/store';
import {useMats as useGymMats, Gym} from '../kits/gym/gym';
import {useMats as useHarborMats, Harbor} from '../kits/harbor/harbor';
import {useMats as useHospitalMats, Hospital} from '../kits/hospital/ward';
import {useMats as useHotelMats, Hotel} from '../kits/hotel/hotel';
import {useMats as useIslandMats, Island} from '../kits/island/island';
import {useMats as useKitchenMats, Kitchen} from '../kits/kitchen/kitchen';
import {useMats as useLabMats, Lab} from '../kits/lab/lab';
import {useMats as useLibraryMats, Library} from '../kits/library/library';
import {useMats as useMallMats, Mall} from '../kits/mall/mall';
import {useMats as useMarketMats, Market} from '../kits/market/market';
import {useMats as useMountainMats, Mountain} from '../kits/mountain/mountain';
import {useMats as useMuseumMats, Museum} from '../kits/museum/museum';
import {useMats as useOfficeMats, Office} from '../kits/office/office';
import {useMats as usePalaceMats, Palace} from '../kits/palace/palace';
import {useMats as useParkMats, Park} from '../kits/park/park';
import {useMats as usePoliceMats, Police} from '../kits/police/police';
import {useMats as usePrisonMats, Prison} from '../kits/prison/prison';
import {useMats as useRestaurantMats, Restaurant} from '../kits/restaurant/restaurant';
import {useMats as useRooftopMats, Rooftop} from '../kits/rooftop/rooftop';
import {useMats as useSchoolMats, School} from '../kits/school/school';
import {useMats as useSeaMats, Sea} from '../kits/sea/sea';
import {useMats as useSnowMats, Snow} from '../kits/snow/snow';
import {useMats as useSpaceshipMats, Spaceship} from '../kits/spaceship/spaceship';
import {useMats as useStadiumMats, Stadium} from '../kits/stadium/stadium';
import {useMats as useStationMats, Station} from '../kits/station/station';
import {useMats as useStreetMats, ResidentialStreet} from '../kits/street/street';
import {useMats as useStudioMats, Studio} from '../kits/studio/studio';
import {useMats as useTheaterMats, Theater} from '../kits/theater/theater';

export type Angle = 'wide' | 'medium' | 'close';
type Cam = {pos: V3; tgt: V3};

// Wide cameras. Source key:
//   [E] pos + tgt fully from ENVIRONMENTS.md (14 places).
//   [D] pos from ENVIRONMENTS.md, tgt derived from the place description
//       (33 places — ENVIRONMENTS.md documents only the wide position).
//   [N] not in ENVIRONMENTS.md at all — pos + tgt derived from the kit
//       geometry (3 places: hospital, grocery, downtown).
const WIDE: Record<string, Cam> = {
  // [E]
  bank: {pos: [0, 1.7, 3.4], tgt: [0, 1.4, -4]},
  office: {pos: [0, 2.0, 3.7], tgt: [0, 1.1, -2.5]},
  bedroom: {pos: [0, 2.2, 2.6], tgt: [0, 1.0, -2.0]},
  courtroom: {pos: [0, 1.7, 4.0], tgt: [0, 1.3, -3.5]},
  police: {pos: [0, 1.7, 3.2], tgt: [0, 1.2, -3.5]},
  car: {pos: [0, 1.1, -0.95], tgt: [0, 0.7, 0.9]},
  desert: {pos: [0, 3.2, 10.5], tgt: [0, 1.2, -2]},
  mountain: {pos: [0, 2.2, 7.5], tgt: [0, 2.5, -3]},
  cave: {pos: [0, 1.5, 6.0], tgt: [-1.5, 0.6, -2.5]},
  island: {pos: [0, 2.2, 7.5], tgt: [0, 1.0, -3.0]},
  campsite: {pos: [0, 2.4, 8.5], tgt: [-1, 1.0, -2]},
  gasstation: {pos: [0, 2.6, 9.0], tgt: [0, 1.2, -3.0]},
  stadium: {pos: [0, 4.5, 13], tgt: [0, 1.5, -2]},
  construction: {pos: [0, 4.5, 12], tgt: [0, 2.5, -3]},
  // [D]
  restaurant: {pos: [0, 2.0, 3.3], tgt: [0, 1.2, -2.0]},
  street: {pos: [0, 2.2, 6.5], tgt: [0, 1.2, -3.0]},
  market: {pos: [0, 2.2, 7.5], tgt: [0, 1.0, -2]},
  station: {pos: [0, 2.2, -8], tgt: [0, 1.2, 0]},
  school: {pos: [0, 1.9, 3.2], tgt: [0, 1.2, -2]},
  park: {pos: [0, 2.4, 7.5], tgt: [0, 1.0, 0]},
  kitchen: {pos: [0, 1.9, 2.7], tgt: [0, 1.0, -2]},
  garage: {pos: [0, 1.8, 5.5], tgt: [0, 1.0, -3]},
  alley: {pos: [0, 1.8, 9.0], tgt: [0, 1.0, -3]},
  rooftop: {pos: [0, 2.2, 7.0], tgt: [0, 1.2, -2]},
  elevator: {pos: [0, 1.7, 0.9], tgt: [0, 1.0, -1]},
  palace: {pos: [0, 1.9, 4.2], tgt: [0, 1.2, -4]},
  lab: {pos: [0, 1.9, 3.2], tgt: [0, 1.0, -1]},
  theater: {pos: [0, 2.2, 5.5], tgt: [0, 1.5, -5]},
  museum: {pos: [0, 2.2, 3.8], tgt: [0, 1.2, -3]},
  factory: {pos: [0, 2.2, 4.2], tgt: [0, 1.0, -2]},
  library: {pos: [0, 1.9, 3.4], tgt: [0, 1.0, -2]},
  prison: {pos: [0, 1.9, 2.6], tgt: [0, 1.0, -2]},
  castle: {pos: [0, 1.9, 4.2], tgt: [0, 1.2, -3]},
  bunker: {pos: [2.8, 1.9, 3.0], tgt: [0, 1.0, -1]},
  studio: {pos: [0, 1.9, 4.0], tgt: [0, 1.0, -3]},
  harbor: {pos: [0, 2.2, 9.5], tgt: [0, 1.0, -4]},
  sea: {pos: [0, 2.2, 7.5], tgt: [0, 1.2, -2]},
  snow: {pos: [0, 2.2, 5.5], tgt: [0, 1.0, -2]},
  forest: {pos: [0, 2.4, 7.5], tgt: [0, 1.0, -2]},
  farm: {pos: [0, 2.2, 7.5], tgt: [0, 1.2, -3]},
  airplane: {pos: [0, 1.7, 5.2], tgt: [0, 1.0, -4]},
  airport: {pos: [0, 2.0, 4.2], tgt: [0, 1.5, -3]},
  hotel: {pos: [0, 1.9, 4.2], tgt: [0, 1.2, -3]},
  gym: {pos: [0, 2.0, 4.4], tgt: [0, 1.0, -2]},
  mall: {pos: [0, 2.2, 5.2], tgt: [0, 1.2, -3]},
  cemetery: {pos: [0, 2.2, 8.5], tgt: [0, 1.2, -3]},
  spaceship: {pos: [0, 2.2, 3.6], tgt: [0, 1.2, -2]},
  // [N] hospital ward is 12 x 6 m, entry z=+3; grocery shop is 8 x 18 m,
  // entry z=+4, counter z=1.6; downtown block runs x -42..42, facades
  // z=4.12 (near) / 22 (far), camera in the street looking down the block.
  hospital: {pos: [0, 2.0, 2.8], tgt: [0, 1.2, -2.5]},
  grocery: {pos: [0, 2.0, 3.5], tgt: [0, 1.2, -8]},
  downtown: {pos: [0, 3.2, 11.0], tgt: [28, 2.5, 14.0]},
};

// Only the wide camera is tabled; 'medium' | 'close' resolve to it for now.
// Throws on a missing entry: WIDE and SCENES must carry the same 50 ids,
// and PlaceStill already throws for unknown places before this is reached.
const camFor = (place: string, _angle: Angle): Cam => {
  const cam = WIDE[place];
  if (!cam) throw new Error(`PlaceStill: no wide camera for place "${place}"`);
  return cam;
};

/** One scene component per place: calls that place's own useMats, renders its kit at f=0. */
const scene = <M,>(useMats: () => M, Comp: ComponentType<{m: M; f: number}>) => {
  const Scene: FC = () => {
    const m = useMats();
    return <Comp m={m} f={0} />;
  };
  return Scene;
};

const DowntownScene: FC = () => (<>
  <Town tod="day" />
  <StreetClock hours={12} />
</>);

const SCENES: Record<string, FC> = {
  airplane: scene(useAirplaneMats, Airplane),
  airport: scene(useAirportMats, Airport),
  alley: scene(useAlleyMats, Alley),
  bank: scene(useBankMats, Bank),
  bedroom: scene(useBedroomMats, Bedroom),
  bunker: scene(useBunkerMats, Bunker),
  campsite: scene(useCampsiteMats, Campsite),
  car: scene(useCarMats, CarInterior),
  castle: scene(useCastleMats, Castle),
  cave: scene(useCaveMats, Cave),
  cemetery: scene(useCemeteryMats, Cemetery),
  construction: scene(useConstructionMats, Construction),
  courtroom: scene(useCourtroomMats, Courtroom),
  desert: scene(useDesertMats, Desert),
  downtown: DowntownScene,
  elevator: scene(useElevatorMats, Elevator),
  factory: scene(useFactoryMats, Factory),
  farm: scene(useFarmMats, Farm),
  forest: scene(useForestMats, Forest),
  garage: scene(useGarageMats, Garage),
  gasstation: scene(useGasStationMats, GasStation),
  grocery: scene(useGroceryMats, Set),
  gym: scene(useGymMats, Gym),
  harbor: scene(useHarborMats, Harbor),
  hospital: scene(useHospitalMats, Hospital),
  hotel: scene(useHotelMats, Hotel),
  island: scene(useIslandMats, Island),
  kitchen: scene(useKitchenMats, Kitchen),
  lab: scene(useLabMats, Lab),
  library: scene(useLibraryMats, Library),
  mall: scene(useMallMats, Mall),
  market: scene(useMarketMats, Market),
  mountain: scene(useMountainMats, Mountain),
  museum: scene(useMuseumMats, Museum),
  office: scene(useOfficeMats, Office),
  palace: scene(usePalaceMats, Palace),
  park: scene(useParkMats, Park),
  police: scene(usePoliceMats, Police),
  prison: scene(usePrisonMats, Prison),
  restaurant: scene(useRestaurantMats, Restaurant),
  rooftop: scene(useRooftopMats, Rooftop),
  school: scene(useSchoolMats, School),
  sea: scene(useSeaMats, Sea),
  snow: scene(useSnowMats, Snow),
  spaceship: scene(useSpaceshipMats, Spaceship),
  stadium: scene(useStadiumMats, Stadium),
  station: scene(useStationMats, Station),
  street: scene(useStreetMats, ResidentialStreet),
  studio: scene(useStudioMats, Studio),
  theater: scene(useTheaterMats, Theater),
};

const StillCamera = ({pos, tgt}: Cam) => {
  const camera = useThree((state) => state.camera);

  useLayoutEffect(() => {
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.lookAt(tgt[0], tgt[1], tgt[2]);
    camera.updateMatrixWorld();
  }, [camera, pos, tgt]);

  return null;
};

// Fixed day rig (Video.tsx Lights at mood 0): ambient + hemisphere + key sun
// with shadows + rim + floor bounce, all anchored to the camera target.
const PlaceLights = ({tgt}: {tgt: V3}) => {
  const L = LOOK_LIGHT.day;
  const SH = LOOK_PREM.shadow;
  const keyT = useMemo(() => new THREE.Object3D(), []);
  keyT.position.set(tgt[0], 0, tgt[2]);
  const sunDir = V(L.sunOff[0], L.sunOff[1], L.sunOff[2]).normalize();
  const sunP: V3 = SH.dist > 0
    ? [tgt[0] + sunDir.x * SH.dist, sunDir.y * SH.dist, tgt[2] + sunDir.z * SH.dist]
    : [tgt[0] + sunDir.x, sunDir.y, tgt[2] + sunDir.z];
  return (<>
    <primitive object={keyT} />
    <ambientLight intensity={L.ambI} color={L.amb} />
    <hemisphereLight args={[L.skyFill, L.groundFill, L.hemiI]} />
    <directionalLight position={sunP} target={keyT} intensity={L.sunI} color={L.sun} castShadow shadow-mapSize={[SH.mapSize, SH.mapSize]}
      shadow-camera-left={-SH.extent} shadow-camera-right={SH.extent} shadow-camera-top={SH.extent} shadow-camera-bottom={-SH.extent}
      shadow-camera-near={1} shadow-camera-far={SH.far} shadow-bias={-0.0004} shadow-normalBias={0.03} shadow-radius={L.shadowRadius} />
    <directionalLight position={[tgt[0] - 4, 4, tgt[2] - 9]} intensity={L.rimI} color={L.rim} />
    <directionalLight position={[tgt[0], -2, tgt[2] + 6]} intensity={L.bounceI} color={L.bounce} />
  </>);
};

export const PlaceStill = ({place = 'hospital', angle = 'wide'}: {place: string; angle?: Angle}) => {
  const Scene = SCENES[place];
  if (!Scene) throw new Error(`PlaceStill: unknown place "${place}" (expected one of the 50 kit ids)`);
  const cam = camFor(place, angle);
  return (
    <ThreeCanvas
      width={1080}
      height={1920}
      shadows="percentage"
      gl={{antialias: false}}
      camera={{fov: 38, near: 0.05, far: 450}}
    >
      <color attach="background" args={[LOOK_BG.day]} />
      <StillCamera pos={cam.pos} tgt={cam.tgt} />
      <PlaceLights tgt={cam.tgt} />
      <Scene />
    </ThreeCanvas>
  );
};
