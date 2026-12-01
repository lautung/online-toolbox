/** @type {import("stylelint").Config} */
const config = {
  extends: ["stylelint-config-standard"],
  rules: {
    // 共享全局样式表中跨组件后代选择器（如 `.sidebar-item > span:nth-child(2)` 与 `.stat-box span`）
    // 语义互不相交，启用此规则会产生大量跨组件排序误报。
    "no-descending-specificity": null,
  },
  overrides: [
    {
      files: ["**/*.module.css"],
      rules: {
        "selector-pseudo-class-no-unknown": [
          true,
          {
            ignorePseudoClasses: ["global", "local"],
          },
        ],
        "selector-class-pattern": "^[a-z][a-zA-Z0-9-]*$",
      },
    },
  ],
};

export default config;
