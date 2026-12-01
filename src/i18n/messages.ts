import type { Locale } from "./locales";

/**
 * 外壳与共享界面的文案字典（docs/adr/0007）：目录文案在记录内联，这里只放
 * 与工具目录无关的稳定 chrome。两种语言实现同一个 `Messages` 接口，漏翻译
 * 或键名漂移都会在编译期报错。
 *
 * 带参数的文案写成函数而不是模板占位符：调用点保持类型安全，也不必在运行时
 * 解析占位符。
 */
export interface Messages {
  readonly meta: {
    readonly siteName: string;
    readonly defaultTitle: string;
    readonly titleTemplate: string;
    readonly defaultDescription: string;
    readonly defaultOpenGraphDescription: string;
    /** 首页 <title>（各语言不复用 defaultTitle 的站点名缀）。 */
    readonly homeTitle: string;
    /** 分类页 description 的本地处理尾句；英文留空，避免重复同义句。 */
    readonly categoryMetaSuffix: string;
    readonly openGraphLocale: string;
  };
  readonly shell: {
    readonly skipToContent: string;
    readonly openMenu: string;
    readonly brand: string;
    readonly themeToggle: string;
    readonly themeLabel: string;
    readonly languageSwitcherLabel: string;
    readonly switchToEnglish: string;
    readonly switchToChinese: string;
  };
  readonly sidebar: {
    readonly navAriaLabel: string;
    readonly eyebrow: string;
    readonly favorites: string;
    readonly recent: string;
    readonly changelog: string;
    readonly collapseAriaLabel: string;
    readonly collapseLabel: string;
  };
  readonly search: {
    readonly formAriaLabel: string;
    readonly inputAriaLabel: string;
    readonly placeholder: string;
    readonly clearLabel: string;
  };
  readonly directory: {
    readonly breadcrumbAriaLabel: string;
    readonly home: string;
    readonly searchLabel: string;
    readonly searchPlaceholder: string;
    readonly searchMetaDescription: string;
    readonly searchIntro: string;
    readonly searchButton: string;
    readonly catalogHeading: string;
    readonly resultsHeading: string;
    readonly toolCount: string;
    readonly emptyTitle: string;
    readonly emptyBody: string;
    readonly clearSearch: string;
    readonly backHome: string;
  };
  readonly home: {
    readonly hiddenHeading: string;
    readonly favoritesHeading: string;
    readonly manage: string;
    readonly done: string;
    readonly addFavorite: string;
    readonly addFavoriteHint: string;
    readonly manageHint: string;
    readonly popularityHint: string;
    readonly toolCount: string;
    readonly open: string;
    readonly emptyFavoritesTitle: string;
    readonly emptyFavoritesBody: string;
    readonly emptyRecentTitle: string;
    readonly emptyRecentBody: string;
    readonly browseAll: string;
    readonly collapseTools: string;
    readonly viewAllTools: string;
    readonly recommendationsHeading: string;
    readonly shuffle: string;
    readonly featuredHeading: string;
    readonly viewDirectory: string;
    readonly footerNote: string;
    readonly allToolsLabel: string;
    readonly favoriteAddedToast: string;
    readonly favoriteRemovedToast: string;
    readonly favoriteToggleOn: string;
    readonly favoriteToggleOff: string;
  };
  readonly toolPage: {
    readonly breadcrumbAriaLabel: string;
    readonly home: string;
    readonly localProcessing: string;
    readonly coverageFull: string;
    readonly coveragePartial: string;
    readonly coverageCatalogOnly: string;
    readonly privacyTail: string;
    readonly relatedHeading: string;
    readonly viewCategory: string;
    readonly backHome: string;
    readonly favorite: string;
    readonly favoriteOn: string;
    readonly favoriteOff: string;
    readonly workspaceChineseOnly: string;
  };
  readonly notFound: {
    readonly title: string;
    readonly body: string;
    readonly back: string;
  };
  readonly toolError: {
    readonly title: string;
    readonly body: string;
    readonly fallbackMessage: string;
    readonly resetTool: string;
    readonly reloadPage: string;
  };
  readonly routeError: {
    readonly title: string;
    readonly body: string;
    readonly retry: string;
    readonly backHome: string;
    readonly globalTitle: string;
    readonly globalBody: string;
    readonly reloadPage: string;
  };
  readonly banner: {
    readonly viewInEnglish: string;
    readonly viewInChinese: string;
    readonly regionLabel: string;
    readonly dismiss: string;
  };
}

