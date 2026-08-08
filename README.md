# Text Hover Color

一个轻量的 React 文字悬停变色组件。它不拆分字符，只用一个文本元素和 CSS 背景渐变完成效果。

## 使用

把 `src/TextHoverColor.tsx` 和 `src/text-hover-color.css` 复制到你的组件目录，然后按实际路径引用：

```tsx
import { TextHoverColor } from "@/components/TextHoverColor";
import "@/components/text-hover-color.css";

export function Intro() {
  return <TextHoverColor>设计工程师</TextHoverColor>;
}
```

## API

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 要展示的文字或内容 |
| `as` | `ElementType` | 外层元素，默认为 `span` |
| `className` | `string` | 自定义类名 |

颜色可以通过 CSS 变量覆盖：

```css
.warm-text {
  --text-hover-color-1: #ffd166;
  --text-hover-color-2: #ef476f;
  --text-hover-color-3: #8338ec;
  --text-hover-color-4: #3a86ff;
}
```

## Demo

Demo 目录可以直接部署到 GitHub Pages：

```bash
python3 -m http.server 8080 --directory demo
```

## License

MIT
