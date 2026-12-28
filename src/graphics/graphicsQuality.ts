import * as THREE from 'three';

export type GraphicsLevel = 'MEDIUM' | 'HIGH' | 'ULTRA';

export interface GraphicsProfile {
  pixelRatioCap: number;
  minimumPixelRatio: number;
  shadowMapSize: number;
  shadowDistance: number;
  shadowCameraExtent: number;
  anisotropy: number;
  foliageDistance: number;
  worldViewDistance: number;
  adaptiveResolution: boolean;
}

export const GRAPHICS_PROFILES: Record<GraphicsLevel, GraphicsProfile> = {
  MEDIUM: {
    pixelRatioCap: 1.35,
    minimumPixelRatio: 1,
    shadowMapSize: 1536,
    shadowDistance: 85,
    shadowCameraExtent: 65,
    anisotropy: 4,
    foliageDistance: 95,
    worldViewDistance: 650,
    adaptiveResolution: true,
  },
  HIGH: {
    pixelRatioCap: 1.65,
    minimumPixelRatio: 1.1,
    shadowMapSize: 2048,
    shadowDistance: 125,
    shadowCameraExtent: 85,
    anisotropy: 8,
    foliageDistance: 150,
    worldViewDistance: 900,
    adaptiveResolution: true,
  },
  ULTRA: {
    pixelRatioCap: 2,
    minimumPixelRatio: 1.25,
    shadowMapSize: 4096,
    shadowDistance: 180,
    shadowCameraExtent: 115,
    anisotropy: 16,
    foliageDistance: 220,
    worldViewDistance: 1200,
    adaptiveResolution: true,
  },
};

export const GRAPHICS_TARGET = {
  minimumFps: 40,
  preferredFps: 60,
  frameBudgetMs: 1000 / 40,
} as const;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Applies real renderer and directional-shadow settings.
 * Geometry/material detail, water shaders and post-processing are separate
 * systems; this module deliberately does not pretend to create those assets.
 */
export function applyGraphicsQuality(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  sun: THREE.DirectionalLight,
  level: GraphicsLevel,
): GraphicsProfile {
  const profile = GRAPHICS_PROFILES[level];
  const maxTextureSize = renderer.capabilities.maxTextureSize;
  const safeShadowSize = Math.min(profile.shadowMapSize, maxTextureSize);

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = level === 'MEDIUM' ? 1.02 : 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, profile.pixelRatioCap),
  );

  sun.castShadow = true;
  sun.shadow.mapSize.set(safeShadowSize, safeShadowSize);
  sun.shadow.camera.left = -profile.shadowCameraExtent;
  sun.shadow.camera.right = profile.shadowCameraExtent;
  sun.shadow.camera.top = profile.shadowCameraExtent;
  sun.shadow.camera.bottom = -profile.shadowCameraExtent;
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = profile.shadowDistance * 2.5;
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.00012;
  sun.shadow.normalBias = 0.025;
  sun.shadow.radius = level === 'ULTRA' ? 3 : 2;

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.receiveShadow = true;
    const materials = Array.isArray(object.material)
      ? object.material
      : [object.material];
    for (const material of materials) {
      const candidate = material as THREE.Material & {
        map?: THREE.Texture | null;
        normalMap?: THREE.Texture | null;
        roughnessMap?: THREE.Texture | null;
        metalnessMap?: THREE.Texture | null;
      };
      const textureSlots = [
        candidate.map,
        candidate.normalMap,
        candidate.roughnessMap,
        candidate.metalnessMap,
      ];
      for (const texture of textureSlots) {
        if (texture) {
          texture.anisotropy = Math.min(profile.anisotropy, maxAnisotropy);
          texture.needsUpdate = true;
        }
      }
    }
  });

  return profile;
}

/**
 * Gently reduces render resolution only when frame time repeatedly exceeds
 * the 40 FPS budget. It never changes texture resolution or world geometry.
 */
export class AdaptiveResolutionController {
  private currentRatio: number;
  private smoothedFrameMs = 1000 / 60;
  private lastChangeAt = 0;

  constructor(
    private readonly renderer: THREE.WebGLRenderer,
    private readonly profile: GraphicsProfile,
    private readonly host: HTMLElement,
  ) {
    this.currentRatio = Math.min(
      window.devicePixelRatio || 1,
      profile.pixelRatioCap,
    );
  }

  update(frameMs: number, nowMs: number): void {
    this.smoothedFrameMs = THREE.MathUtils.lerp(
      this.smoothedFrameMs,
      clamp(frameMs, 1, 100),
      0.08,
    );

    if (!this.profile.adaptiveResolution || nowMs - this.lastChangeAt < 1800) {
      return;
    }

    let nextRatio = this.currentRatio;
    if (this.smoothedFrameMs > GRAPHICS_TARGET.frameBudgetMs * 1.12) {
      nextRatio = Math.max(
        this.profile.minimumPixelRatio,
        this.currentRatio - 0.08,
      );
    } else if (this.smoothedFrameMs < 1000 / 55) {
      nextRatio = Math.min(
        Math.min(window.devicePixelRatio || 1, this.profile.pixelRatioCap),
        this.currentRatio + 0.04,
      );
    }

    if (Math.abs(nextRatio - this.currentRatio) < 0.005) return;
    this.currentRatio = nextRatio;
    this.renderer.setPixelRatio(nextRatio);
    this.renderer.setSize(
      Math.max(1, this.host.clientWidth),
      Math.max(1, this.host.clientHeight),
      false,
    );
    this.lastChangeAt = nowMs;
  }

  getCurrentPixelRatio(): number {
    return this.currentRatio;
  }
}
