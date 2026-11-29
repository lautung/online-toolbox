# 建筑照明照度标准、强电施工安全规范与电工工具免责最佳实践调研

> 对应工单：[#40](https://github.com/lautung/online-toolbox/issues/40)  
> 调研目标：为中文在线工具箱（`online-toolbox`）的照明估算、强电施工速查与安全边界类工具提供权威国标数据、工程估算默认参数及产品安全免责文案规范。

---

## 一、建筑照明照度与功率密度（LPD）标准

### 1.1 现行标准体系衔接说明（GB/T 50034-2024 与 GB 55015-2021）

在现行中国建筑照明标准体系中，工程设计与审图需**协同引用两部国家标准**：

| 标准编号 | 标准名称 | 性质与实施日期 | 在工具与设计中的定位 |
| :--- | :--- | :--- | :--- |
| **GB 55015-2021** | 《建筑节能与可再生能源利用通用规范》 | 全文强制性工程建设规范（2022-04-01 实施） | 第 3.3.7 条（表 3.3.7-1 ～ 3.3.7-12）规定了**必须严格执行的照明功率密度（LPD）强制底线限值**，取消旧版“现行值/目标值”区分，统一采用原目标值级别作为底线。[1] |
| **GB/T 50034-2024** | 《建筑照明设计标准》 | 推荐性国家标准（2024-08-01 实施，替代 GB 50034-2013） | 规定了各类民用与工业建筑的**维持平均照度标准值（$E_m$）、显色指数（$R_a$）、统一眩光值（UGR）、照度均匀度（$U_0$）、维护系数（$K$）及健康照明指标（如频闪效应可视度 $\text{SVM} \le 1.3$）**；第 6.3 节进一步给出了更严格的现行/目标 LPD 限值（供高标准节能与绿建项目对标）。[2][3] |

**GB/T 50034-2024 关键技术变化（建议在工具提示中显式说明）：**
1. **严禁照度负偏差**（第 4.1.5 条）：设计照度计算值与照度标准值的偏差由旧版 $\pm 10\%$ 调整为**不应超过 $+20\%$，且不允许有负偏差**（计算结果不得低于标准值）。[3]
2. **健康照明要求**：人员长期工作或停留场所（住宅居室、办公室等）光源频闪效应可视度 $\text{SVM} \le 1.3$，并满足光生物安全要求。[2][3]
3. **LPD 通用修正规则**（GB 55015-2021 第 3.3.7 条）：
   - 当房间或场所的室形指数 $RI \le 1$ 时，LPD 限值可适当增加，但**增加值不应超过规定限值的 20%**；[1]
   - 当照度标准值按规定提高或降低一级时，LPD 限值应**按比例提高或折减**。[1]

---

### 1.2 典型民用与工业场所照度与 LPD 标准值

#### （1）居住建筑（GB/T 50034-2024 表 5.2.1 & GB 55015-2021 表 3.3.7-1）

| 房间或场所 | 参考平面及高度 | 维持照度标准值 $E_m$（lx） | 一般显色指数 $R_a$ | LPD 强制底线限值（$\text{W/m}^2$） | 备注与局部照明要求 |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **起居室（客厅）** | 0.75 m 水平面 | 一般活动：**100** / 书写阅读：**300\*** | $\ge 80$ | **每户综合 $\le 5.0$**（GB 55015-2021 表 3.3.7-1）[1] | 带 `*` 为一般照明 + 局部照明构成的**混合照明**照度[4] |
| **卧室** | 0.75 m 水平面 | 一般活动：**75** / 床头阅读：**200\*** | $\ge 80$ | 纳入每户综合限值考核[1] | 长期停留区域需关注 $\text{SVM} \le 1.3$[2][3] |
| **餐厅** | 0.75 m 餐桌面 | **150** | $\ge 80$ | 纳入每户综合限值考核[1] | — |
| **书房** | 0.75 m 水平面 | **300**（精细读写可按 **500** 设计）[5] | $\ge 80$ | 参照居室/读写作业节能控制 | 建议设置台灯等局部照明配合 |
| **厨房** | 0.75 m 水平面 / 操作台 | 一般活动：**100** / 操作台：**300\*** | $\ge 80$ | 纳入每户综合限值考核[1] | 维护系数受油烟污染影响宜取低值（0.6）[6] |
| **卫生间** | 0.75 m 水平面 / 化妆台 | 一般活动：**100** / 化妆台：**300\*** | 一般 $\ge 80$ / 化妆台 **$\ge 90$** | 纳入每户综合限值考核[1] | 潮湿区灯具需匹配相应 IP 防护等级 |
| **走廊、楼梯间** | 地面（0.0 m） | **50** | $\ge 60$ | 公共部位宜采 LED + 自动熄灭/调光控制[7] | 通行与疏散安全 |

> 注：住宅套内 LPD 限值在 GB 55015-2021 表 3.3.7-1 中按“全装修居住建筑每户 $\le 5.0\text{ W/m}^2$”整体控制；无主灯密集射灯方案需特别复核整户总安装功率（含驱动电源损耗）。[1][8]

#### （2）办公建筑（GB/T 50034-2024 第 5.3 / 6.3 节 & GB 55015-2021 表 3.3.7-3）

| 场所名称 | 参考平面 | 维持照度 $E_m$（lx） | $U_0$ / UGR / $R_a$ | GB 55015 强制底线 LPD（$\text{W/m}^2$） | GB/T 50034-2024 收紧参考（$\text{W/m}^2$） |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **普通办公室** | 0.75 m 水平面 | **300** | $U_0 \ge 0.60$ / $\text{UGR} \le 19$ / $R_a \ge 80$ | **$\le 8.0$**（表 3.3.7-3）[1] | **$\le 7.0$**（进一步收紧现行/目标参考）[9] |
| **高档办公室、设计室** | 0.75 m 水平面 | **500** | $\text{UGR} \le 19$ / $R_a \ge 80$ | **$\le 13.5$**（表 3.3.7-3）[1] | 随高光效 LED 进一步收紧 |
| **普通会议室** | 0.75 m 水平面 | **300** | $\text{UGR} \le 19$ / $R_a \ge 80$ | **$\le 8.0$**（表 3.3.7-3）[1] | 视频会议室照度标准值宜取 **750 lx**[10] |
| **服务大厅** | 0.75 m 水平面 | **300** | $R_a \ge 80$ | **$\le 10.0$**（表 3.3.7-3）[1] | — |
| **档案室 / 资料室** | 0.75 m 水平面 | **200** | $R_a \ge 80$ | 参照表 3.3.7-3 以外公共房间及 GB/T 50034[11] | — |
| **办公室走廊 / 走道** | 地面 | **50 ～ 100**（常见 100） | $R_a \ge 60\text{～}80$ | 参照 GB/T 50034 公共通行区域[11] | 建议配感应或分时控制 |

#### （3）工业建筑——典型车间与仓库（GB/T 50034-2024 表 5.4.1 & GB 55015-2021 表 3.3.7-11）

| 场所类别 | 典型作业描述 | 维持照度 $E_m$（lx） | 质量要求 | GB 55015 强制底线 LPD（$\text{W/m}^2$） |
| :--- | :--- | :---: | :--- | :---: |
| **粗加工车间** | 粗机械加工、铸造粗加、物料搬运等 | **200** | $\text{UGR} \le 22\text{～}25$，$R_a \ge 60\text{～}80$ | **$\le 6.5$**（表 3.3.7-11）[12] |
| **一般加工车间** | 机械加工（公差 $\ge 0.1\text{ mm}$）、常规装配 | **300** | $\text{UGR} \le 22$，$R_a \ge 80$ | **$\le 10.0$**（表 3.3.7-11）[12] |
| **精密加工车间** | 机械加工（公差 $< 0.1\text{ mm}$）、仪表装配 | **500** | $\text{UGR} \le 19$，$R_a \ge 80$ | **$\le 15.0$**（表 3.3.7-11）[12] |
| **特精密装配 / 检测区** | 电子微细装配、精密检验等 | **750 ～ 1500+** | $\text{UGR} \le 19$，$R_a \ge 80$ | 结合局部照明与表 3.3.7-11 对应条文 |
| **一般件仓库（普通仓库）** | 经常有人拣选、常规仓储（0.75 m 水平面） | **100** | $U_0 \ge 0.40$，$R_a \ge 40\text{～}60$（分拣区 $\ge 80$） | **$\le 3.5$**（表 3.3.7-11 / 相关通用仓储表）[13] |
| **半成品库** | 中转库、半成品区 | **150** | $U_0 \ge 0.40$ | 按照度级差对应比例核算[1] |
| **精细件 / 贵重器材库** | 精密零件库（货架垂直面通常需 $\ge 50\text{ lx}$） | **200** | 分拣与条码核对 $R_a \ge 80$ | 按照度级差对应比例核算[1] |
| **变配电室 / 控制室** | 配电室 200 lx；控制室 300 ～ 500 lx | **200 / 300～500** | 需设应急照明 | 参照工业辅房标准 |

---

### 1.3 利用系数法（平均照度计算法）与常用工程估算参数

#### （1）核心计算公式

$$E_{av} = \frac{N \cdot \Phi \cdot U \cdot K}{A} \qquad \Longrightarrow \qquad \Phi_{\text{total}} = \frac{E_{av} \cdot A}{U \cdot K}, \qquad N = \left\lceil \frac{E_{av} \cdot A}{\Phi \cdot U \cdot K} \right\rceil$$

$$RI = \frac{L \cdot W}{(L + W) \cdot H_m}, \qquad H_m = H_{\text{安装}} - H_{\text{工作面}}$$

- $E_{av}$：工作面维持平均照度（$\text{lx}$）；工作面高度民用/办公常取 $0.75\text{ m}$，工业作业面按实际工艺（常取 $0.75\text{～}0.85\text{ m}$）。[14]
- $\Phi$：单套灯具光源总光通量（$\text{lm}$），估算时可由 $\Phi = P_{\text{单灯}} \times \eta$ 推算。[14]
- $RI$：室形指数（Room Index），表征空间几何比例对光利用效率的影响。[14]

#### （2）工程估算常用预设参数表

| 参数类别 | 分档 / 适用场景 | 推荐工程默认取值 | 依据与说明 |
| :--- | :--- | :---: | :--- |
| **维护系数 $K$** | **清洁场所**（卧室、办公室、教室、电子/仪表装配间、检验室等，年擦拭 $\ge 2$ 次） | **0.8** | GB/T 50034 表 4.1.6[6] |
| **维护系数 $K$** | **一般场所**（商店、候车室、机械加工/装配车间、体育馆等，年擦拭 $\ge 2$ 次） | **0.7** | GB/T 50034 表 4.1.6[6] |
| **维护系数 $K$** | **污染严重场所**（厨房、锻工、铸工、水泥车间等，年擦拭 $\ge 3$ 次） | **0.6** | GB/T 50034 表 4.1.6[6] |
| **利用系数 $U$** | 浅色明亮商办/教室（顶 70% / 墙 50% / 地 20% 反射比） | **0.60 ～ 0.75** | 无灯具实测配光表时的 LED 经验取值[14] |
| **利用系数 $U$** | 一般商业空间/展厅（顶 50% / 墙 30% / 地 10% 反射比） | **0.50 ～ 0.60** | 通用工程快速估算可取中间值 **0.55**[14] |
| **利用系数 $U$** | 深色环境 / 高大工业厂房（低反射比或高挂灯） | **0.30 ～ 0.45** | 光线壁面吸收与空间衰减显著[14] |
| **利用系数 $U$** | 狭长走廊 / 小房间（$RI < 1.0$） | **0.30 ～ 0.40** | 墙面遮挡与多次反射损失大[14] |
| **LED 整灯光效 $\eta$** | 普通经济型 LED（基础球泡、入门吸顶灯） | **80 ～ 100 lm/W** | 计入驱动电源损耗后的整灯出光效率[14] |
| **LED 整灯光效 $\eta$** | 主流商办 LED（优质面板灯、线型灯、筒灯） | **100 ～ 120 lm/W** | 工具默认推荐 **100 ～ 110 lm/W**[14] |
| **LED 整灯光效 $\eta$** | 高光效专业 LED（一级能效面板灯、工矿灯） | **120 ～ 150+ lm/W** | 高天棚厂房、仓储常用高光效灯具[14] |

> **工具实现校验提示**：利用系数法估算后，应同时自动计算实际 $\text{LPD} = \frac{N \cdot P_{\text{单灯}}}{A}$ 并与 GB 55015-2021 / GB/T 50034-2024 限值比对，若超限则提示提高灯具光效或优化配光；同时检查设计照度是否落入 `[标准值, 1.2 × 标准值]` 区间（严禁负偏差）。

---

## 二、强电施工核心速查表

### 2.1 中国大陆配电相序与导线绝缘颜色标准

依据 **GB/T 6995.2-2008**《电线电缆识别标志方法 第 2 部分：标准颜色》、**GB 50303-2015**《建筑电气工程施工质量验收规范》、**GB 50254-2014**《电气装置安装工程低压电器施工及验收规范》及 **GB/T 7947**（等效 IEC 60445）：[15][16][17]

| 电路类型 | 导体功能 / 相序代号 | 标准规定颜色 | 工程施工强制边界与注意事项 |
| :--- | :--- | :--- | :--- |
| **交流三相相线** | **L1（A 相 / 第一相）** | **黄色（Yellow）** | 成套配电箱、母线及支线相序一致，避免电机反转[15][16] |
| **交流三相相线** | **L2（B 相 / 第二相）** | **绿色（Green）** | — [15][16] |
| **交流三相相线** | **L3（C 相 / 第三相）** | **红色（Red）** | 单相 220V 支路火线亦常沿用红色（或对应分相色）[15] |
| **中性线（工作零线）** | **N** | **淡蓝色（Light Blue）** | 严禁与相线混用或用作 PE 线[15][16] |
| **保护接地线（地线）** | **PE** | **黄绿双色（Green-Yellow）** | **专色专用，严禁挪作相线、零线或其他用途**[15][16] |
| **保护中性导体** | **PEN** | **全长黄绿双色 + 终端淡蓝标记**，或**全长淡蓝 + 终端黄绿双色标记** | 连接处及支持件边缘两侧 10 mm 以内不应涂色[16] |
| **直流回路（参考）** | 正极（+）/ 负极（-）/ 中间线（M） | 正极 **棕色**（部分工业控制可用红色）；负极 **蓝色**；M 线 **淡蓝色** | 交直流混用控制柜内易与交流零线混淆，须辅以端子牌号（`L+`/`L-`）或热缩管标识[17] |

---

### 2.2 外壳防护等级 IP 代码定义（GB/T 4208-2017 / IEC 60529:2013）

IP 代码格式：`IP` + **第一位特征数字（0～6，防触电及固体异物）** + **第二位特征数字（0～9，防水）**；未考核位用字母 **`X`** 占位（如 `IPX5`）。[18]

| 第一位数字 | 防固体异物与接近危险部件定义 | 第二位数字 | 防止水进入的有害影响定义 |
| :---: | :--- | :---: | :--- |
| **0** | 无防护 | **0** | 无防护 |
| **1** | 防止 $\ge 50\text{ mm}$ 固体异物（防止手掌意外触及） | **1** | 垂直滴水（如凝露）无有害影响 |
| **2** | 防止 $\ge 12.5\text{ mm}$ 固体异物（防止手指或 $\le 80\text{ mm}$ 物体触及） | **2** | 外壳向任何方向倾斜 $\le 15^\circ$ 时垂直滴水无有害影响 |
| **3** | 防止 $\ge 2.5\text{ mm}$ 固体异物（工具、金属线等） | **3** | 与垂直方向成 $\le 60^\circ$ 角喷洒淋水（防雨）无有害影响 |
| **4** | 防止 $\ge 1.0\text{ mm}$ 固体异物（细小金属线、导线等） | **4** | 任何方向溅水无有害影响 |
| **5** | **防尘**：不能完全防止进尘，但进尘量不影响安全与正常运行 | **5** | **喷水**：喷嘴从任何方向喷水无有害影响 |
| **6** | **尘密**：在规定负压条件下完全无灰尘进入 | **6** | **强烈喷水**：大口径强力水枪喷水/防大浪无有害影响 |
| — | — | **7** | **短时浸水**（典型试验：顶部距水面 $\ge 0.15\text{ m}$、底部 $\ge 1\text{ m}$，持续 30 min） |
| — | — | **8** | **持续潜水**（按厂方与用户商定严酷条件，高于 IPX7） |
| — | — | **9** | **高温高压喷水**（GB/T 4208-2017 新增：$80\pm 5^\circ\text{C}$、$10000\pm 500\text{ kPa}$ 多角度高压冲洗）[18] |

**关键规范提示与常见施工选型：**
- **非完全向下兼容规则**：第二位数字 **$\le 6$ 时高等级向下兼容低等级**（如 IPX6 默认满足 IPX5 及以下）；但 **IPX7 / IPX8（浸水）与 IPX9（高温高压喷水）测试机理不同，并不天然涵盖 IPX5 / IPX6**，如需兼顾喷水与浸水必须使用多重标记（如 `IPX5/IPX7` 或 `IPX6/IPX9`）。[18]
- **常见施工速查**：干燥室内配电箱/开关常见 `IP20` / `IP30`；卫生间潮湿区/屋檐下 `IP44`；多尘车间或室外防雨 `IP54` / `IP55`；户外露天灯具/接线盒 `IP65` / `IP66`；水景/埋地短期积水 `IP67` / `IP68`。

---

### 2.3 安全特低电压（SELV）与电击效应阈值

依据 **GB 50054-2011**《低压配电设计规范》（第 2.0.14 条、第 5.3 节）、**GB/T 3805-2008**《特低电压（ELV）限值》、**GB/T 16895.21**《低压电气装置 第 4-41 部分：安全防护 电击防护》及 **GB/T 13870.1-2022**《电流对人和家畜的效应 第 1 部分：通用部分》：

| 安全维度 | 关键指标 / 规范限值 | 适用条件与工程意义 |
| :--- | :--- | :--- |
| **ELV / SELV 上限** | 交流方均根值 **$\le 50\text{ V}$**；直流无纹波 **$\le 120\text{ V}$** | 特低电压（ELV）区段通用上限（GB 50054-2011 第 2.0.14 条、GB/T 3805-2008）[19][20] |
| **免设直接接触防护阈值** | 标称电压 **$\le 25\text{ V}$ 交流** 或 **$\le 60\text{ V}$ 直流无纹波** | GB 50054-2011 第 5.3.8 条：SELV/PELV 超过此阈值仍须采取基本绝缘或外护物防护（干燥环境外特定情形除外）[19] |
| **特别危险/潮湿水下环境** | 交流 **$\le 12\text{ V}$**（极端工况甚至 **6 V**） | 锅炉/金属容器内部、人体浸水（如泳池水下照明等）导电良好场所，人体阻抗急剧下降[20] |
| **SELV 电源与隔离约束** | 须采用**安全隔离变压器**（GB 13028 等）或同等独立电源；**二次侧严禁保护接地** | 防止高压窜入或经大地引入危险电位（GB 50054-2011 第 5.3 节）[19] |
| **人体电击生理阈值** | 交流（15～150 Hz）成年男性平均摆脱阈约 **10 mA**；通用 RCD 保护上限 **30 mA** | GB/T 13870.1-2022：当持续时间超过一个心搏周期（约 0.2 s）且电流达数十毫安（如 $\ge 30\text{ mA}$）时，心室纤维性颤动风险显著增加[21] |

---

### 2.4 常见低压接地系统（TN-S / TN-C-S / TT）与接地/绝缘电阻规范值

依据 **GB 50054-2011**、**GB 50169-2016**《电气装置安装工程接地装置施工及验收规范》、**GB/T 50065-2011**《交流电气装置的接地设计规范》、**GB 50303-2015** 及 **GB 50057**：

| 系统 / 检验项目 | 核心结构与保护特征 | 规范电阻限值 | 关键施工与验收要求 |
| :--- | :--- | :---: | :--- |
| **TN-S 系统** | 电源中性点直接接地，全系统 N 线与 PE 线严格分开 | 工作/保护接地 **$\le 4\,\Omega$**（$\le 100\text{ kVA}$ 变压器可 **$\le 10\,\Omega$**）；每处重复接地 **$\le 10\,\Omega$** | 民用及现代工业主力系统；PE 线正常无工作电流，不可装开关或熔断器[22][23] |
| **TN-C-S 系统** | 进线前段 N 与 PE 合一（PEN 线），入户总箱后分开为 N 线与 PE 线 | 电源工作接地 **$\le 4\,\Omega$**（$\le 100\text{ kVA}$ 可 **$\le 10\,\Omega$**）；进户 PEN 重复接地 **$\le 10\,\Omega$** | N 线与 PE 线分开后严禁再次合并；分开点应做总等电位联结与重复接地[22][23] |
| **TT 系统** | 电源中性点接地，用电设备外露导电部分通过**独立接地极**直接接地 | 须满足间接接触防护条件 **$R_A \cdot I_a \le 50\text{ V}$**（GB 50054-2011）；工程常规控制常按 **$\le 4\,\Omega$** | 故障回路阻抗大，靠过流保护难及时切断，**必须加装剩余电流保护器（RCD）**[22][23] |
| **共用（联合）接地网** | 防雷、工作、保护及电子信息系统接地共用建筑物基础钢筋或同一接地网 | **$\le 1\,\Omega$** | 按各系统中最小阻值要求从严控制（防电位反击）[22][24] |
| **独立防雷接地** | 独立避雷针或专设防雷引下线 | 独立避雷针 **$\le 10\,\Omega$**（三类工业建筑专设引下线 **$\le 30\,\Omega$**） | 竣工验收应选在土壤较干燥季节实测[22][25] |
| **低压线路绝缘电阻** | 通电前线间及线对地绝缘测试（GB 50303-2015） | **$\ge 0.5\text{ M}\Omega$**（动力/潮湿等从严场景常要求 $\ge 1.0\text{ M}\Omega$） | 使用 **500 V 兆欧表（摇表）** 测量[24] |

---

## 三、电工与强电估算工具安全免责最佳实践

结合国内外主流电气工程计算工具（Schneider/Eaton/Fluke 及合规中文电工工具）与本仓库的**浏览器本地处理架构**（详见 [CONTEXT.md](../../CONTEXT.md)），产品界面与安全文案应遵循以下边界与结构规范：

### 3.1 四项核心设计原则

1. **防隐藏原则（显著可见性）**：禁止将免责提示仅隐藏在页脚协议链接中；应在计算结果卡片顶部或底部紧邻输出区常驻展示醒目安全提示条（Warning / Caution Alert）。
2. **定位边界清晰（估算 vs 施工图）**：明确工具仅用于“前期估算、方案比选与知识速查”，**不能替代设计院正式施工图与注册电气工程师的校审**。
3. **未建模工况透明披露**：对工具简化的物理与规范假设显式列出（如照明估算未逐点模拟灯具实测 IES 配光曲线、家具遮挡与窗光干扰；线缆/安全估算受环境温度降容、并排穿管系数、谐波电流、电机起动冲击、接地土壤季节电阻率波动等实际工况影响）。
4. **资质操作与本地隐私闭环**：
   - 强电作业属特种作业，必须由**持有有效特种作业操作证（电工证）的人员**在断电、验电、挂牌上锁前提下依据最新国家标准执行，并用经校准仪表（照度计、兆欧表、接地电阻测试仪、相序表）现场实测验收；[26]
   - 同步向用户标明“所有输入参数仅在浏览器本地运算，不上传至任何服务器”，契合本仓库的隐私边界。

### 3.2 推荐中文免责提示文案模板（可直接用于工具 UI）

#### 模板 A：紧凑提示条（适用于照明照度/速查计算结果区紧邻处）
> **安全与合规提示**：本工具计算结果与国标速查表依据现行国家标准（如 GB/T 50034-2024、GB 55015-2021、GB 50054-2011 等）整理，**仅供前期工程估算与学习参考，不作为正式施工图或验收依据**。实际工程须结合现场环境温度、敷设降容、灯具实测配光及最新规范，由**持证电工或专业电气工程师**依据施工图核定并在现场实测验收。所有数据均在浏览器本地处理，不上传服务器。

#### 模板 B：强电施工/接线/安全边界工具警示卡（适用于相序、IP、SELV 与接地工具页）
> **高压触电危险 — 操作边界声明**：
> 1. **非施工指令**：本页速查数据与计算值仅作辅助参考，严禁脱离设计院施工图及现场勘查直接用于强电接线或保护整定。
> 2. **持证与停电作业**：涉及低压及以上配电作业属于特种作业，须由**持有国家特种作业操作证（电工证）**的人员执行，严格遵守停电、验电、装设接地线与挂牌上锁规程。
> 3. **仪表实测为准**：绝缘电阻（$\ge 0.5\text{ M}\Omega$）、接地电阻（TN/TT/联合接地）、相序与漏保（RCD）动作特性须使用经检定合格的专业仪表（摇表、接地电阻仪、相序表等）现场实测合格后方可送电。

#### 模板 C：独立免责说明/弹窗详版要点清单（适用于“关于计算依据与免责声明”折叠区）
- **依据标准版本时效**：列出工具内嵌的国标编号与年份（如 `GB/T 50034-2024`、`GB 55015-2021`、`GB/T 4208-2017`、`GB 50054-2011`、`GB 50169-2016`、`GB 50303-2015`），提示如地方标准或后续国标修订更严，以最新现行有效文本为准；
- **公式透明化**：在结果旁折叠展示计算公式（如利用系数法公式与默认 $U$ / $K$ / $\eta$ 取值），方便专业人员复核审计；
- **责任界定**：工具开发者与站点不对因用户输入错误、未考虑现场特殊工况或非持证人员违规操作导致的设备损坏、火灾、触电或验收不合格承担连带责任。

---

## 四、主要参考来源（Primary & Authoritative Sources）

1. [维基文库收录全文：GB 55015-2021《建筑节能与可再生能源利用通用规范》第 3.3.7 条及表 3.3.7-1 / 3.3.7-3 / 3.3.7-11](https://zh.wikisource.org/wiki/GB_55015-2021_%E5%BB%BA%E7%AD%91%E8%8A%82%E8%83%BD%E8%88%87%E5%8F%AF%E5%86%8D%E7%94%9F%E8%83%BD%E6%BA%90%E5%88%A9%E7%94%A8%E9%80%9A%E7%94%A8%E8%A7%84%E8%8C%83) — 住宅、办公、工业车间与仓库 LPD 强制底线限值及修正原则
2. 中国国家标准 **GB/T 50034-2024《建筑照明设计标准》**（2024-08-01 实施，中国建筑工业出版社 / 国家标准信息公开平台，表 5.2.1 / 表 5.4.1 / 第 4.1.5 条 / 第 6.3 节）
3. 行业标准解读汇总（[中国建筑标准发布与 GB/T 50034-2024 修订要点解析](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEi5U-rOEebcNWdvnkfxSXIoGB3P3fA_n9G6ajMUu2IU3AaB-zox3sCzlJUY8cJvAwmpAqaUuEHlWQ5bRgdvTLB_fFmtAg7cqf6nnthgXumb8o9Vv3_opanIn8YMsOYqsI=)）— 正偏差上限 +20%、禁止负偏差及 SVM 频闪可视度要求
4. 居住建筑表 5.2.1 与混合照明注解（[GB/T 50034-2024 居住建筑照明标准值梳理](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEAu7ljebImBpT-M4Nz9-N2aD8ntnGU8SMuGeB1vxMpeM73Uff9YCdBLg6xECxoAOYaBDoK0lmG7SWGbutktbPSstlR9YH5gH7ceCcXRc0yypJNX5d9XsM5GfNNoF3Y_un4O3ZvpA==)）
5. 办公与书房照明指标核验（[GB/T 50034-2024 办公室与会议室照度对照](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGl2sHsSd2sV35cWhqcR1Y_0BX_UaESpwFNfOa012o6E908QmATL1camivKOqhBS13Ev4CTfm3rK6-wKkYuMt-1-Q24KqRliLzgN7cdLkfUQwFtx5EZHeZNosvgCgvCPGa5)）
6. 维护系数表 4.1.6 原文参数（[中国建筑科学研究院相关照明标准表 4.1.6 维护系数](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEwbxOiYjSD2K38ZdANwL-HYvqyyeBI_jFiU2r9m5viHyNvRbjfsPYotSwW5z7IeTj6asVjjwCinkUQfGkuoKUkSCgz1txK4-GgzFZcvX0X5LMAsshrqlQiD3GfDbWrCjoNebN8SrjfBSqOQLQJduQGs52VTfhhzsxkmGjqFrCW)）
7. 公共部位及节能控制要点（[GB/T 50034 公共走廊与楼梯间节能控制](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEy4R-Bc-BRj3MzcNMrRmzAUmtHeU7L7Op2jyef9XK2NmLzhPTdetYMhyQYFN5meuSRut-A1bsUlgJKf0wGBRj8xE_RjMUZkgLkOuidjCY5h_S-UYehHkhK3IcoEqnycZ7AwyuhcljUIR19HhKh7gs7UWtpQFA=)）
8. 住宅无主灯及 LPD 核算口径（[GB/T 50034-2024 住宅套内 LPD 计算口径说明](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGBk-OKbYsWNIDAamzPsEoJovI9giJaGFkw365IkecAvqXiSgK24KOvEyzaXG7kbFOUHTQmyjBMm_VYWnaYeLGRt3_rddq-hrvoHK6Y8GuYsOPr4bAK7cXsVp2GpkRDy7wZE10ZPQ==)）
9. 普通办公室 LPD 现行收紧参考（[GB/T 50034-2024 办公照明功率密度 7.0 W/m² 对比解析](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF9jlJIv5T4kvYrMdhQW3tWHPFi0VAKPIehDbPdTt15WS_XavesjBbZLfhJmAkxMlcTMNuR64rWRCZe6eIsN0ACWYRJmaci2UErTDYawmgMOwo9uRel0uQStU3r69IYTBbv-mPZ7VT3qI4nNjDzR2a9x8pvgw==)）
10. 办公会议及视频会议照度（[GB/T 50034 办公及会议场所照度分类](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGMHNZw2C2VcyIZzx-2Aj26eTY7tXfR5WRG04ZVFFCXEj-3YeYECK2fAl588hGrP6Ock2rDBeGAyrGumsXD22Z0SWLqklSBJouqNlehXr0DhttO0Sp9rdF1hRSPqnSlvFohBNT-AGIt9DnW_BTgkwXAmB09)）
11. 档案室等未在 GB 55015 表 3.3.7-3 列出的场所照度补充（[办公建筑档案室 200 lx 参考标准](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFcLKxL5Yg9rSOECBYAcPHSbmeiQs3AZGtA9vKrcui-Ns7AZQ6Efmqkn72sfuynGaWc-W_A48WfAR538K5ZsTBLk9TB2FF56_13FmaRDbXzIORNBZslIwe5NHveTHFX3PhHk-BbCNjiwN-QTg2T_zi4_kYB24Sj0Nc=)）
12. 工业车间照度与 LPD 表格数据（[GB 55015-2021 表 3.3.7-11 机电工业粗/一般/精密加工](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFI-F1e2HZTgF8n6FikNdMiH_K_UBJIx3p39fhtwakSNuvly629f7T8dy0s3n17BxuZZ9Y9Fqr3iq-MxPNL6I9c9fjw-ER0ZJbSlZM1UpFoiCKT9WsgCN-RwG5V7ZVruIeQBYYUVOLYp9u9mtrO0mVS8Y7N0o5fNBH0KUUWM3cFjFnlbzySK2VerJ1vchybPyQT_TAARBItgTKCmQBCVrWhzZcM_F6PYt53t_pKVRg1d2-9PAHQ35rZ1hevcuOuIDOPkh3-f849wwJX_VVfMMdKmPnO9rsOxUpuTRGRbqiKYHYlgwB4P4Xj2uTsqHqbg4IXkDe-)）
13. 仓库照度与一般件库 LPD 限值（[GB 55015-2021 一般件库 100 lx / 3.5 W/m²](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHH3ah_Jlu6kIHxdjKQVsnFQFahO5vd6V0YTj716e0UrV7ynHPtK8lDsjSsyvRpJlshnQZk2XzISfyzfiOjdU5-yJJ8YFZf9tufRzeD3h1xUFM_Wchvi_GEIi5RuoQyrpUDD-dS0AGEVbBKBebezd8xX5FRcZTLVoE36ZUEQ9WqXUAMZVwMHzFmPFf6hrVwv2X3RSxatHdjzba0DslcBjywAA2jPOGdIbQ-cWCX4fxFWCduonTOmR3j-2lisdJ3JuoORyngke9LJZYkn70bVgc4jiMHZBT-0SiAnhGGFPOGzIjQvvUglpEIwYSG6NfexvUXu9Yd)）
14. 利用系数法工程计算公式、室形指数与 LED 光效参考（[利用系数法计算原理及室形指数实例](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF_uCw8--gesSu-4ulblPzPOKegBA7CsEbODsMVRaq_1pxRD36UBuwA484ZKZYOLEOFtcEznZpaSJtY22dj_DmOJTh8gvvYZsV0axTq6dQJ-knmknEDEsEJXk5_M6dvoAZHvSGmYXhD34X6uPCpCNseCQ==)）
15. 中国国家标准 **GB/T 6995.2-2008**《电线电缆识别标志方法 第 2 部分：标准颜色》（国家标准化管理委员会公开信息：[全国标准信息公共服务平台](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEIE58pqn3couc863PQV0VegrwJ7DHdJyGWEfWXzTB02f4ccpaKHBhEMi1OgzK7aEhyjXxWyBwI1ovO6jIVL0sPDmatmmnF681W0p4NmrgQnjTW7QNnn2DNT7wRe_x2B3voxEtNBrq2MoWcxPj6dcRYFaek6ZJiC7vy1ovnZrrmQoOUSa6iDCiHbxY=)）
16. **GB 50303-2015**《建筑电气工程施工质量验收规范》及 **GB 50254-2014** 导线与 PEN 线色标要求（[标准条文摘录](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFojskXPvQMilcxmYeKdneMyDixA_gqybN-qP7TsPUaNYPI09iStFYeKHfHb1twnr3zTGNPULepzLxApPDt0YFdXhkYrRWPMhhXMP-aCYKfSqiFhMXFpscUiXiool3j257cqSSJlc3p38JXd3JGb77P259aNW8ltOMtlgGPeU6oZx18PqSSL4b-UXiRpvHsBtONULErks_ytahWyMfEcarTvWIxRpjbUbyYwWbdfbPrcXGQ1G4zXGo_ZOI9ailUUT1S29aSgD8gnzuhguDLNwDlWepXg7LDjtsAgbXTkarQ2uECmNtPWP3SmjyQCRfSd52u)）
17. **GB/T 7947** 导体颜色标识（含直流正负极与交流对比：[全国标准信息公共服务平台](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFtdWX8_zxzNLQJt4TMveGRys58ie5K-8ZtLjObwza4PFLfBNtL3OkNvuGDTuPM4MRx8yl2OuqMj19RkEZMvWgfjvSxAvw7TnoUOBe2GGBoFTryeLjIaXY1WFzE8-pLX826H6TeMqvbVFdzAEP7CO8MvPbGq20gmzYDsZxVLoQe76hmR0HDhi7wajg=)）
18. 中国国家标准 **GB/T 4208-2017**《外壳防护等级（IP 代码）》（等同 IEC 60529:2013，[陕西省市场监管/标准解读及 0-9 分级定义](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG_wPKXyBHsogMoV7Pl60ZdBCc_b_pM3H24NyqoDsZec8sm4XqCCHryG8gqfxb3Oca95aDDt_NSpCfmuBUWt7aNz9fj8X3SOAUbtRGR2tQCrgn3aauvquvpc0KFFrWgzUroSbrPKU-A4W584_eSRjT8RJ12zdwambCiTw4eme_hOWy4VD_68oN_hN_tnEKikd2koq0=)）
19. 中国国家标准 **GB 50054-2011**《低压配电设计规范》第 2.0.14 条及第 5 章电击防护条文（[GB 50054-2011 条文解读](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHFxxKRmBLJq_VRQzq0lxjG_gDll0ZOTm8HrcbJaY_XI93cM3EQHde9OgWq-DjKyvq8g6zJo96IjbdLG2WvwN4we3Y3-tP4YmhQg95uloTVgJCHUErJJAjIwu7vWhU=)）
20. 中国国家标准 **GB/T 3805-2008**《特低电压（ELV）限值》与 **GB/T 16895.21**（[标准限值及特殊潮湿场所解析](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHzBVavywX-2EIXqevmcXW8PzEUZVcbYTq17uTSmo9t0icMZG9jX4CL3R3y0h9pnXVQ2ZW6hFPnXFbM1PrRco8E2EiTmij28fZxXqq6EeyG-BQULnSCAEwqEeeKHnMi8Uk=)）
21. 中国国家标准 **GB/T 13870.1-2022**《电流对人和家畜的效应 第 1 部分：通用部分》（等同 IEC 60479-1:2018，[全国标准信息公共服务平台](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHPs3cHjT3Zv359LDfjMUBRwb25dVY1G6VBn5LgKtQWeyMy5gCbiSQkHGGSwfTwUC81cUlh0d7cEll3bF8frEUy8MQZWyr2vUGMkwuTCoojgL7aMYb8s68752lu1ts-SfRHlwjWnJ_AllJXzzoMvx2Rp-oWGjZjd3OSsSoOxK_GwTWs0XXARc6JCGU=)）
22. **GB 50169-2016**《电气装置安装工程接地装置施工及验收规范》与 **GB/T 50065-2011** 接地电阻分档汇总（[工程接地电阻限值解析](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHyZpIGJToDxE-U8Gv4apXVEUwk4Sr1iKjhuRlXu5bfTbh6ORk8ukEuWB9GMSlqmkQvKMr1Mj8zHnWDU-tHSj0HPBYXODU3_ihKRT_SmZ-aCNsR5taw4_H6XploDk0TaCh1w90XXh03tYJZpTCxe4Y7YKDEPuBnXwajzoZFHw==)）
23. TT 系统故障防护公式 $R_A \cdot I_a \le 50\text{ V}$ 及 RCD 强制配用说明（[GB 50054-2011 间接接触防护解读](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGZ48seZaqfkxYY6wCbTLfM2X7YISu7AbwMAQXB3HI_sAqH7zH_43qYgTuwgV0yoVIg2YlWI9_iW8sqoBloCXtOWq-40MzZ2N2dbJ1OCuY4bPv9EhSsJqY4xikaCV16PQOGlkBfMRm0llvKk7yYYRyWb_108nHYyN-wIcelcAeFftVcPDoyfgG4gfPPb34w0AVjFjgSatwn2u8bI_cooKUcbHRBfx-tk7lesFuZrwMJ7sxcYAd77hHKTCgAImKsRPluK7BU8FhPhpDBlF6tgGQJnXU4pZdA0pqdStf_-sjbfzJjt6EuZdSPYPLEnOY=)）
24. **GB 50303-2015** 绝缘电阻测试（$\ge 0.5\text{ M}\Omega$，500 V 兆欧表）与联合接地（$\le 1\,\Omega$）验收要点（[建筑电气交接试验规范参考](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEX4urt1rbMmO4LJY3IwYl5f49BsqguThYnZreHWkz4JXDNdHf4Tp_lnBup2U0dSLmauHCcUjEStFODxYEA8y2vQ5zeo9nbz7S_ABF9QxG8M6De-o2Jj1wZPl3Gbi-jNFX5HDG-MGjvh6rzfOLZ0j4do5BJ7O-mnanh_-qHcw==)）
25. 在线电气计算工具免责声明与责任边界最佳实践（[Electrical Calculator Disclaimer Best Practices](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGzjcZ7yVV2IIgfN19FeP-MXoGEMrgsFViiIM8dHi1fE3VOZLaZ9vyn9tm6JTxMTC3Ec3l0B3oD8AXENWeyBVt1HWN_zMy-rG8177PgHI7a5-D-) & [IEC/NEC 工程估算免责要点](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGudgxBiaGLbug7Z6qkozqvhdLGahuClbbnSFkolDro7NYXg57IGLXIdgmLmAqy-m-pLcxTVhQ3pmbtupWOXl5FdGxls9e2LsuDdgNG4cFFCrQvaDYAWEZtcTW5Yw==)）
26. 国家强电特种作业持证上岗与施工用电规范要求（[上海市应急/住建特种作业及 GB 50194 合规说明](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGPyDQBlFBGSfKqX-XEk7IYg--jRErohCeSGiTVCDB15kJg0EeLxhaWVzXVu1IakfjMReloB5aluTXofw9bR-fJRbjdfRoa8-EFONBo1aXkzPu5r5A_yo-uz6yWlP8UfGqLgdHimeR-K-vxXGQeQh_4csaq6S0bYMz0pXKuj0GGNmZtyas4B0Oi9Y6RAQSBW0ZaYgRHUqjpg90fjQ==)）
