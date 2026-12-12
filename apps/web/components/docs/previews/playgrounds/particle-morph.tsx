"use client";

import dynamic from "next/dynamic";
import { createComponentPlayground } from "@/components/docs/previews/generic-playground";

const ParticleMorph = dynamic(
  () =>
    import("@workspace/ui/components/particle-morph").then(
      (module) => module.ParticleMorph,
    ),
  {
    ssr: false,
    loading: () => <div className="h-full w-full bg-background" />,
  },
);

type ParticleMorphConfig = {
  theme: string;
  shape: string;
  particleCount: number;
  particleSize: number;
  particleSizeVariation: number;
  colorPreset: string;
  morphDuration: number;
  morphDispersion: number;
  swirlStrength: number;
  glowIntensity: number;
  bloomRadius: number;
  cameraDistance: number;
  autoRotate: boolean;
  rotationSpeed: number;
  enableZoom: boolean;
  enableClickMorph: boolean;
  showStarfield: boolean;
  autoplay: boolean;
};

export const {
  Preview: ParticleMorphPlayground,
  PersonalizePanel: ParticleMorphPersonalizePanel,
} = createComponentPlayground<ParticleMorphConfig>({
  slug: "particle-morph",
  component: ParticleMorph as unknown as React.ComponentType<
    Record<string, unknown>
  >,
  componentName: "ParticleMorph",
  defaults: {
    theme: "system",
    shape: "sphere",
    particleCount: 32000,
    particleSize: 0.011,
    particleSizeVariation: 1,
    colorPreset: "gold",
    morphDuration: 3000,
    morphDispersion: 1.4,
    swirlStrength: 1.65,
    glowIntensity: 0.8,
    bloomRadius: 0.25,
    cameraDistance: 8.5,
    autoRotate: true,
    rotationSpeed: 0.12,
    enableZoom: true,
    enableClickMorph: true,
    showStarfield: true,
    autoplay: false,
  },
  fields: [
    {
      key: "shape",
      label: "Formation",
      type: "select",
      section: "Formation",
      options: [
        { label: "Sphere", value: "sphere" },
        { label: "Cube", value: "cube" },
        { label: "Pyramid", value: "pyramid" },
        { label: "Torus", value: "torus" },
        { label: "Galaxy", value: "galaxy" },
        { label: "Wave", value: "wave" },
      ],
    },
    {
      key: "theme",
      label: "Theme",
      type: "select",
      section: "Scene",
      options: [
        { label: "System", value: "system" },
        { label: "Light", value: "light" },
        { label: "Dark", value: "dark" },
      ],
    },
    {
      key: "particleCount",
      label: "Particles",
      type: "slider",
      min: 5000,
      max: 50000,
      step: 1000,
      section: "Particles",
    },
    {
      key: "particleSize",
      label: "Point size",
      type: "slider",
      min: 0.005,
      max: 0.02,
      step: 0.001,
      section: "Particles",
    },
    {
      key: "particleSizeVariation",
      label: "Size variation",
      type: "slider",
      min: 0,
      max: 1.5,
      step: 0.05,
      section: "Particles",
    },
    {
      key: "morphDuration",
      label: "Morph duration",
      type: "slider",
      min: 600,
      max: 6000,
      step: 100,
      unit: "ms",
      section: "Motion",
    },
    {
      key: "morphDispersion",
      label: "Dispersion",
      type: "slider",
      min: 0,
      max: 4,
      step: 0.05,
      section: "Motion",
    },
    {
      key: "swirlStrength",
      label: "Swirl",
      type: "slider",
      min: 0,
      max: 5,
      step: 0.05,
      section: "Motion",
    },
    {
      key: "autoRotate",
      label: "Auto rotate",
      type: "switch",
      section: "Camera",
    },
    {
      key: "rotationSpeed",
      label: "Rotate speed",
      type: "slider",
      min: 0,
      max: 1,
      step: 0.01,
      section: "Camera",
    },
    {
      key: "cameraDistance",
      label: "Distance",
      type: "slider",
      min: 6,
      max: 16,
      step: 0.1,
      section: "Camera",
    },
    {
      key: "enableZoom",
      label: "Wheel zoom",
      type: "switch",
      section: "Camera",
    },
    {
      key: "colorPreset",
      label: "Palette",
      type: "select",
      section: "Colour",
      options: [
        { label: "Gold", value: "gold" },
        { label: "Ice", value: "ice" },
        { label: "Purple", value: "purple" },
        { label: "Emerald", value: "emerald" },
        { label: "White", value: "white" },
      ],
    },
    {
      key: "glowIntensity",
      label: "Glow",
      type: "slider",
      min: 0,
      max: 3,
      step: 0.05,
      section: "Colour",
    },
    {
      key: "bloomRadius",
      label: "Bloom radius",
      type: "slider",
      min: 0,
      max: 1,
      step: 0.01,
      section: "Colour",
    },
    {
      key: "showStarfield",
      label: "Starfield",
      type: "switch",
      section: "Scene",
    },
    {
      key: "autoplay",
      label: "Autoplay",
      type: "switch",
      section: "Scene",
    },
    {
      key: "enableClickMorph",
      label: "Click to morph",
      type: "switch",
      section: "Scene",
    },
  ],
  render: (config) => (
    <ParticleMorph
      {...config}
      shape={config.shape as never}
      colorPreset={config.colorPreset as never}
      theme={config.theme as never}
      className="h-full w-full"
    />
  ),
});
