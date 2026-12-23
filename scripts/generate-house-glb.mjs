import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outPath = path.join(rootDir, 'public', 'models', 'house.glb');

fs.mkdirSync(path.dirname(outPath), { recursive: true });

function buildBoxGeometry(w, h, d) {
  const hw = w / 2;
  const hh = h / 2;
  const hd = d / 2;

  const positions = [
    hw, -hh,  hd,   hw, -hh, -hd,   hw,  hh, -hd,   hw,  hh,  hd,
   -hw, -hh, -hd,  -hw, -hh,  hd,  -hw,  hh,  hd,  -hw,  hh, -hd,
   -hw,  hh,  hd,   hw,  hh,  hd,   hw,  hh, -hd,  -hw,  hh, -hd,
   -hw, -hh, -hd,   hw, -hh, -hd,   hw, -hh,  hd,  -hw, -hh,  hd,
   -hw, -hh,  hd,   hw, -hh,  hd,   hw,  hh,  hd,  -hw,  hh,  hd,
    hw, -hh, -hd,  -hw, -hh, -hd,  -hw,  hh, -hd,   hw,  hh, -hd,
  ];

  const normals = [
     1,  0,  0,   1,  0,  0,   1,  0,  0,   1,  0,  0,
    -1,  0,  0,  -1,  0,  0,  -1,  0,  0,  -1,  0,  0,
     0,  1,  0,   0,  1,  0,   0,  1,  0,   0,  1,  0,
     0, -1,  0,   0, -1,  0,   0, -1,  0,   0, -1,  0,
     0,  0,  1,   0,  0,  1,   0,  0,  1,   0,  0,  1,
     0,  0, -1,   0,  0, -1,   0,  0, -1,   0,  0, -1,
  ];

  const uvs = [
    0, 0,  1, 0,  1, 1,  0, 1,
    0, 0,  1, 0,  1, 1,  0, 1,
    0, 0,  1, 0,  1, 1,  0, 1,
    0, 0,  1, 0,  1, 1,  0, 1,
    0, 0,  1, 0,  1, 1,  0, 1,
    0, 0,  1, 0,  1, 1,  0, 1,
  ];

  const indices = [];
  for (let f = 0; f < 6; f++) {
    const o = f * 4;
    indices.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
    min: [-hw, -hh, -hd],
    max: [hw, hh, hd],
  };
}

function hexToRgba(hex, alpha = 1) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return [toLinear(r), toLinear(g), toLinear(b), alpha];
}

