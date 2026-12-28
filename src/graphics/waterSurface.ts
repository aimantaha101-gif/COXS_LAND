import * as THREE from 'three';

export interface AnimatedWaterSurface {
  material: THREE.MeshStandardMaterial;
  update(timeSeconds: number): void;
}

type SeaShader = {
  uniforms: {
    uSeaTime: { value: number };
  };
};

/**
 * Layered coastal ocean shading and GPU wave displacement.
 * Shore depth is approximated from the current main-island and offshore-islet
 * coastline layout. A future signed-distance shoreline texture can replace it.
 */
export function createCoastalWaterMaterial(): AnimatedWaterSurface {
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.2,
    metalness: 0,
    envMapIntensity: 1.25,
  });

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uSeaTime = { value: 0 };

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
uniform float uSeaTime;
varying vec3 vCoastWorldPosition;
varying float vCoastWaveHeight;`,
    );
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
float coastX = position.x;
float coastZ = position.y;
float swellA = sin(coastX * 0.026 + coastZ * 0.019 + uSeaTime * 0.42);
float swellB = sin(coastX * 0.043 - coastZ * 0.031 - uSeaTime * 0.31);
float rolling = sin(coastX * 0.092 + coastZ * 0.061 + uSeaTime * 0.76);
float windRipples = sin(coastX * 0.29 - coastZ * 0.23 + uSeaTime * 1.55);
float waveHeight = swellA * 0.34 + swellB * 0.22 + rolling * 0.085 + windRipples * 0.018;
transformed.z += waveHeight;
vCoastWaveHeight = waveHeight;`,
    );
    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      `#include <worldpos_vertex>
vCoastWorldPosition = worldPosition.xyz;`,
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>
uniform float uSeaTime;
varying vec3 vCoastWorldPosition;
varying float vCoastWaveHeight;`,
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
vec2 coastXZ = vCoastWorldPosition.xz;
float mainShoreDistance = abs(length(coastXZ) - 51.0);
float isletShoreDistance = abs(length(coastXZ - vec2(72.0, 9.0)) - 11.5);
float shoreDistance = min(mainShoreDistance, isletShoreDistance);
float depth = smoothstep(3.0, 52.0, shoreDistance);

vec3 shallowSea = vec3(0.055, 0.39, 0.43);
vec3 turquoiseSea = vec3(0.018, 0.25, 0.39);
vec3 deepSea = vec3(0.012, 0.095, 0.23);
vec3 seaColour = mix(shallowSea, turquoiseSea, smoothstep(0.0, 0.48, depth));
seaColour = mix(seaColour, deepSea, smoothstep(0.42, 1.0, depth));

vec3 viewDirection = normalize(vViewPosition);
float fresnel = pow(1.0 - max(dot(normalize(normal), viewDirection), 0.0), 3.0);
float broadReflection = 0.5 + 0.5 * sin(coastXZ.x * 0.018 + coastXZ.y * 0.014 + uSeaTime * 0.28);
float glintWave = sin(coastXZ.x * 0.18 + coastXZ.y * 0.13 + uSeaTime * 1.7)
                * sin(coastXZ.y * 0.21 - coastXZ.x * 0.08 - uSeaTime * 1.2);
float glints = pow(max(glintWave, 0.0), 8.0);
float crestFoam = smoothstep(0.28, 0.39, vCoastWaveHeight)
                * (1.0 - smoothstep(0.40, 0.52, vCoastWaveHeight));
float shorelinePulse = sin(coastXZ.x * 0.075 + coastXZ.y * 0.052 + uSeaTime * 0.76);
float shorelineFoam = 1.0 - smoothstep(0.45, 2.0, abs(shoreDistance - (1.5 + shorelinePulse * 0.65)));
float foam = clamp(crestFoam * 0.14 + shorelineFoam * 0.20, 0.0, 0.30);

vec3 skyReflection = vec3(0.40, 0.67, 0.79);
seaColour = mix(seaColour, skyReflection, fresnel * 0.30);
seaColour += vec3(0.035, 0.060, 0.065) * broadReflection * 0.16;
seaColour += vec3(0.16, 0.23, 0.23) * glints * 0.20;
seaColour = mix(seaColour, vec3(0.82, 0.91, 0.90), foam);
diffuseColor.rgb = seaColour;`,
    );

    material.userData.seaShader = shader;
  };

  material.customProgramCacheKey = () => 'coxs-land-coastal-ocean-v2';

  return {
    material,
    update(timeSeconds: number) {
      const shader = material.userData.seaShader as SeaShader | undefined;
      if (shader) shader.uniforms.uSeaTime.value = timeSeconds;
    },
  };
}
