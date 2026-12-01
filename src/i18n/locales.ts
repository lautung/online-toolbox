// 界面语言（GLOSSARY.md）是纯标识：它决定文案与元数据，不改变工具身份，
// 也不参与任何本地数据键。本模块零依赖，可被脚手架层（外壳、搜索归一化）
// 直接引用，因此刻意不引入目录或 React。
export const locales = ["zh-CN", "en"] as const;

export type Locale = (typeof locales)[number];

/** 默认语言不带路径前缀（docs/adr/0007），既有索引地址因此保持稳定。 */
export const defaultLocale: Locale = "zh-CN";

/** 非默认语言的前缀；空串表示直接挂在根路径下。 */
const localePrefixes: Readonly<Record<Locale, string>> = {
  "zh-CN": "",
  en: "/en",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** 除默认语言之外的界面语言，供语言切换器使用。 */
export function otherLocale(locale: Locale): Locale {
  return locale === defaultLocale ? "en" : defaultLocale;
}

/**
 * 把站内路径渲染成某个界面语言下的地址。`path` 必须是不带前缀的站内路径
 * （以 `/` 开头），这样调用点可以继续按「站点路径」思考，前缀只在出口处添加。
 */
export function localeHref(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const prefix = localePrefixes[locale];
  if (!prefix) return normalized;
  return normalized === "/" ? prefix : `${prefix}${normalized}`;
}

/**
 * 从 `usePathname()` 或路由参数里还原「界面语言 + 无前缀路径」。
 * 未知前缀原样归入默认语言，避免把 `/english` 之类误判成语言段。
 */
export function splitLocalePath(pathname: string): { locale: Locale; path: string } {
  for (const locale of locales) {
    const prefix = localePrefixes[locale];
    if (!prefix) continue;
    if (pathname === prefix) return { locale, path: "/" };
    if (pathname.startsWith(`${prefix}/`)) {
      return { locale, path: pathname.slice(prefix.length) };
    }
  }
  return { locale: defaultLocale, path: pathname };
}

/**
 * 页面集合并不完全镜像：英文站这一期没有更新日志（docs/adr/0007）。这是
 * **路由事实**，不是文案问题，因此单独声明一次，由侧边栏、切换器、站点地图
 * 与 changelog 的 hreflang 共同消费，避免每处各写一个语言判断。
 */
const localesWithChangelog: readonly Locale[] = ["zh-CN"];

export function hasChangelog(locale: Locale): boolean {
  return localesWithChangelog.includes(locale);
}

/** 静态导出的路由分组与语言目录一一对应，供 `generateStaticParams` 与测试使用。 */
export function localeRouteParams(): { locale: Locale }[] {
  return locales.map((locale) => ({ locale }));
}