function createHouseGlb(parts, pivotGroups) {
  const buffers = [];
  let byteOffset = 0;
  const bufferViews = [];
  const accessors = [];
  const materials = [];
  const meshes = [];
  const nodes = [];
  const rootNodeIndices = [];
  const materialMap = new Map();

  function addPartNode(part) {
    const matKey = `${part.color}|${part.roughness ?? 0.85}|${part.metalness ?? 0.04}|${part.alpha ?? 1}|${part.emissive ?? ''}`;
    let matIndex = materialMap.get(matKey);
    if (matIndex === undefined) {
      matIndex = materials.length;
      materialMap.set(matKey, matIndex);
      const mat = {
        pbrMetallicRoughness: {
          baseColorFactor: hexToRgba(part.color, part.alpha ?? 1),
          metallicFactor: part.metalness ?? 0.04,
          roughnessFactor: part.roughness ?? 0.85,
        },
      };
      if ((part.alpha ?? 1) < 1) mat.alphaMode = 'BLEND';
      if (part.emissive) {
        const em = hexToRgba(part.emissive, 1);
        mat.emissiveFactor = [em[0], em[1], em[2]];
      }
      materials.push(mat);
    }

    const geom = buildBoxGeometry(part.size[0], part.size[1], part.size[2]);
    const posBytes = Buffer.from(geom.positions.buffer);
    const normBytes = Buffer.from(geom.normals.buffer);
    const uvBytes = Buffer.from(geom.uvs.buffer);
    const idxBytes = Buffer.from(geom.indices.buffer);
    const align4 = (n) => (n + 3) & ~3;

    const posOffset = byteOffset;
    buffers.push(posBytes);
    byteOffset += posBytes.length;
    const posBv = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset: posOffset, byteLength: posBytes.length, target: 34962 });
    const posAcc = accessors.length;
    accessors.push({ bufferView: posBv, componentType: 5126, count: 24, type: 'VEC3', min: geom.min, max: geom.max });

    const normOffset = byteOffset;
    buffers.push(normBytes);
    byteOffset += normBytes.length;
    const normBv = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset: normOffset, byteLength: normBytes.length, target: 34962 });
    const normAcc = accessors.length;
    accessors.push({ bufferView: normBv, componentType: 5126, count: 24, type: 'VEC3' });

    const uvOffset = byteOffset;
    buffers.push(uvBytes);
    byteOffset += uvBytes.length;
    const uvBv = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset: uvOffset, byteLength: uvBytes.length, target: 34962 });
    const uvAcc = accessors.length;
    accessors.push({ bufferView: uvBv, componentType: 5126, count: 24, type: 'VEC2' });

    const idxOffset = byteOffset;
    buffers.push(idxBytes);
    const idxPad = align4(idxBytes.length) - idxBytes.length;
    if (idxPad > 0) buffers.push(Buffer.alloc(idxPad));
    byteOffset += idxBytes.length + idxPad;
    const idxBv = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset: idxOffset, byteLength: idxBytes.length, target: 34963 });
    const idxAcc = accessors.length;
    accessors.push({ bufferView: idxBv, componentType: 5123, count: 36, type: 'SCALAR' });

    const meshIndex = meshes.length;
    meshes.push({
      name: part.name,
      primitives: [{ attributes: { POSITION: posAcc, NORMAL: normAcc, TEXCOORD_0: uvAcc }, indices: idxAcc, material: matIndex }],
    });

    const node = { name: part.name, mesh: meshIndex, translation: part.pos };
    if (part.rotY) {
      const half = part.rotY / 2;
      node.rotation = [0, Math.sin(half), 0, Math.cos(half)];
    }

    const nodeIndex = nodes.length;
    nodes.push(node);
    return nodeIndex;
  }

  for (const part of parts) rootNodeIndices.push(addPartNode(part));

  for (const group of pivotGroups) {
    const childIndices = group.children.map((c) => addPartNode(c));
    const groupIdx = nodes.length;
    nodes.push({ name: group.name, translation: group.pos, children: childIndices });
    rootNodeIndices.push(groupIdx);
  }

  const gltf = {
    asset: { version: '2.0', generator: 'HusStudio Villa Architecture Shell' },
    scene: 0,
    scenes: [{ nodes: rootNodeIndices }],
    nodes,
    meshes,
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: byteOffset }],
  };

  const jsonBuf = Buffer.from(JSON.stringify(gltf), 'utf8');
  const jsonPad = (4 - (jsonBuf.length % 4)) % 4;
  const jsonChunk = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);
  const binBuf = Buffer.concat(buffers);
  const binPad = (4 - (binBuf.length % 4)) % 4;
  const binChunk = Buffer.concat([binBuf, Buffer.alloc(binPad, 0x00)]);

  const totalLength = 12 + 8 + jsonChunk.length + 8 + binChunk.length;
  const header = Buffer.alloc(12);
  header.write('glTF', 0, 4, 'ascii');
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLength, 8);

  const jsonHeader = Buffer.alloc(8);
  jsonHeader.writeUInt32LE(jsonChunk.length, 0);
  jsonHeader.write('JSON', 4, 4, 'ascii');

  const binHeader = Buffer.alloc(8);
  binHeader.writeUInt32LE(binChunk.length, 0);
  binHeader.write('BIN\0', 4, 4, 'ascii');

  return Buffer.concat([header, jsonHeader, jsonChunk, binHeader, binChunk]);
}

