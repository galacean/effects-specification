import type { BaseItem, EndBehavior } from './base-item';
import type { ItemType } from '../type';
import type { BaseTextContentOptions, TextComponentData, TextContent } from './text-item';
import type { TextSizeMode } from '../text';
import type { RGBAColorValue } from '../number-expression';

/**
 * 富文本元素
 */
export interface RichTextItem extends BaseItem {
  /**
   * 元素类型（指定为 richtext）
   */
  type: ItemType.richtext,
  /**
   * 文本元素渲染信息
   */
  content: RichTextContent,
  endBehavior: EndBehavior,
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

/**
 * 富文本元素参数
 */
export interface RichTextContentOptions extends BaseTextContentOptions {
  /**
   * 文本框宽度，用来排版和控制文本溢出行为
   */
  maxTextWidth?: number,
  /**
   * 文本框高度，用来排版和控制文本溢出行为
   * @default undefined
   */
  maxTextHeight?: number,
  /**
   * 是否开启自动换行
   * @default false
   */
  wrapEnabled?: boolean,
  /**
   * 尺寸模式
   * @default TextSizeMode.autoWidth
   */
  autoResize?: TextSizeMode,
  /**
   * 是否使用旧版富文本渲染
   * @default false
   */
  useLegacyRichText?: boolean,
  /**
   * 仅策略富文本绘制下划线。此开关设置全文默认值，局部 `<u>` 可开启，`<u=false>` 可关闭。
   * @default false
   */
  underline?: boolean,
  /** 策略富文本的默认下划线样式，可由片段标签覆盖。设置样式本身不会开启下划线。 */
  underlineStyle?: RichTextUnderlineStyle,
}

/**
 * 富文本元素渲染属性
 */
export interface RichTextContent extends Omit<TextContent, 'options'> {
  /**
   * 富文本元素基础属性
   */
  options: RichTextContentOptions,
}

/**
 * 富文本元素渲染属性
 */
export interface RichTextComponentData extends Omit<TextComponentData, 'options'> {
  /**
   * 富文本元素基础属性
   */
  options: Omit<RichTextContentOptions, 'lineGap' | 'textBaseline'>,
}
