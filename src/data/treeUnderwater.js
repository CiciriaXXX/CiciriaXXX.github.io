import images from './treeUnderwaterImages.json';

const p = (text) => ({ type: 'paragraph', text });
const figure = (name, caption, alt) => ({ type: 'figure', ...images[name], caption, alt });
const graph = (name, caption, alt) => ({ ...figure(name, caption, alt), naturalSize: true });
const code = (caption, text) => ({ type: 'code', language: 'HLSL', caption, code: text });
const panel = (id, title, media, blocks, detailBlocks, mediaLayout) => ({
  type: 'technical-panel', id: `tree-underwater-${id}`, title, media, blocks, mediaLayout,
  ...(detailBlocks ? { detail: { type: 'details', title: id === 'reflection' ? 'ASE Nodes' : 'Code', blocks: detailBlocks } } : {}),
});

// Author's November 4 captures; checked against PengArt's current water shaders,
// WaterlineRendererFeature, WaterVolumeMeshCache and FogFirstPersonController.
export const treeUnderwaterRendering = {
  id: 'underwater-waterline',
  title: 'Underwater & Waterline',
  layout: 'compact',
  lang: 'en',
  blocks: [
    panel('layers', '1. Water Underside', [
      figure('underside', '01 · Water underside', 'The gradient-colored water underside, with underwater terrain and grass still clearly visible.'),
    ], [
      p('**Matching shader cost to player viewpoints:** Players only wade near the surface and never look up from deep underwater, so the underside occupies just a thin strip of the screen. A clean color gradient fits the painted style without paying for full underwater reflection and refraction.'),
    ]),
    panel('waterline', '2. Wave-Following Waterline', [
      figure('waterline', '02 · With the waterline', 'The waterline added along the boundary, with underwater terrain and grass still clear.'),
    ], [
      p('**Closed volume mask for exact wave contact:** Extending the Gerstner-displaced surface into a closed mesh lets a dedicated pass test whether each pixel on the camera’s near plane sits underwater, producing a screen-space mask that follows waves precisely.'),
      p('**Two-radius edge detection:** Detecting the mask boundary across four axial neighbors at two sampling radii draws an anti-aliased waterline with independent width and softness controls.'),
    ], [
      p('**Classifying the water volume**: Render both sides of the closed mesh with a separate depth buffer to retain the nearest intersection beyond the near clipping plane. A back face at that intersection indicates a ray exiting the water from inside. Store this flag in R and the intersection’s view-space depth in G.'),
      code('WaterVolumeMask.shader · Volume classification', `float4 Frag(Varyings Input, FRONT_FACE_TYPE Face : FRONT_FACE_SEMANTIC) : SV_Target
{
    return float4(IS_FRONT_VFACE(Face, 0.0, 1.0), Input.eyeDepth, 0, 0);
}`),
      code('WaterlineOverlay.shader · Mask edges', `float MaskEdge(float2 UV, float Radius, float Center)
{
    float2 Pixel = Radius / _ScaledScreenParams.xy;
    float Minimum = Center, Maximum = Center;
    float4 Neighbours = float4(WaterInfo(UV + float2(Pixel.x, 0)).r,
        WaterInfo(UV - float2(Pixel.x, 0)).r,
        WaterInfo(UV + float2(0, Pixel.y)).r,
        WaterInfo(UV - float2(0, Pixel.y)).r);
    Minimum = min(Minimum, min(min(Neighbours.x, Neighbours.y), min(Neighbours.z, Neighbours.w)));
    Maximum = max(Maximum, max(max(Neighbours.x, Neighbours.y), max(Neighbours.z, Neighbours.w)));
    return Maximum - Minimum;
}

float HalfWidth = max(0.5, 0.5 * _WaterlineSettings.x);
float LineMask = 0.5 * (MaskEdge(UV, HalfWidth, UnderWaterMask)
    + MaskEdge(UV, HalfWidth + _WaterlineSettings.y, UnderWaterMask));
half LineAlpha = LineMask * _WaterlineColor.a;`),
    ]),
    panel('turbidity', '3. Underwater Distance Fog', [
      figure('turbidity', '03 · With underwater distance fog', 'Blue-green distance fog added beneath the waterline, fading distant underwater scenery into the water color.'),
    ], [
      p('**True ray-distance attenuation:** Inside the underwater mask, taking the nearer of scene depth and water-exit depth and converting it to actual distance along the view ray drives an exponential blue-green fog—keeping nearby grass sharp via a start distance while gently obscuring distant beds.'),
    ], [
      code('WaterlineOverlay.shader · Underwater distance and exponential attenuation', `float SceneEyeDepth = LinearEyeDepth(SampleSceneDepth(UV), _ZBufferParams);
float3 NearWS = ComputeWorldSpacePosition(UV, UNITY_NEAR_CLIP_VALUE, UNITY_MATRIX_I_VP);
float RayScale = length(NearWS - _WorldSpaceCameraPos) / max(_ProjectionParams.y, 0.00001);
float WaterDistance = max(0.0, min(SceneEyeDepth, Water.g) - _ProjectionParams.y) * RayScale;
half FogAmount = min(_WaterlineFog.z,
    1.0 - exp(-_WaterlineFog.x * max(0.0, WaterDistance - _WaterlineFog.y)));
Scene = lerp(Scene, _WaterlineFogColor.rgb, FogAmount);`),
    ]),
    panel('reflection', '4. Reflections Near the Waterline', [
      figure('reflection-last', 'Comparison · Blend depth colors, then reflection', 'Adding reflection last leaves strong reflection detail in the shallow shoreline water.'),
      figure('shallow-last', 'Selected · Blend water and reflection, then shallow color', 'Adding shallow-water color last creates a softer transition between visible terrain and the water surface.'),
    ], [
      p('**Visual-first blend order:** Physically, adding reflections last makes more sense, but it left the shallow shoreline cluttered with overlapping riverbed detail and strong reflections. Prioritizing the painted look, I blend deep water with reflections first via Fresnel, then layer shallow refraction on top by depth for a softer, cleaner bank transition.'),
      p('**Fixing grazing-angle reflection loss:** That blend order created one edge case right at the waterline—high shallow-water weights could overpower reflections even at near-horizontal viewing angles where Fresnel approaches 1.'),
      {
        type: 'figure-gallery', media: [
          figure('grazing-before', 'Before · Reflection overridden near the waterline', 'An unwanted dark refraction result appears across the narrow surface band near the waterline.'),
          figure('grazing-after', 'After · Restored reflection-dominant surface', 'Reflections restored to the narrow surface band while retaining the underwater effects.'),
        ],
      },
      p('**Height-and-angle override with off-white sky fill:** When the camera sits close to the surface at a grazing angle, a smooth height × angle weight blends back to a reflection-dominant pass (`GrazeLook`). Because the reflection texture excludes the skybox (leaving black gaps for shore views), this grazing branch fills dark background regions with soft off-white to avoid harsh black bands at eye level.'),
    ], [
      p('**Filling dark reflection areas**: Take the reflection texture’s maximum RGB component, remap it with `smoothstep`, and invert the result to blend between the reflection and fill colors. Dark areas receive more fill while brighter areas retain the reflection.'),
      graph('graph-grazing-correction', 'Reflection color and dark-area fill', 'ASE nodes using the reflection texture’s maximum RGB component and Smoothstep to control the fill, producing GrazeLook.'),
      graph('graph-composition', 'Combining the original blend and waterline correction', 'ASE nodes blending OriginalLook with GrazeLook using Correction, then adding foam color.'),
    ]),
  ],
};