// Keep aligned with src/theme/exteriorPalette.ts
const C = {
  plaster: '#F0EAE0',
  plasterWarm: '#E4DACB',
  walnut: '#664833',
  graphite: '#2A2927',
  roofDark: '#3A3734',
  stonePath: '#DDD4C5',
  stoneStep: '#E3DBCE',
  lawn: '#748263',
  soil: '#4B3E33',
  foliage1: '#637656',
  foliage2: '#7B8D6B',
  trunk: '#5D4B3B',
  marble: '#EDE9E1',
  clay: '#9E684E',
  brass: '#C9A462',
  lampWarm: '#FFF2DC',
};

const parts = [
  // Grounds, Stone Paved Path & Entry Steps
  { name: 'Ground_Lawn', size: [72, 0.2, 82], pos: [0, -0.1, -2], color: C.lawn, roughness: 0.96 },
  { name: 'Forecourt_Stone_Paving', size: [26, 0.06, 18], pos: [0, 0.02, 13.5], color: C.stonePath, roughness: 0.84 },
  { name: 'Stone_Walkway_Path', size: [5.4, 0.07, 13], pos: [0, 0.035, 16.0], color: C.stoneStep, roughness: 0.82 },
  { name: 'Stone_Step_1', size: [4.8, 0.16, 0.7], pos: [0, 0.08, 9.0], color: C.stoneStep, roughness: 0.82 },
  { name: 'Stone_Step_2', size: [4.8, 0.32, 0.7], pos: [0, 0.16, 8.3], color: C.stoneStep, roughness: 0.82 },
  { name: 'Stone_Step_3', size: [4.8, 0.48, 0.7], pos: [0, 0.24, 7.6], color: C.stoneStep, roughness: 0.82 },
  { name: 'Stone_Step_4', size: [4.8, 0.64, 0.7], pos: [0, 0.32, 6.9], color: C.stoneStep, roughness: 0.82 },

  // Planter Boxes & Soft Green Foliage
  { name: 'Planter_L', size: [3.2, 0.68, 2.2], pos: [-4.2, 0.34, 7.6], color: C.plaster, roughness: 0.9 },
  { name: 'Planter_Soil_L', size: [2.8, 0.08, 1.8], pos: [-4.2, 0.65, 7.6], color: C.soil, roughness: 0.96 },
  { name: 'Plant_Foliage_L1', size: [0.85, 0.9, 0.85], pos: [-4.2, 1.1, 7.6], color: C.foliage1, roughness: 0.9, rotY: 0.4 },
  { name: 'Plant_Foliage_L2', size: [0.55, 0.62, 0.55], pos: [-3.4, 0.94, 7.2], color: C.foliage2, roughness: 0.9, rotY: 0.9 },

  { name: 'Planter_R', size: [3.2, 0.68, 2.2], pos: [4.2, 0.34, 7.6], color: C.plaster, roughness: 0.9 },
  { name: 'Planter_Soil_R', size: [2.8, 0.08, 1.8], pos: [4.2, 0.65, 7.6], color: C.soil, roughness: 0.96 },
  { name: 'Plant_Foliage_R1', size: [0.85, 0.9, 0.85], pos: [4.2, 1.1, 7.6], color: C.foliage1, roughness: 0.9, rotY: -0.4 },
  { name: 'Plant_Foliage_R2', size: [0.55, 0.62, 0.55], pos: [3.4, 0.94, 7.2], color: C.foliage2, roughness: 0.9, rotY: -0.9 },

  // Flanking Exterior Architectural Olive/Cypress Trees
  { name: 'Tree_Trunk_L', size: [0.22, 2.6, 0.22], pos: [-9.2, 1.3, 6.2], color: C.trunk, roughness: 0.92 },
  { name: 'Tree_Canopy_L1', size: [2.1, 2.1, 2.1], pos: [-9.2, 3.2, 6.2], color: C.foliage1, roughness: 0.92, rotY: 0.5 },
  { name: 'Tree_Canopy_L2', size: [1.5, 1.5, 1.5], pos: [-8.4, 2.6, 5.6], color: C.foliage2, roughness: 0.92, rotY: 0.2 },

  { name: 'Tree_Trunk_R', size: [0.24, 2.9, 0.24], pos: [9.6, 1.45, 5.6], color: C.trunk, roughness: 0.92 },
  { name: 'Tree_Canopy_R1', size: [2.3, 2.4, 2.3], pos: [9.6, 3.5, 5.6], color: C.foliage1, roughness: 0.92, rotY: -0.4 },
  { name: 'Tree_Canopy_R2', size: [1.6, 1.6, 1.6], pos: [8.8, 2.8, 6.2], color: C.foliage2, roughness: 0.92, rotY: 0.3 },

  // Elevated Terrace & Interior Slab
  { name: 'Floor_Terrace_Front', size: [17.5, 0.64, 4.4], pos: [0, 0.32, 4.5], color: C.stonePath, roughness: 0.84 },
  { name: 'Floor_Interior_Main', size: [12.4, 0.64, 24.0], pos: [0, 0.32, -8.5], color: C.marble, roughness: 0.78 },
  { name: 'Ceiling_Main', size: [12.8, 0.24, 24.4], pos: [0, 3.55, -8.5], color: C.plaster, roughness: 0.92 },

  // Outer Perimeter Structural Plaster Walls
  { name: 'Wall_Exterior_Left', size: [0.28, 2.9, 23.8], pos: [-6.1, 2.1, -8.8], color: C.plasterWarm, roughness: 0.92 },
  { name: 'Wall_Exterior_Right', size: [0.28, 2.9, 23.8], pos: [6.1, 2.1, -8.8], color: C.plasterWarm, roughness: 0.92 },

  // Front Facade with Graphite Window Frames, Walnut Entry Accent & Warm Glass Bays
  { name: 'Wall_Facade_L_Pier', size: [1.1, 2.9, 0.3], pos: [-5.65, 2.1, 2.8], color: C.plaster, roughness: 0.9 },
  { name: 'Wall_Facade_R_Pier', size: [1.1, 2.9, 0.3], pos: [5.65, 2.1, 2.8], color: C.plaster, roughness: 0.9 },
  { name: 'Wall_Facade_Door_Lintel', size: [2.5, 0.45, 0.32], pos: [0, 3.25, 2.8], color: C.plaster, roughness: 0.9 },
  { name: 'Wood_Facade_Entry_Surround', size: [0.34, 2.7, 0.38], pos: [-1.32, 2.0, 2.84], color: C.walnut, roughness: 0.76 },
  { name: 'Wood_Facade_Entry_Surround_R', size: [0.34, 2.7, 0.38], pos: [1.32, 2.0, 2.84], color: C.walnut, roughness: 0.76 },
  { name: 'Graphite_Door_Frame_L', size: [0.1, 2.45, 0.36], pos: [-1.1, 1.88, 2.8], color: C.graphite, roughness: 0.48 },
  { name: 'Graphite_Door_Frame_R', size: [0.1, 2.45, 0.36], pos: [1.1, 1.88, 2.8], color: C.graphite, roughness: 0.48 },

  // Door Sconce Light beside Front Door
  { name: 'Graphite_Door_Sconce', size: [0.12, 0.28, 0.1], pos: [1.46, 2.18, 3.06], color: C.graphite, roughness: 0.45 },
  { name: 'Door_Sconce_Glow', size: [0.09, 0.22, 0.04], pos: [1.46, 2.18, 3.11], color: C.lampWarm, emissive: '#FFC87A' },

  // Graphite Window Frames & Mullions on Lower Glass Bays
  { name: 'Graphite_Frame_Top_L', size: [3.85, 0.08, 0.14], pos: [-3.35, 3.3, 2.8], color: C.graphite, roughness: 0.48 },
  { name: 'Graphite_Frame_Bot_L', size: [3.85, 0.08, 0.14], pos: [-3.35, 0.69, 2.8], color: C.graphite, roughness: 0.48 },
  { name: 'Graphite_Mullion_L1', size: [0.06, 2.65, 0.12], pos: [-3.35, 2.0, 2.8], color: C.graphite, roughness: 0.48 },
  { name: 'Graphite_Frame_Top_R', size: [3.85, 0.08, 0.14], pos: [3.35, 3.3, 2.8], color: C.graphite, roughness: 0.48 },
  { name: 'Graphite_Frame_Bot_R', size: [3.85, 0.08, 0.14], pos: [3.35, 0.69, 2.8], color: C.graphite, roughness: 0.48 },
  { name: 'Graphite_Mullion_R1', size: [0.06, 2.65, 0.12], pos: [3.35, 2.0, 2.8], color: C.graphite, roughness: 0.48 },
  { name: 'Glass_Facade_L', size: [3.75, 2.55, 0.04], pos: [-3.35, 2.0, 2.8], color: '#FFF4DE', roughness: 0.08, metalness: 0.18, alpha: 0.28 },
  { name: 'Glass_Facade_R', size: [3.75, 2.55, 0.04], pos: [3.35, 2.0, 2.8], color: '#FFF4DE', roughness: 0.08, metalness: 0.18, alpha: 0.28 },

  // Cantilevered Canopy, Walnut Soffit & Graphite Trim
  { name: 'Cantilever_Canopy', size: [16.8, 0.42, 7.6], pos: [0, 3.72, 2.2], color: C.plaster, roughness: 0.9 },
  { name: 'Graphite_Canopy_Fascia', size: [16.84, 0.08, 7.64], pos: [0, 3.92, 2.2], color: C.roofDark, roughness: 0.65 },
  { name: 'Wood_Canopy_Soffit', size: [15.8, 0.04, 4.2], pos: [0, 3.49, 4.1], color: C.walnut, roughness: 0.78 },
  { name: 'Canopy_Column_L', size: [0.52, 2.9, 0.52], pos: [-7.4, 2.1, 5.2], color: C.plaster, roughness: 0.9 },
  { name: 'Canopy_Column_R', size: [0.52, 2.9, 0.52], pos: [7.4, 2.1, 5.2], color: C.plaster, roughness: 0.9 },
  { name: 'Canopy_Strip_Light_L', size: [0.08, 0.02, 3.6], pos: [-4.5, 3.47, 4.0], color: C.lampWarm, emissive: '#FFCE85' },
  { name: 'Canopy_Strip_Light_R', size: [0.08, 0.02, 3.6], pos: [4.5, 3.47, 4.0], color: C.lampWarm, emissive: '#FFCE85' },

  // Upper Story Massing, Walnut Cladding Accents, Darker Roof & Glowing Windows
  { name: 'Upper_Glass_Balustrade', size: [15.8, 0.95, 0.06], pos: [0, 4.4, 5.8], color: '#DCE4EC', roughness: 0.08, metalness: 0.15, alpha: 0.34 },
  { name: 'Upper_Left_Volume', size: [7.6, 2.75, 5.4], pos: [-2.8, 5.3, 0.8], color: C.plaster, roughness: 0.9 },
  { name: 'Upper_Right_Volume', size: [5.8, 3.3, 6.2], pos: [3.6, 5.55, 0.2], color: C.plasterWarm, roughness: 0.9 },
  { name: 'Wood_Upper_Cladding_L', size: [1.65, 2.75, 0.14], pos: [-6.05, 5.3, 3.48], color: C.walnut, roughness: 0.78 },
  { name: 'Wood_Upper_Cladding_R', size: [1.5, 3.3, 0.14], pos: [5.75, 5.55, 3.28], color: C.walnut, roughness: 0.78 },
  { name: 'Upper_Left_Overhang', size: [7.8, 0.42, 3.2], pos: [-2.6, 6.5, 2.8], color: C.plaster, roughness: 0.9 },
  { name: 'Roof_Dark_Cap_L', size: [7.9, 0.22, 5.6], pos: [-2.6, 6.82, 1.65], color: C.roofDark, roughness: 0.72 },
  { name: 'Roof_Dark_Cap_R', size: [5.95, 0.24, 6.35], pos: [3.6, 7.3, 0.2], color: C.roofDark, roughness: 0.72 },

  // Upper Windows with Graphite Frames and Warm Interior Glow
  { name: 'Graphite_Upper_Frame_L', size: [5.55, 1.9, 0.12], pos: [-2.6, 5.05, 3.53], color: C.graphite, roughness: 0.48 },
  { name: 'Glass_Upper_Window_L', size: [5.35, 1.72, 0.06], pos: [-2.6, 5.05, 3.58], color: '#FFE5B4', roughness: 0.1, alpha: 0.72, emissive: '#D4984A' },
  { name: 'Graphite_Upper_Mullion_L', size: [0.06, 1.76, 0.14], pos: [-2.6, 5.05, 3.58], color: C.graphite, roughness: 0.48 },
  { name: 'Graphite_Upper_Frame_R', size: [3.75, 1.98, 0.12], pos: [3.6, 5.2, 3.33], color: C.graphite, roughness: 0.48 },
  { name: 'Glass_Upper_Window_R', size: [3.55, 1.82, 0.06], pos: [3.6, 5.2, 3.38], color: '#FFDCA6', roughness: 0.12, alpha: 0.65, emissive: '#A87436' },

  // Rear Courtyard Contact Space
  { name: 'Floor_Courtyard_Rear', size: [14.0, 0.64, 9.0], pos: [0, 0.32, -24.5], color: C.stonePath, roughness: 0.85 },
  { name: 'Wall_Rear_Threshold_L', size: [4.2, 2.8, 0.26], pos: [-4.0, 2.05, -20.5], color: C.plaster, roughness: 0.92 },
  { name: 'Wall_Rear_Threshold_R', size: [4.2, 2.8, 0.26], pos: [4.0, 2.05, -20.5], color: C.plaster, roughness: 0.92 },
  { name: 'Glass_Rear_Slider_L', size: [1.4, 2.6, 0.05], pos: [-2.6, 1.95, -20.5], color: '#FFFDF8', alpha: 0.2, roughness: 0.1 },
  { name: 'Glass_Rear_Slider_R', size: [1.4, 2.6, 0.05], pos: [2.6, 1.95, -20.5], color: '#FFFDF8', alpha: 0.2, roughness: 0.1 },
  { name: 'Courtyard_Table', size: [1.6, 0.72, 0.95], pos: [0.2, 1.01, -24.2], color: C.walnut, roughness: 0.78 },
  { name: 'Courtyard_Plant_Pot', size: [0.5, 0.45, 0.5], pos: [-2.4, 0.87, -25.2], color: C.clay, roughness: 0.88 },
  { name: 'Courtyard_Plant_Canopy', size: [0.95, 1.45, 0.95], pos: [-2.4, 1.85, -25.2], color: C.foliage1, roughness: 0.92 },
  { name: 'Courtyard_Planter_Wall', size: [12.0, 0.75, 0.6], pos: [0, 1.0, -28.2], color: C.plasterWarm, roughness: 0.92 },
];

const pivotGroups = [
  {
    name: 'Door_Pivot',
    pos: [-1.05, 0.65, 2.8],
    children: [
      { name: 'Door_Leaf', size: [2.1, 2.42, 0.1], pos: [1.05, 1.21, 0], color: C.walnut, roughness: 0.72 },
      { name: 'Door_Handle', size: [0.06, 0.56, 0.16], pos: [1.9, 1.15, 0.04], color: C.brass, roughness: 0.32, metalness: 0.82 },
    ],
  },
];

const glb = createHouseGlb(parts, pivotGroups);
fs.writeFileSync(outPath, glb);
console.log(`Generated exterior+shell ${path.relative(rootDir, outPath)} (${(glb.length / 1024).toFixed(1)} KB)`);