const zhCN: Messages = {
  meta: {
    siteName: "工具箱",
    defaultTitle: "工具箱 · 快速启动常用工具",
    titleTemplate: "%s | 工具箱",
    defaultDescription: "快速启动 JSON、图片、PDF、开发和生活计算工具，浏览器本地处理。",
    defaultOpenGraphDescription: "文本、图片、开发、PDF 和生活计算工具，浏览器本地处理。",
    homeTitle: "在线工具箱",
    categoryMetaSuffix: "，工具均在浏览器本地处理。",
    openGraphLocale: "zh_CN",
  },
  shell: {
    skipToContent: "跳到主内容",
    openMenu: "打开导航菜单",
    brand: "工具箱",
    themeToggle: "切换主题",
    themeLabel: "主题",
    languageSwitcherLabel: "切换界面语言",
    switchToEnglish: "English",
    switchToChinese: "中文",
  },
  sidebar: {
    navAriaLabel: "工具分类",
    eyebrow: "快速",
    favorites: "我的收藏",
    recent: "最近使用",
    changelog: "更新日志",
    collapseAriaLabel: "收起导航菜单",
    collapseLabel: "收起菜单",
  },
  search: {
    formAriaLabel: "全站搜索",
    inputAriaLabel: "搜索工具",
    placeholder: "快速启动：搜索工具（如：图片压缩、PDF 合并）",
    clearLabel: "清空搜索",
  },
  directory: {
    breadcrumbAriaLabel: "面包屑",
    home: "首页",
    searchLabel: "搜索工具",
    searchPlaceholder: "搜索名称、分类或关键词",
    searchMetaDescription: "搜索工具名称、分类和关键词，快速找到适合当前任务的工具。",
    searchIntro: "按名称、简介、分类和关键词搜索 {count} 个本地工具。",
    searchButton: "搜索",
    catalogHeading: "工具目录",
    resultsHeading: "“{query}”的搜索结果",
    toolCount: "{count} 个工具",
    emptyTitle: "没有找到匹配的工具",
    emptyBody: "换一个关键词，或者清除搜索条件后继续浏览。",
    clearSearch: "清除搜索",
    backHome: "返回首页",
  },
  home: {
    hiddenHeading: "在线工具箱：搜索或打开本地处理工具",
    favoritesHeading: "收藏",
    manage: "管理",
    done: "完成",
    addFavorite: "添加收藏",
    addFavoriteHint: "点击工具右上角的星标即可收藏",
    manageHint: "点击工具右上角的星标即可移除或重新收藏",
    popularityHint: "热门 · 按最近 30 天使用量排序",
    toolCount: "{count} 个工具",
    open: "打开",
    emptyFavoritesTitle: "还没有收藏工具",
    emptyFavoritesBody: "点击工具右侧的星标即可添加收藏。",
    emptyRecentTitle: "暂无最近使用",
    emptyRecentBody: "打开任意工具后会记录在这里。",
    browseAll: "浏览全部工具",
    collapseTools: "收起工具",
    viewAllTools: "查看全部 {count} 个工具",
    recommendationsHeading: "今日推荐",
    shuffle: "换一换",
    featuredHeading: "工具精选",
    viewDirectory: "查看工具目录",
    footerNote: "浏览器本地处理 · 无需登录 · 不上传原始文本和文件",
    allToolsLabel: "全部工具",
    favoriteAddedToast: "已收藏「{title}」",
    favoriteRemovedToast: "已取消收藏「{title}」",
    favoriteToggleOn: "取消收藏 {title}",
    favoriteToggleOff: "收藏 {title}",
  },
  toolPage: {
    breadcrumbAriaLabel: "面包屑",
    home: "首页",
    localProcessing: "浏览器本地处理",
    coverageFull: "专用工作区已接入",
    coveragePartial: "部分能力已接入",
    coverageCatalogOnly: "目录已收录，执行器接入中",
    privacyTail: "原始输入、文件和处理结果不会写入服务端日志。",
    relatedHeading: "相关工具",
    viewCategory: "查看分类",
    backHome: "返回工具箱首页",
    favorite: "收藏",
    favoriteOn: "取消收藏 {title}",
    favoriteOff: "收藏 {title}",
    workspaceChineseOnly: "",
  },
  notFound: {
    title: "没有找到这个工具",
    body: "链接可能已失效，返回首页继续浏览。",
    back: "返回工具箱",
  },
  toolError: {
    title: "当前工具运行遇到异常。",
    body: "站点导航与其他工具仍可正常使用；你的输入仅保留在当前浏览器内。",
    fallbackMessage: "当前工具渲染失败，请重置当前工具或刷新页面重试。",
    resetTool: "重置当前工具",
    reloadPage: "刷新页面",
  },
  routeError: {
    title: "页面渲染遇到异常",
    body: "你可以重试加载当前页面，或返回在线工具箱首页继续浏览。",
    retry: "重试",
    backHome: "返回首页",
    globalTitle: "站点加载遇到异常",
    globalBody: "请重试或刷新页面；你也可以直接返回首页。",
    reloadPage: "刷新页面",
  },
  banner: {
    viewInEnglish: "View this site in English",
    viewInChinese: "以中文浏览本站",
    regionLabel: "界面语言提示",
    dismiss: "关闭",
  },
};

