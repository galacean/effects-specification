import type { BaseItem, EndBehavior, TrackMatteOptions } from './base-item';
import type {
  SizeOverLifetime, RotationOverLifetime, PositionOverLifetime, ColorOverLifetime, ItemType,
  TextureSheetAnimation, RendererOptions, InteractBehavior,
} from '../type';
import type { RGBAColorValue } from '../number-expression';
import type { FontStyle, TextAlignment, TextBaseline, TextOverflow, TextWeight, TextVerticalAlign, TextSizeMode } from '../text';
import type { MaskableGraphicData } from '../components';

/**
 * 文本元素
 */
export interface TextItem extends BaseItem {
  /**
   * 元素类型（指定为 text）
   */
  type: ItemType.text,
  /**
   * 文本元素渲染信息
   */
  content: TextContent,
  endBehavior: EndBehavior,
}

export interface TextContentOptions extends BaseTextContentOptions {
  /**
   * 文本固定宽度（和自适应宽高冲突）
   * @default 100
   */
  textWidth?: number,
  /**
   * 文本高度
   * @default 100
   */
  textHeight?: number,
  /**
   * 文本自动调整尺寸模式
   * @default TextSizeMode.fixed
   */
  autoResize?: TextSizeMode,
  /**
   * 换行时是否优先保留完整单词
   * @default true
   */
  keepWordIntact?: boolean,
}

/** 下划线线型。 */
export type RichTextUnderlineLineStyle = 'solid' | 'dotted' | 'wavy';

/**
 * 下划线的线粗或偏移。`display` 缩小内容时，`px` 值随内容等比缩小，
 * 百分比按缩放后的片段字号计算。
 */
export interface RichTextUnderlineMeasure {
  /** `px` 表示逻辑像素，`percent` 表示相对于当前片段字号的百分比。 */
  unit: 'px' | 'percent',
  /** 度量数值。例如 `unit: 'percent', value: 6` 表示字号的 6%。 */
  value: number,
}

/** 策略富文本的下划线样式。 */
export interface RichTextUnderlineStyle {
  /**
   * 下划线的线型。
   * @default 'solid'
   */
  style?: RichTextUnderlineLineStyle,
  /** 线粗取非负值，0 表示隐藏线条。省略或取负值时使用片段字号的 5%。 */
  thickness?: RichTextUnderlineMeasure,
  /**
   * 下划线基准顶边相对文字基线的偏移，正值向下，负值向上。省略时取片段字号的 8%。
   * 波浪线的中心线在该顶边下方半个线粗处上下起伏。
   */
  offset?: RichTextUnderlineMeasure,
  /** 线色 `[r, g, b, a]`，RGB 取 0～255，透明度取 0～1。省略时跟随片段文字颜色。 */
  color?: RGBAColorValue,
  /**
   * 是否避开字形。在下划线覆盖的纵向范围内检测笔画，按列断开并留白。
   * @default false
   */
  skipInk?: boolean,
}

export interface BaseTextContentOptions {
  /**
   * 文本间隔
   * @default 0
   */
  letterSpace?: number,
  /**
   * 文本行间隔
   * @default 0.571
   */
  lineGap?: number,
  /**
   * 文本行高
   * @default 31
   */
  lineHeight?: number,
  /**
   * 文本内容
   */
  text: string,
  /**
   * 字体大小
   * @default 40
   */
  fontSize: number,
  /**
   * 文本颜色
   * @default [1,1,1,1]
   */
  textColor?: RGBAColorValue,
  /**
   * 文本字体
   * @default 'Arial'
   */
  fontFamily?: string,
  /**
   * 上下对齐方式
   * @default TextBaseline.middle
   */
  textBaseline?: TextBaseline,
  /**
   * 垂直对齐方式
   * @default TextVerticalAlign.middle
   */
  textVerticalAlign?: TextVerticalAlign,
  /**
   * 左右对齐方式
   * @default TextAlignment.left
   */
  textAlign?: TextAlignment,
  /**
   * 文本字重
   * @default TextWeight.normal
   */
  fontWeight?: TextWeight,
  /**
   * 文本样式
   * @default FontStyle.normal
   */
  fontStyle?: FontStyle,
  /**
   * 当文字超过最大宽度时，文字的表现行为
   * 仅当设置文字最大宽度后生效
   * @default TextOverflow.clip
   */
  textOverflow?: TextOverflow,
  /**
   * 仅策略富文本绘制下划线。此开关设置全文默认值，局部 `<u>` 可开启，`<u=false>` 可关闭。
   * @default false
   */
  underline?: boolean,
  /** 策略富文本的默认下划线样式，可由片段标签覆盖。设置样式本身不会开启下划线。 */
  underlineStyle?: RichTextUnderlineStyle,
  /**
   * 文本外描边
   */
  outline?: {
    /**
     * 外描边颜色
     * @default [1,1,1,0]
     */
    outlineColor?: RGBAColorValue,
    /**
     * 外描边宽度
     * @default 1
     */
    outlineWidth?: number,
  },
  /**
   * 文本阴影
   */
  shadow?: {
    /**
     * 文本阴影颜色
     * @default [0,0,0,0]
     */
    shadowColor?: RGBAColorValue,
    /**
     * 阴影模糊
     * @default 2
     */
    shadowBlur?: number,
    /**
     * 阴影水平偏移距离
     * @default 0
     */
    shadowOffsetX?: number,
    /**
     * 阴影高度偏移距离
     * @default 0
     */
    shadowOffsetY?: number,
  },
}

/**
 * 文本元素渲染属性
 */
export interface TextContent {
  /**
   * 文本元素基础属性
   */
  options: TextContentOptions,
  /**
   * 文本元素材质渲染属性
   */
  renderer: RendererOptions,
  trackMatte?: TrackMatteOptions,
  /**
   * 文本元素大小变化属性
   */
  sizeOverLifetime?: SizeOverLifetime,
  /**
   * 文本元素旋转变化属性
   */
  rotationOverLifetime?: RotationOverLifetime,
  /**
   * 文本元素位置变化属性
   */
  positionOverLifetime?: PositionOverLifetime,
  /**
   * 文本元素色彩变化属性
   */
  colorOverLifetime?: ColorOverLifetime,
  /**
   * 文本元素贴图变化属性
   */
  textureSheetAnimation?: TextureSheetAnimation,
  /**
   * 图层交互
   */
  interaction?: {
    /**
     * 交互行为
     */
    behavior: InteractBehavior,
  },
}

/**
 * 文本元素渲染属性
 */
export interface TextComponentData extends MaskableGraphicData {
  options: Omit<TextContentOptions, 'lineGap' | 'textBaseline'>,
  interaction?: TextContent['interaction'],
}
