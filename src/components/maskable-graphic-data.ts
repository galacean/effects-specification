import type { RendererComponentData } from './component-data';
import type { RendererOptions } from '../type';

export interface MaskableGraphicData extends RendererComponentData {
  renderer?: RendererOptions,
}
