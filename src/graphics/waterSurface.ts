import * as THREE from 'three';

export interface AnimatedWaterSurface {
  material: THREE.MeshStandardMaterial;
  update(timeSeconds: number): void;
}

/** Animated coastal water shading and small-scale wave displacement.
 * The existing world mesh supplies the large-scale ocean shape; this shader
 * adds layered wind-driven ripples and moving specular/foam-like highlights. */
export function createCoastalWaterMaterial(): AnimatedWaterSurface {
  const material = new THREE.MeshStandardMaterial({
    color: 0x2c9bb2,
    roughness: 0.22,
    metalness: 0.08,
    envMapIntensity: 1.15,
  });

  material.onBeforeCompile = shader => {
    shader.uniforms.uSeaTime = { value: 0 };
    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      '#include <common>\nuniform float uSeaTime;',
    );
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
float swellA = sin(position.x * 0.105 + position.y * 0.035 + uSeaTime * 0.72);
float swellB = sin(position.x * 0.24 - position.y * 0.12 - uSeaTime * 1.08);
float ripple = sin(position.x * 0.72 + position.y * 0.54 + uSeaTime * 2.1);
transformed.z += swellA * 0.075 + swellB * 0.026 + ripple * 0.006;`,
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      '#include <common>\nuniform float uSeaTime;',
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
float waterGlint = sin(gl_FragCoord.x * 0.035 + gl_FragCoord.y * 0.021 + uSeaTime * 2.2)
                 * sin(gl_FragCoord.y * 0.047 - uSeaTime * 1.4);
float waterCrest = smoothstep(0.62, 0.96, waterGlint);
diffuseColor.rgb *= 0.94 + waterGlint * 0.035;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.72, 0.88, 0.86), waterCrest * 0.11);`,
    );
    material.userData.seaShader = shader;
  };
  material.customProgramCacheKey = () => 'coxs-land-layered-coastal-water-v1';

  return {
    material,
    update(timeSeconds: number) {
      const shader = material.userData.seaShader as
        | { uniforms: { uSeaTime: { value: number } } }
        | undefined;
      if (shader) shader.uniforms.uSeaTime.value = timeSeconds;
    },
  };
}
