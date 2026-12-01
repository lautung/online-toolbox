import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  // 双语站拆成两个 root layout（app/(zh) 与 app/(en)，见 docs/adr/0007），
  // 没有单一 root layout 可组合站点级 404，因此由 global-not-found 接管
  // 未匹配路径，静态导出为 out/404.html。
  experimental: { globalNotFound: true },
};

export default nextConfig;
