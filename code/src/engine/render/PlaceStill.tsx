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
type Cam = {pos: V3; tgt: V3; fov?: number}; // fov omitted = 38 (the 16 PASS places + all exteriors + bedroom)

// Wide cameras. Run-2 critic fix (2026-12-02): run-1's far pull-backs (up to
// 56 m) made exteriors a thin middle band, and the diagonal interiors were
// still wall/floor-dominated — the binding constraint is the narrow ±11°
// horizontal FOV at fov 38 in 9:16. Round-2 re-derivation (grid/vector search
// + angular check per feature, silhouette points for exteriors):
//   - Exteriors (12): brought closer by the group rule (fit the CORE — story
//     object + sign + defining features — fill the frame, accept secondary
//     edge crops). A 16 m-wide, 3 m-tall core cannot fill a 9:16 frame while
//     its full width fits the ±11° wedge (band ~11–13% at any FOV/distance),
//     so desert/park cap at ~15% and only farm/island reach 40–60% — the best
//     the geometry allows; the fresh critic judges. fov stays 38.
//   - Interiors (21): per-place FOV widening (fov field below; omitted = 38).
//     FOV is vertical; hHalf = atan(tan(F/2)·9/16): F38→11.0°, F50→14.7°,
//     F60→18.0°, F65→19.7°, F70→21.5°. Smallest FOV fitting the required
//     features, cap 70. Opposite-wall pairs (e.g. courtroom dock/jury box,
//     castle armors L/R, gym bags/weights) cannot share one wide at FOV ≤70 —
//     they belong to medium/close angles. Front-wall signs sit behind any
//     back-looking wide camera — they need reverse angles, not a wide fix.
//   - Elevator: NO wide exists (grid search: min FOV 112.1 for all four
//     features). Its entry is a doors + "3" indicator framing (FOV 50), NOT
//     a wide — do not present it as one.
//   - Round-3 fix (2026-12-02): run-3 critic said NO (43/50). 3 camera
//     regressions from round 2 — each put a blocking object on the view axis
//     (car: driver headrest; hospital: privacy screen; palace: near-left
//     column). NEW RULE: before finalising ANY camera, check what sits within
//     ~1 m of the view axis. 3 thin-strip exteriors (desert/park/rooftop) —
//     crop the width, fit the CORE, accept secondary edge crops (band cap
//     ~32–33% by camera alone; no exterior reaches 40–60%). Theater —
//     centered, lower, FOV 70; curtain share 34%→~28%; curtain NOT opened
//     (content change, needs owner approval). Hospital screen rebuilt as a
//     framed fabric divider (ward.tsx + drawScreenFabric) — the old left
//     screen was rolled PI/6, which made the floating-diamond read.
//   - The 43 PASS places (run 3) keep their cameras EXACTLY as they were —
//     no fov field change, byte-identical. (Run 1 PASS: grocery, alley,
//     museum, airplane, stadium, cemetery; run 2 added campsite,
//     construction, downtown, garage, kitchen, library, office, restaurant,
//     sea, station.)
const WIDE: Record<string, Cam> = {
  bank: {pos: [-3.75, 2, 1], tgt: [2.25, 1.3, -3.25], fov: 70},
  office: {pos: [-5.3, 2.2, 3.4], tgt: [3.0, 1.0, -1.5]},
  bedroom: {pos: [4.25, 2, -0.25], tgt: [-4.75, 1.2, -2.25]},
  courtroom: {pos: [5.25, 2.1, 4.25], tgt: [-2.25, 1.3, -4.25], fov: 60},
  police: {pos: [-0.85, 2, 3.15], tgt: [1.4, 1, -2.47], fov: 55},
  car: {pos: [0.25, 1.3, -0.8], tgt: [-0.19, 0.84, 0.85], fov: 70}, // R3: moved 1.0 m right — axis threads the 0.6 m gap between the front seats (was behind the driver headrest)
  desert: {pos: [14.28, 1.6, 9.63], tgt: [1.5, 1.4, 0.0], fov: 70}, // R3: south-east, low, 16 m — crop the width, fit the CORE (camel + tent + sign + oasis + campfire)
  mountain: {pos: [8, 3, 22], tgt: [2, 2.6, 0.5]},
  cave: {pos: [-5.75, 2, 3.25], tgt: [-0.25, 1.3, -1], fov: 70},
  island: {pos: [-14.34, 5, 22.29], tgt: [-2.28, 0.6, 1.35]},
  campsite: {pos: [0.0, 3.2, 17.0], tgt: [-1.0, 1.0, -2.0]},
  gasstation: {pos: [-29.04, 2.25, 16.01], tgt: [-3.1, 0.6, -0.99]},
  stadium: {pos: [0, 4.5, 13], tgt: [0, 1.5, -2]}, // PASS (run 1) — unchanged
  construction: {pos: [0.0, 5.0, 21.0], tgt: [-2.5, 2.5, -3.5]},
  restaurant: {pos: [-4.2, 2.1, 2.9], tgt: [-0.5, 1.4, -1.0]},
  street: {pos: [26.35, 5, 16.05], tgt: [-1.5, 3.4, -3.95]},
  market: {pos: [-26.08, 5, 21.32], tgt: [0, 3.4, -1.32]},
  station: {pos: [-16.0, 3.0, -12.0], tgt: [-1.0, 1.5, 0.0]},
  school: {pos: [-4.65, 1.8, 3.15], tgt: [0.21, 1, -3.32], fov: 60},
  park: {pos: [0, 1.6, 13.5], tgt: [0, 1.4, -0.5], fov: 70}, // R3: dead south, low, 14 m down the central axis — crop the width, fit the CORE (sign + fountain + benches + trees)
  kitchen: {pos: [2.8, 1.6, 2.5], tgt: [-1.0, 0.8, -2.5]},
  garage: {pos: [9.3, 2.0, 5.4], tgt: [-8.0, 1.2, -3.5]},
  alley: {pos: [0, 1.8, 9.0], tgt: [0, 1.0, -3]}, // PASS (run 1) — unchanged
  rooftop: {pos: [-2.93, 3.0, 11.79], tgt: [-0.5, 1.5, -2.0], fov: 70}, // R3: closer (14 m) + lower (y 3.0) — skyline reads larger; ROOFTOP sign stays fully in frame
  elevator: {pos: [-0.65, 1.5, -0.65], tgt: [-0.25, 1.6, 0.48], fov: 50},
  palace: {pos: [-5.2, 2.2, 4.65], tgt: [-0.87, 1, -4.77], fov: 70}, // R3: shifted 1.45 m right — the near-left marble column (was 0.12 m from the axis) is now 1.05 m clear of it
  lab: {pos: [-4.65, 2.2, 3.15], tgt: [0.61, 1.03, -3.44], fov: 65},
  theater: {pos: [0, 1.6, 5.65], tgt: [0, 1.2, -3.0], fov: 70}, // R3: centered, lower, FOV 70 — curtain share 34%→~28%, seats read from a level angle; curtain NOT opened
  museum: {pos: [0, 2.2, 3.8], tgt: [0, 1.2, -3]}, // PASS (run 1) — unchanged
  factory: {pos: [7.75, 2.1, 4.25], tgt: [3.5, 1.3, -0.75], fov: 70},
  library: {pos: [5.3, 2.2, 3.4], tgt: [-4.0, 1.2, -1.5]},
  prison: {pos: [4.65, 2.1, 2.65], tgt: [-1.9, 1.3, -2.01], fov: 55},
  castle: {pos: [6.25, 2.1, 1.25], tgt: [-1.25, 1.3, -4.25], fov: 70},
  bunker: {pos: [3.75, 2, 3.25], tgt: [-1.25, 1.2, -2.75], fov: 50},
  studio: {pos: [-5.65, 2.8, 4.15], tgt: [-0.73, 1, -3.96], fov: 60},
  harbor: {pos: [27.62, 5, 32.61], tgt: [2.55, 0.6, -2.62]},
  sea: {pos: [0.0, 3.0, 23.0], tgt: [0.0, 2.5, 0.0]},
  snow: {pos: [27.31, 5, 14.08], tgt: [3.1, 0.6, 0.08]},
  forest: {pos: [27.61, 5, 22.46], tgt: [0.03, 0.6, -2.68]},
  farm: {pos: [10.87, 5, 17.36], tgt: [0.44, 0.6, 1.48]},
  airplane: {pos: [0, 1.7, 5.2], tgt: [0, 1.0, -4]}, // PASS (run 1) — unchanged
  airport: {pos: [-7.75, 2, 3.35], tgt: [-1.25, 1.3, -2.75], fov: 60},
  hotel: {pos: [-6.65, 1.9, 4.65], tgt: [-1.63, 1.3, -4.09], fov: 70},
  gym: {pos: [-6.75, 1.7, 4.75], tgt: [2.25, 1.3, 0], fov: 70},
  mall: {pos: [0, 2, 5.65], tgt: [0, 1.3, -4], fov: 70},
  cemetery: {pos: [0, 2.2, 8.5], tgt: [0, 1.2, -3]}, // PASS (run 1) — unchanged
  spaceship: {pos: [-5.65, 1.9, 3.65], tgt: [-0.85, 1, -3.41], fov: 70},
  hospital: {pos: [5.75, 1.8, -2.75], tgt: [-5.5, 1.2, -1.0], fov: 70}, // R3: same position, target swung left — the left screen is 1.34 m off-axis now (was 0.35 m dead-centre); screen rebuilt as a framed fabric divider (see ward.tsx)
  grocery: {pos: [0, 2.0, 3.5], tgt: [0, 1.2, -8]}, // PASS (run 1) — unchanged
  downtown: {pos: [-48.0, 3.5, 13.0], tgt: [30.0, 2.0, 13.0]},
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

const StillCamera = ({pos, tgt, fov}: Cam) => {
  const camera = useThree((state) => state.camera);

  useLayoutEffect(() => {
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.lookAt(tgt[0], tgt[1], tgt[2]);
    // Per-place FOV (round 2): fov omitted = 38. Must set fov + update the
    // projection matrix here — ThreeCanvas only sets the initial fov (38).
    // Cast: useThree's camera is typed as base Camera (no fov); the
    // ThreeCanvas camera is a PerspectiveCamera, which carries fov.
    (camera as THREE.PerspectiveCamera).fov = fov ?? 38;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }, [camera, pos, tgt, fov]);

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
      <StillCamera pos={cam.pos} tgt={cam.tgt} fov={cam.fov} />
      <PlaceLights tgt={cam.tgt} />
      <Scene />
    </ThreeCanvas>
  );
};