const en: Messages = {
  meta: {
    siteName: "Toolbox",
    defaultTitle: "Toolbox · Quick launch for everyday tools",
    titleTemplate: "%s | Toolbox",
    defaultDescription: "A no-login online toolbox that runs in your browser whenever possible.",
    defaultOpenGraphDescription:
      "Text, image, developer, PDF, and everyday calculators that run in your browser.",
    homeTitle: "Online Toolbox",
    categoryMetaSuffix: "",
    openGraphLocale: "en_US",
  },
  shell: {
    skipToContent: "Skip to main content",
    openMenu: "Open navigation menu",
    brand: "Toolbox",
    themeToggle: "Toggle theme",
    themeLabel: "Theme",
    languageSwitcherLabel: "Switch interface language",
    switchToEnglish: "English",
    switchToChinese: "中文",
  },
  sidebar: {
    navAriaLabel: "Tool categories",
    eyebrow: "Quick",
    favorites: "Favorites",
    recent: "Recently used",
    changelog: "Changelog",
    collapseAriaLabel: "Collapse navigation menu",
    collapseLabel: "Collapse menu",
  },
  search: {
    formAriaLabel: "Site search",
    inputAriaLabel: "Search tools",
    placeholder: "Quick launch: search tools (e.g. image compression, PDF merge)",
    clearLabel: "Clear search",
  },
  directory: {
    breadcrumbAriaLabel: "Breadcrumb",
    home: "Home",
    searchLabel: "Search tools",
    searchPlaceholder: "Search by name, category, or keyword",
    searchMetaDescription:
      "Search tools by name, category, and keyword to find the right tool for the task.",
    searchIntro: "Search {count} browser-local tools by name, description, category, and keyword.",
    searchButton: "Search",
    catalogHeading: "Tool directory",
    resultsHeading: "Results for “{query}”",
    toolCount: "{count} tools",
    emptyTitle: "No matching tools",
    emptyBody: "Try a different keyword, or clear the search to keep browsing.",
    clearSearch: "Clear search",
    backHome: "Back to home",
  },
  home: {
    hiddenHeading: "Online toolbox: search or open a browser-local tool",
    favoritesHeading: "Favorites",
    manage: "Manage",
    done: "Done",
    addFavorite: "Add favorite",
    addFavoriteHint: "Click the star on a tool to add it to your favorites",
    manageHint: "Click the star on a tool to remove or re-add it",
    popularityHint: "Popular · ranked by usage over the last 30 days",
    toolCount: "{count} tools",
    open: "Open",
    emptyFavoritesTitle: "No favorites yet",
    emptyFavoritesBody: "Click the star next to a tool to add it to your favorites.",
    emptyRecentTitle: "No recently used tools",
    emptyRecentBody: "Tools you open will be listed here.",
    browseAll: "Browse all tools",
    collapseTools: "Collapse list",
    viewAllTools: "View all {count} tools",
    recommendationsHeading: "Today's picks",
    shuffle: "Shuffle",
    featuredHeading: "Featured tools",
    viewDirectory: "Browse the directory",
    footerNote: "Runs in your browser · No login required · Your text and files are never uploaded",
    allToolsLabel: "All tools",
    favoriteAddedToast: "Added “{title}” to favorites",
    favoriteRemovedToast: "Removed “{title}” from favorites",
    favoriteToggleOn: "Remove {title} from favorites",
    favoriteToggleOff: "Add {title} to favorites",
  },
  toolPage: {
    breadcrumbAriaLabel: "Breadcrumb",
    home: "Home",
    localProcessing: "Runs in your browser",
    coverageFull: "Dedicated workspace available",
    coveragePartial: "Some capabilities available",
    coverageCatalogOnly: "Cataloged; executor still in progress",
    privacyTail: "Raw input, files, and results are never written to server logs.",
    relatedHeading: "Related tools",
    viewCategory: "View category",
    backHome: "Back to the toolbox home",
    favorite: "Favorite",
    favoriteOn: "Favorite: remove {title} from favorites",
    favoriteOff: "Favorite: add {title} to favorites",
    workspaceChineseOnly:
      "This tool's workspace interface is currently available in Chinese only. Inputs and files are still processed entirely in your browser.",
  },
  notFound: {
    title: "We couldn't find that page",
    body: "The link may have expired. Head back home to keep browsing.",
    back: "Back to the toolbox",
  },
  toolError: {
    title: "This tool ran into an unexpected error.",
    body: "Site navigation and other tools remain available; your inputs stay in your browser.",
    fallbackMessage:
      "This tool failed to render. Reset the current tool or reload the page to try again.",
    resetTool: "Reset current tool",
    reloadPage: "Reload page",
  },
  routeError: {
    title: "Something went wrong while rendering this page",
    body: "You can try rendering this page again or return to the toolbox home to keep browsing.",
    retry: "Try again",
    backHome: "Back to home",
    globalTitle: "Something went wrong while loading the site",
    globalBody: "Try again, reload the page, or return to the toolbox home.",
    reloadPage: "Reload page",
  },
  banner: {
    viewInEnglish: "View this site in English",
    viewInChinese: "以中文浏览本站",
    regionLabel: "Language hint",
    dismiss: "Dismiss",
  },
};

export const messages: Readonly<Record<Locale, Messages>> = { "zh-CN": zhCN, en };

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}

/**
 * 带参数的文案用 `{name}` 占位符写成纯字符串（docs/adr/0007）：整个字典
 * 因此始终可序列化，可以直接跨 Server/Client 边界传递，符合仓库「只传
 * 可序列化原始值」的约定。
 */
export function formatMessage(
  template: string,
  values: Readonly<Record<string, string | number>>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}
