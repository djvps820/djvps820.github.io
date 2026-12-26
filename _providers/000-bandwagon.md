---
name: "BandwagonHost（搬瓦工）"
provider_id: "bandwagon"
permalink: /idc/bandwagon.html
description: "BandwagonHost（搬瓦工）海外 KVM VPS 产品档案，整理美国洛杉矶、纽约、加拿大温哥华、香港、日本大阪与东京、荷兰阿姆斯特丹、新加坡及阿联酋迪拜等机房，涵盖 CN2 GIA、E-Commerce、SLA、Ultra 和普通网络套餐。"
regions: ["美国", "加拿大", "香港", "日本", "荷兰", "新加坡", "阿联酋"]
categories: ["KVM VPS", "CN2 GIA", "E-Commerce VPS", "Ultra VPS", "SLA VPS", "海外云服务器", "多机房迁移"]
updated: "2026-12-26"
plans:
  - "Canada Vancouver CABC_6 CN2 GIA E-Commerce"
  - "Hong Kong HK_8 CN2 GIA Ultra"
  - "Dubai UAE VPS"
  - "Osaka JPOS_6 CN2 GIA Ultra"
  - "Osaka JPOS_1 SoftBank E-Commerce"
  - "Tokyo JPTY_8 CN2 GIA Ultra"
  - "Amsterdam EUNL_1 China connectivity E-Commerce"
  - "Singapore SG_8 CN2 GIA Ultra"
  - "Los Angeles USCA_5 E-Commerce SLA"
  - "Los Angeles USCA_6 CN2 GIA E-Commerce"
  - "Los Angeles USCA_9 CN2 GIA E-Commerce"
  - "New York USNY_8 CN2 GIA E-Commerce"

tests:
  - "Vancouver CABC_6 SPECIAL 20G KVM PROMO V5，2025-05-06"
  - "Hong Kong HK_8 SPECIAL 40G KVM PROMO V5，2026-08-17"
  - "Dubai THE PLAN V1，2024-08-19"
  - "Osaka JPOS_6 SPECIAL 40G KVM PROMO V5，2025-10-15"
  - "Osaka JPOS_1 SPECIAL 20G KVM PROMO V5，2026-05-07"
  - "Tokyo JPTY_1 CN2 GIA E-Commerce，2026-08-19"
  - "Amsterdam EUNL_1 The Amsterdam Plan，2025-07-30"
  - "Singapore SG_8 SPECIAL 40G KVM PROMO V5，2026-05-30"
  - "Los Angeles USCA_5 E-Commerce SLA 20G，2026-08-01"
  - "Los Angeles USCA_6 SPECIAL 40G KVM PROMO V5，2026-03-30"
  - "Los Angeles USCA_9 SPECIAL 20G KVM PROMO V5，2026-10-20"
  - "New York USNY_8 SPECIAL 20G KVM PROMO V5，2026-06-10"
---
BandwagonHost（搬瓦工）是一家以 KVM VPS 为主的海外服务器服务商，常见产品包括 Basic、E-Commerce、E-Commerce+SLA 和 Ultra 等系列。它的产品特点并不是所有机房都采用同一条回国线路：不同套餐等级、数据中心编号和所在城市会影响上游网络、端口带宽及月流量。因此，查看搬瓦工 VPS 时，不能只看“CN2 GIA”或“香港、日本”等名称，最好把机房代码与套餐系列一起确认。

洛杉矶 DC5 另有 E-Commerce+SLA 产品，不能将其服务等级协议理解为所有搬瓦工套餐都包含。

## 产品目录与机房导航 {#product-directory}

- **加拿大**：[温哥华 CABC_6 CN2 GIA](#vancouver)
- **香港**：[HK_8 CN2 GIA Ultra](#hongkong)
- **阿联酋**：[迪拜 VPS](#dubai)
- **日本**：[大阪 JPOS_6 CN2 GIA](#osaka-cn2gia)、[大阪 JPOS_1 SoftBank](#osaka-softbank)、[东京 JPTY_1](#tokyo)
- **荷兰**：[阿姆斯特丹 EUNL_1](#amsterdam)
- **新加坡**：[SG_8 CN2 GIA](#singapore)
- **购买与线路分析**：[产品系列区别](#plan-types)、[CN2 GIA 与三网回程](#network-explained)、[硬件与流量](#hardware-transfer)、[选购建议](#selection)、[购买前检查](#checklist)

## 加拿大温哥华 VPS：CABC_6 CN2 GIA {#canada}

### 温哥华 CN2 GIA E-Commerce {#vancouver}

温哥华节点位于加拿大，机房代码为 CABC_6。该节点的产品资料列出 CN2 GIA、移动 CMIN2 和联通精品网络方向，适合加拿大本地、北美西岸及有中国大陆访问需求的业务。与洛杉矶节点相比，温哥华的地理位置更靠近加拿大西部，但实际跨境访问仍要看运营商路由和晚高峰表现。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| SPECIAL 20G KVM PROMO V5 | 2核 | 1 GB | 20 GB | 1 TB | 2.5 Gbps |
| SPECIAL 40G KVM PROMO V5 | 3核 | 2 GB | 40 GB | 2 TB | 2.5 Gbps |
| SPECIAL 80G KVM PROMO V5 | 4核 | 3 GB | 80 GB | 3 TB | 2.5 Gbps |
| SPECIAL 160G KVM PROMO V5 | 6核 | 5 GB | 160 GB | 5 TB | 5 Gbps |
| SPECIAL 320G KVM PROMO V5 | 8核 | 8 GB | 320 GB | 8 TB | 5 Gbps |
| SPECIAL 640G KVM PROMO V5 | 10核 | 10 GB | 640 GB | 10 TB | 10 Gbps |
| SPECIAL 1280G KVM PROMO V5 | 12核 | 12 GB | 1280 GB | 12 TB | 10 Gbps |

**历史网络测试**

- 参测型号：SPECIAL 20G KVM PROMO V5。
- 历史评级：E3（良好）。
- IPv4 去程/回程：电信 CN2/CN2、移动 CMIN2/CN2、联通 9929/CN2。
- 2025 年 5 月的记录认为，该节点虽然去程存在绕行美国的情况，但在当时测试过的加拿大产品中线路表现较好。

这组数据只对应历史参测机器。若主要用户在加拿大本地，应同时测试加拿大本地运营商互联；如果主要面向中国大陆，则还要分别观察电信、移动和联通的双向路径。

## 香港 VPS：HK_8 CN2 GIA Ultra {#hongkong}

香港 HK_8 是搬瓦工面向亚洲用户的高阶机房之一，产品系列为 Ultra，主打中国方向网络连接。香港节点与普通美国 E-Commerce 产品在定价和流量上差异明显，入门规格并不意味着拥有很大的月流量额度，适合对机房位置和线路质量有明确要求、但流量需求可控的业务。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| SPECIAL 40G KVM PROMO V5 | 2核 | 2 GB | 40 GB | 500 GB | 1 Gbps |
| SPECIAL 80G KVM PROMO V5 | 4核 | 4 GB | 80 GB | 1 TB | 1 Gbps |
| SPECIAL 160G KVM PROMO V5 | 6核 | 8 GB | 160 GB | 2 TB | 1 Gbps |
| SPECIAL 320G KVM PROMO V5 | 8核 | 16 GB | 320 GB | 4 TB | 1 Gbps |
| SPECIAL 640G KVM PROMO V5 | 10核 | 32 GB | 640 GB | 6 TB | 1 Gbps |
| SPECIAL 1280G KVM PROMO V5 | 12核 | 65 GB | 1280 GB | 8 TB | 1 Gbps |

**历史网络测试**

- 参测型号：SPECIAL 40G KVM PROMO V5。
- 历史评级：E3（良好）。
- IPv4 去程/回程：电信 CN2/CN2、移动 CMI/CN2、联通 4837/CN2。
- IPv6 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- 2026 年 8 月更新记录提到，硬件已从旧款 E5 平台升级，CPU 性能改善，但磁盘 I/O 仍有一定限制；网络上游与路由没有明显变化，不过当时的线路质量较早期有所回落。

对建站或 API 服务来说，还应核算月流量是否足够，以及晚高峰访问是否稳定。

## 阿联酋迪拜 VPS {#dubai}

迪拜节点适合中东地区网站、当地业务系统和面向海湾国家的应用部署。它的主要价值在于区域位置，而不是中国大陆访问优化。历史产品资料列出 THE PLAN V1 系列，配置从 20G 到 1280G，端口为 1 Gbps。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| DUBAI 20G VPS | 2核 | 1 GB | 20 GB | 500 GB | 1 Gbps |
| DUBAI 40G VPS | 3核 | 2 GB | 40 GB | 1 TB | 1 Gbps |
| DUBAI 80G VPS | 4核 | 4 GB | 80 GB | 2 TB | 1 Gbps |
| DUBAI 160G VPS | 6核 | 8 GB | 160 GB | 3 TB | 1 Gbps |
| DUBAI 320G VPS | 8核 | 16 GB | 320 GB | 4 TB | 1 Gbps |
| DUBAI 640G VPS | 10核 | 32 GB | 640 GB | 5 TB | 1 Gbps |
| DUBAI 1280G VPS | 12核 | 64 GB | 1280 GB | 6 TB | 1 Gbps |

历史参测型号为 THE PLAN V1，记录评级 E4（尚可），IPv4 去回程分别记录为电信 163/163、移动 CMI/CMI、联通 4837/4837。现有资料中的测试日期为 2024 年 8 月，时间较早，不能据此判断当前线路质量。若面向中东用户部署，应使用当地网络进行延迟、丢包和下载测试。

## 日本 VPS：大阪与东京机房 {#japan}

### 大阪 JPOS_6：CN2 GIA Ultra {#osaka-cn2gia}

JPOS_6 位于大阪 Equinix OS1，属于 Ultra 产品系列。该节点面向需要日本机房和中国方向网络连接的用户，套餐端口为 1.5 Gbps，流量额度比多数 E-Commerce 机房更低。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| SPECIAL 40G KVM PROMO V5 | 2核 | 2 GB | 40 GB | 500 GB | 1.5 Gbps |
| SPECIAL 80G KVM PROMO V5 | 4核 | 4 GB | 80 GB | 1 TB | 1.5 Gbps |
| SPECIAL 160G KVM PROMO V5 | 6核 | 8 GB | 160 GB | 2 TB | 1.5 Gbps |
| SPECIAL 320G KVM PROMO V5 | 8核 | 16 GB | 320 GB | 4 TB | 1.5 Gbps |
| SPECIAL 640G KVM PROMO V5 | 10核 | 32 GB | 640 GB | 6 TB | 1.5 Gbps |
| SPECIAL 1280G KVM PROMO V5 | 12核 | 65 GB | 1280 GB | 8 TB | 1.5 Gbps |

参测型号为 SPECIAL 40G KVM PROMO V5，历史评级 E6（较差）。IPv4 去程/回程记录为电信 CN2/CN2、移动 CMI/CN2、联通 4837/CN2。历史反馈曾提到晚高峰访问阻断、间歇性失联和移动去程体验不理想；早期测试的速度表现较好，但后续问题导致评级下调。对 SSH 远程管理、网站后台和持续连接要求高的业务，不应只因三网回程标注 CN2 就忽略稳定性。

### 大阪 JPOS_1：SoftBank 网络 E-Commerce {#osaka-softbank}

JPOS_1 同样位于大阪 Equinix OS1，但属于 E-Commerce 系列，线路定位与 JPOS_6 不同。它主要体现 SoftBank 互联路径，不应与 CN2 GIA Ultra 当作同一款产品。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| SPECIAL 20G KVM PROMO V5 | 2核 | 1 GB | 20 GB | 1 TB | 2.5 Gbps |
| SPECIAL 40G KVM PROMO V5 | 3核 | 2 GB | 40 GB | 2 TB | 2.5 Gbps |
| SPECIAL 80G KVM PROMO V5 | 4核 | 3 GB | 80 GB | 3 TB | 2.5 Gbps |
| SPECIAL 160G KVM PROMO V5 | 6核 | 5 GB | 160 GB | 5 TB | 5 Gbps |
| SPECIAL 320G KVM PROMO V5 | 8核 | 8 GB | 320 GB | 8 TB | 5 Gbps |
| SPECIAL 640G KVM PROMO V5 | 10核 | 10 GB | 640 GB | 10 TB | 10 Gbps |
| SPECIAL 1280G KVM PROMO V5 | 12核 | 12 GB | 1280 GB | 12 TB | 10 Gbps |

参测型号为 SPECIAL 20G KVM PROMO V5，历史评级 E4+（尚可）。IPv4 去程/回程为电信 163/SoftBank、移动 CMI/SoftBank、联通 4837/SoftBank；IPv6 去回程分别为电信 163/163、移动 CMI/CMI、联通 4837/4837。2026 年 5 月的更新提到硬件升级至 AMD EPYC Genoa，性能较早期 E5 平台有明显提升；但旧记录也提醒高峰时段可能出现丢包和速度下降。

### 东京 JPTY_1：Tokyo CN2 GIA E-Commerce {#tokyo}

东京产品资料中的型号名称包含 CN2 GIA E-Commerce，但历史路由并非简单的三网 CN2。参测型号为 SPECIAL 20G KVM PROMO V5 CN2 GIA E-Commerce，记录评级 E4+（尚可）。IPv4 去程/回程记录为电信 CTG/CMI、移动 CMI/CMI、联通 9929/CMI。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| SPECIAL 20G KVM PROMO V5 | 2核 | 1 GB | 20 GB | 1 TB | 2.5 Gbps |
| SPECIAL 40G KVM PROMO V5 | 3核 | 2 GB | 40 GB | 2 TB | 2.5 Gbps |
| SPECIAL 80G KVM PROMO V5 | 4核 | 4 GB | 80 GB | 3 TB | 2.5 Gbps |
| SPECIAL 160G KVM PROMO V5 | 6核 | 8 GB | 160 GB | 5 TB | 5 Gbps |
| SPECIAL 320G KVM PROMO V5 | 8核 | 16 GB | 320 GB | 8 TB | 5 Gbps |
| SPECIAL 640G KVM PROMO V5 | 10核 | 32 GB | 640 GB | 10 TB | 10 Gbps |
| SPECIAL 1280G KVM PROMO V5 | 12核 | 64 GB | 1000 GB | 12 TB | 10 Gbps |
| SPECIAL 1280G HIBW 15T | 12核 | 64 GB | 1000 GB | 15 TB | 10 Gbps |
| SPECIAL 1280G HIBW 20T | 12核 | 64 GB | 1000 GB | 20 TB | 10 Gbps |

2026 年 8 月的历史更新认为该节点硬件表现不错，非高峰网络速度较好，但三网 CMI 路由的晚高峰情况仍需要观察。选择东京节点时，应以实际访问网络为准，尤其要分开测试电信、移动和联通，不要只凭产品名称中的 CN2 GIA 判断三网效果。

## 荷兰阿姆斯特丹 VPS：EUNL_1 {#netherlands}

### Amsterdam DC1 中国方向网络 {#amsterdam}

阿姆斯特丹 EUNL_1 的产品定位是欧洲节点与中国方向网络连接结合，历史资料中记录电信 CN2/CTGNet 方向，并列有移动、联通精品网络接入规划。该节点适合欧洲本地用户，以及需要从欧洲连接中国大陆的跨境业务。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| SPECIAL 20G KVM PROMO V5 | 2核 | 1 GB | 20 GB | 1 TB | 2.5 Gbps |
| SPECIAL 40G KVM PROMO V5 | 3核 | 2 GB | 40 GB | 2 TB | 2.5 Gbps |
| SPECIAL 80G KVM PROMO V5 | 4核 | 3 GB | 80 GB | 3 TB | 2.5 Gbps |
| SPECIAL 160G KVM PROMO V5 | 6核 | 5 GB | 160 GB | 5 TB | 5 Gbps |
| SPECIAL 320G KVM PROMO V5 | 8核 | 8 GB | 320 GB | 8 TB | 5 Gbps |
| SPECIAL 640G KVM PROMO V5 | 10核 | 10 GB | 640 GB | 10 TB | 10 Gbps |
| SPECIAL 1280G KVM PROMO V5 | 12核 | 12 GB | 1280 GB | 12 TB | 10 Gbps |

参测型号 The Amsterdam Plan，历史评级 E3（良好）。IPv4 去程/回程为电信 CN2/CN2、移动 CMI/9929、联通 4837/9929。2025 年 7 月记录指出移动和联通路由有过调整；早期测试曾显示三网 CN2 回程，但后续移动、联通的路径并不完全相同。欧洲节点的跨境体验应结合具体运营商判断。

## 新加坡 VPS：SG_8 CN2 GIA Ultra {#singapore}

新加坡 SG_8 位于 Equinix SG1，属于 Ultra 系列。该节点主要面向东南亚及中国方向访问需求，套餐起步配置为 2 核、2 GB 内存、40 GB 存储，端口为 1.5 Gbps，流量从 500 GB 双向起。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| SPECIAL 40G KVM PROMO V5 | 2核 | 2 GB | 40 GB | 500 GB | 1.5 Gbps |
| SPECIAL 80G KVM PROMO V5 | 4核 | 4 GB | 80 GB | 1 TB | 1.5 Gbps |
| SPECIAL 160G KVM PROMO V5 | 6核 | 8 GB | 160 GB | 2 TB | 2.5 Gbps |
| SPECIAL 320G KVM PROMO V5 | 8核 | 16 GB | 320 GB | 4 TB | 2.5 Gbps |
| SPECIAL 640G KVM PROMO V5 | 10核 | 32 GB | 640 GB | 6 TB | 5 Gbps |
| SPECIAL 1280G KVM PROMO V5 | 12核 | 64 GB | 1000 GB | 8 TB | 5 Gbps |

参测型号为 SPECIAL 40G KVM PROMO V5 CN2 GIA，历史评级 E3（良好）。IPv4 去程/回程记录为电信 CN2/CN2、移动 CMI/CMIN2、联通 4837/9929。2026 年 5 月更新指出三网回程各自采用精品网络，但移动和联通去程仍有主干线路路径。新加坡节点对东南亚本地业务有地理优势；如果主要服务中国大陆用户，仍要按运营商进行晚高峰测试。

## 美国 VPS：洛杉矶与纽约 {#united-states}

### 洛杉矶 DC5：E-Commerce+SLA {#la-dc5}

USCA_5 是搬瓦工资料中明确标注 SLA 的洛杉矶节点，产品采用 E-Commerce+SLA 系列。其与普通 DC6、DC9 的主要区别不只是线路，还包括 SLA 条款与机房基础设施说明。历史产品资料列出 99.99% 服务可用性承诺，但该承诺只对应满足条件的 USCA_5 产品，不能扩展到其他机房或普通 VPS。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| ECOMMERCE SLA 20G | 2核 | 1 GB | 20 GB | 1 TB | 2.5 Gbps |
| ECOMMERCE SLA 40G | 3核 | 2 GB | 40 GB | 2 TB | 2.5 Gbps |
| ECOMMERCE SLA 80G | 4核 | 4 GB | 80 GB | 3 TB | 2.5 Gbps |
| ECOMMERCE SLA 160G | 6核 | 8 GB | 160 GB | 5 TB | 5 Gbps |
| ECOMMERCE SLA 320G | 8核 | 16 GB | 320 GB | 8 TB | 5 Gbps |
| ECOMMERCE SLA 640G | 10核 | 32 GB | 640 GB | 10 TB | 10 Gbps |
| ECOMMERCE SLA 1280G | 12核 | 64 GB | 1000 GB | 12 TB | 10 Gbps |
| ECOMMERCE SLA 1280G HIBW 15T | 12核 | 64 GB | 1000 GB | 15 TB | 10 Gbps |
| ECOMMERCE SLA 1280G HIBW 20T | 12核 | 64 GB | 1000 GB | 20 TB | 10 Gbps |

参测型号为 ECOMMERCE SLA 20G，历史评级 E2（优秀）。IPv4 去程/回程为电信 CN2/CN2、移动 CMIN2/CMIN2、联通 9929/CN2。2026 年 8 月的测试记录对硬件和网络速率评价较好，测试环境中单线程传输表现突出；但测试结果不等于每个地区、每个时段都能获得相同速度。若业务依赖 SLA，应在确认订单时核对适用产品、赔付范围、统计口径和申请条件。

### 洛杉矶 DC6：CN2 GIA E-Commerce {#la-dc6}

USCA_6 位于 Digital Realty LAX10，是洛杉矶 CN2 GIA E-Commerce 系列之一。该机房历史资料显示电信 CN2 GIA、移动 CMIN2 和联通精品网络接入。产品从 20G 到 1280G，端口由 2.5 Gbps 逐步提升至 10 Gbps。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| SPECIAL 20G KVM PROMO V5 | 2核 | 1 GB | 20 GB | 1 TB | 2.5 Gbps |
| SPECIAL 40G KVM PROMO V5 | 3核 | 2 GB | 40 GB | 2 TB | 2.5 Gbps |
| SPECIAL 80G KVM PROMO V5 | 4核 | 3 GB | 80 GB | 3 TB | 2.5 Gbps |
| SPECIAL 160G KVM PROMO V5 | 6核 | 5 GB | 160 GB | 5 TB | 5 Gbps |
| SPECIAL 320G KVM PROMO V5 | 8核 | 8 GB | 320 GB | 8 TB | 5 Gbps |
| SPECIAL 640G KVM PROMO V5 | 10核 | 10 GB | 640 GB | 10 TB | 10 Gbps |
| SPECIAL 1280G KVM PROMO V5 | 12核 | 12 GB | 1280 GB | 12 TB | 10 Gbps |

参测型号为 SPECIAL 40G KVM PROMO V5，历史评级 E3（良好）。IPv4 去程/回程记录为电信 CN2/CN2、移动 CMIN2/CMIN2、联通 9929/CN2；IPv6 为电信 163/163、移动 CMI/CMI、联通 4837/4837。2026 年 3 月的记录指出移动和联通去程已经调整为各自精品网络。较早测试中还出现过移动接入 CMIN2、联通回程 CN2 的阶段，说明路由会随时间调整。

### 洛杉矶 DC9：CN2 GIA E-Commerce {#la-dc9}

USCA_9 位于 CoreSite LA2，也是搬瓦工较受关注的洛杉矶 CN2 GIA 节点。产品配置与 DC6 大体接近，适合需要美国西岸机房、较大端口和中国方向网络连接的业务。DC6 与 DC9 虽然同属洛杉矶 CN2 GIA 产品，但机房编号不同，不能默认路由和硬件表现完全一致。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| SPECIAL 20G KVM PROMO V5 | 2核 | 1 GB | 20 GB | 1 TB | 2.5 Gbps |
| SPECIAL 40G KVM PROMO V5 | 3核 | 2 GB | 40 GB | 2 TB | 2.5 Gbps |
| SPECIAL 80G KVM PROMO V5 | 4核 | 3 GB | 80 GB | 3 TB | 2.5 Gbps |
| SPECIAL 160G KVM PROMO V5 | 6核 | 5 GB | 160 GB | 5 TB | 5 Gbps |
| SPECIAL 320G KVM PROMO V5 | 8核 | 8 GB | 320 GB | 8 TB | 5 Gbps |
| SPECIAL 640G KVM PROMO V5 | 10核 | 10 GB | 640 GB | 10 TB | 10 Gbps |
| SPECIAL 1280G KVM PROMO V5 | 12核 | 12 GB | 1000 GB | 12 TB | 10 Gbps |
| SPECIAL 1280G HIBW 15T | 12核 | 64 GB | 1000 GB | 15 TB | 10 Gbps |
| SPECIAL 1280G HIBW 20T | 12核 | 64 GB | 1000 GB | 20 TB | 10 Gbps |

参测型号为 SPECIAL 20G KVM PROMO V5，历史评级 E2（优秀）。2026 年 10 月的更新指出路由发生较大变化，重新整理后的测试结果显示整体稳定性仍不错。IPv4 去程/回程记录为电信 CN2/CN2、移动 CMIN2/9929、联通 9929/9929。较早的测试也曾记录三网精品回程。该机房的优势在于网络表现较均衡，但实际体验仍取决于用户所在地、运营商和测试时段。

### 纽约 Manhattan：USNY_8 CN2 GIA {#new-york}

USNY_8 位于纽约 Manhattan，属于 E-Commerce CN2 GIA 产品。与洛杉矶相比，纽约节点更适合美国东岸、加拿大东部和欧洲方向的用户。若主要访问者在中国大陆，仍应通过本地三网测试比较纽约与洛杉矶的实际延迟和丢包。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| SPECIAL 20G KVM PROMO V5 | 2核 | 1 GB | 20 GB | 1 TB | 2.5 Gbps |
| SPECIAL 40G KVM PROMO V5 | 3核 | 2 GB | 40 GB | 2 TB | 2.5 Gbps |
| SPECIAL 80G KVM PROMO V5 | 4核 | 4 GB | 80 GB | 3 TB | 2.5 Gbps |
| SPECIAL 160G KVM PROMO V5 | 6核 | 8 GB | 160 GB | 5 TB | 5 Gbps |
| SPECIAL 320G KVM PROMO V5 | 8核 | 16 GB | 320 GB | 8 TB | 5 Gbps |
| SPECIAL 640G KVM PROMO V5 | 10核 | 32 GB | 640 GB | 10 TB | 10 Gbps |
| SPECIAL 1280G KVM PROMO V5 | 12核 | 64 GB | 1000 GB | 12 TB | 10 Gbps |
| SPECIAL 1280G HIBW 15T | 12核 | 64 GB | 1000 GB | 15 TB | 10 Gbps |
| SPECIAL 1280G HIBW 20T | 12核 | 64 GB | 1000 GB | 20 TB | 10 Gbps |

参测型号为 SPECIAL 20G KVM PROMO V5，历史评级 E3+（良好）。IPv4 去程/回程记录为电信 CN2/CN2、移动 CMIN2/CMIN2、联通 9929/9929。2026 年 6 月的历史反馈认为硬件性能不错，三网精品网络表现有竞争力，但跨越洛杉矶到纽约的路径可能影响单线程速率。若用户群体主要位于美国东岸，纽约更值得优先测试；若访客来自亚洲，则应与洛杉矶节点进行真实访问对比。

| 型号 | CPU | 内存 | 存储 | 月流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| MINIBOX-10-512 | 1核 | 512 MB | 10 GB | 500 GB | 1 Gbps |
| BIGGERBOX-20-1024 | 1核 | 1 GB | 20 GB | 1 TB | 1 Gbps |
| POWERBOX-30-1536 | 1核 | 2 GB | 30 GB | 1.5 TB | 2.5 Gbps |

历史参测型号 MINIBOX-10-512，评级 E4（尚可）。IPv4 去回程为电信 CN2/CN2、移动 CMIN2/CN2、联通 9929/CN2；IPv6 记录为电信 163/163、移动 CMI/CMI、联通 4837/4837。旧评测提到该系列使用 CN2 GIA 回程，但电信单线程下载表现不及部分高阶套餐，IP 也并非美国原生。此处保留历史资料仅用于识别旧套餐，不表示目前仍能购买。

### 洛杉矶 DC99 历史型号说明 {#dc99}

DC99 属于旧版产品目录中的历史型号记录，不应与当前 E-Commerce、Ultra 或 SLA 节点混为一谈。由于缺少可确认的现行库存和完整交付参数，本页不将其列为可选购产品，也不沿用旧版活动信息。若需要比较洛杉矶节点，应优先核对当前产品目录中的 DC5、DC6、DC9 机房代码及对应网络类型。

| 历史型号 | 当前状态 | CPU | 内存 | 存储 | 流量 | 带宽 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 洛杉矶 DC99 | 历史型号，非当前可选产品 | 待核实 | 待核实 | 待核实 | 待核实 | 待核实 | 现有资料没有可确认的完整历史参数，不沿用旧版规格 |


## 搬瓦工 Basic、E-Commerce、Ultra 和 SLA 有什么区别 {#plan-types}

**Basic VPS** 更偏向经济型方案，重点是本地网络互联和基础 VPS 资源。即使同一服务商的 Basic 产品，也不能默认拥有 CN2 GIA 或三网精品线路。

**E-Commerce VPS** 面向对网络质量有更高要求的业务，部分机房具备中国电信 CN2 GIA、移动 CMIN2、联通 AS10099 等网络资源。但 E-Commerce 是产品系列名称，不代表所有可选机房都具备相同路由。选择时应核对具体数据中心代码，例如 USCA_6、USCA_9、USNY_8 和 CABC_6。

**Ultra VPS** 集中在香港、大阪、东京、新加坡等亚洲机房，通常强调更直接的中国方向网络连接。

**E-Commerce+SLA** 在网络和机房基础设施之外，附带明确的服务等级协议。资料中 USCA_5 是标注 99.99% SLA 的节点。SLA 的适用范围、可用性计算方式和服务抵扣条件应以对应条款为准，不能把 SLA 数字套用到 DC6、DC9 或其他普通套餐。

## 搬瓦工 CN2 GIA、CMIN2 和 9929 线路怎么看 {#network-explained}

CN2 GIA 是中国电信面向高质量国际传输的网络产品之一；CMIN2 是中国移动的国际精品网络；AS10099/9929 常用于描述中国联通的优质网络方向。三种网络并不是简单的速度排名，某个运营商的去程、回程以及所在地区的互联情况都会影响最终体验。

测试数据需要同时看去程和回程。例如某个节点可能是电信 CN2 双向、移动 CMIN2 回程、联通 9929 回程，也可能出现电信 CN2 回程但移动和联通去程仍走普通骨干网络的情况。不能因为产品名称带有 CN2 GIA，就认定电信、移动、联通三网都以相同方式优化。

还要区分机房编号。DC5、DC6、DC9 虽然都位于洛杉矶，但上游组合、硬件代际和服务承诺并不完全相同。日本 JPOS_6 与 JPOS_1 的线路定位也不同。对于跨境网站、远程桌面或 API 服务，建议在实际用户网络中进行多运营商 Ping、MTR、TCP 下载和晚高峰测试。

## 搬瓦工 VPS 的 CPU、存储、带宽和流量 {#hardware-transfer}

搬瓦工的 KVM VPS 套餐通常以存储容量档位命名，例如 20G、40G、80G、160G 等。型号数字主要反映存储档位，并不直接代表 CPU 核心数或月流量。不同系列的同名型号也可能有不同的内存、端口速度和流量配额。

历史产品资料中，E-Commerce 系列常见端口从 2.5 Gbps 到 10 Gbps，Ultra 香港产品端口则为 1 Gbps，大阪 Ultra 为 1.5 Gbps。端口上限并不等于应用持续下载速度，实际吞吐还会受到共享资源、网络拥塞、对端服务器和磁盘性能影响。

表格中的 In+Out 表示上传和下载均计入月流量。若网站提供图片、软件包或视频文件，出站流量可能成为主要消耗项。流量较大的业务应先估算月访问量、单次下载大小和备份传输量，再核对对应型号的流量额度。

## 搬瓦工 VPS 怎么选：按地区和业务需求判断 {#selection}

- **面向中国大陆用户的网站：** 可比较洛杉矶 DC6、DC9、DC5 SLA，以及香港 HK_8、东京或大阪节点。先确认具体线路，再看晚高峰访问，不要只根据地理距离作决定。
- **美国西岸用户：** 洛杉矶 DC6、DC9 和 DC5 更值得优先对比。若业务对可用性承诺有明确要求，再单独评估 DC5 SLA。
- **美国东岸用户：** 纽约 USNY_8 的地理位置更贴近目标访客；若中国大陆访问占比高，则应与洛杉矶线路做双向测试。
- **加拿大业务：** 温哥华 CABC_6 更符合加拿大西岸的部署需求，同时可以评估其面向中国方向的路由。
- **日本业务：** JPOS_1 SoftBank 与 JPOS_6 CN2 GIA 应分开比较。对晚高峰稳定性敏感的业务，必须测试实际运营商线路。
- **东南亚业务：** 新加坡 SG_8 适合区域应用和中国方向连接，但需要核对移动、联通去程及月流量额度。
- **欧洲业务：** 阿姆斯特丹 EUNL_1 可作为欧洲节点候选，重点关注电信、移动、联通不同回程路径。
- **中东业务：** 迪拜节点更适合当地或周边用户，现有历史测试较早，不建议把它当作大陆优化产品。

## 购买搬瓦工 VPS 前需要核对什么 {#checklist}

1. **确认机房编号。** 订单中应确认 USCA_5、USCA_6、USCA_9、HK_8、JPOS_6 等实际代码，城市名称不足以区分线路。

1. **确认流量口径。** 重点看月流量是否双向统计，以及套餐升级后流量如何变化。
2. **核对端口速度。** 2.5 Gbps、5 Gbps 或 10 Gbps 是端口规格，不代表单连接一定能达到该速度。
3. **确认 IP 与 IPv6。** 检查是否包含独立 IPv4、IPv6 前缀、PTR 反向解析和 IP 更换规则。
4. **核对快照与备份。** 快照、自动备份和异地备份不是同一概念，重要数据仍应自行保存副本。
5. **了解迁移限制。** 不同套餐可迁移的机房范围和条件可能不同，迁移前要确认目标机房是否支持当前产品系列。
6. **查看 SLA 和退款条款。** 只有明确列入 SLA 的产品才适用对应可用性承诺；退款也应关注申请期限、流量使用比例和其他限制。
7. **测试晚高峰稳定性。** 对跨境访问要求高的业务，应在不同运营商、不同时间段进行测试，尤其要观察丢包和连接中断。

BandwagonHost 的优势在于机房选择较多，部分 E-Commerce 与 Ultra 节点具备中国方向精品网络，KiwiVM 面板也提供常见实例管理功能。需要留意的是，不同机房的线路并不统一，Ultra 的流量额度相对有限，SLA 也只对应指定产品。真正决定体验的不是“搬瓦工”三个字，而是所选套餐、数据中心编号、目标运营商和实际业务负载是否匹配。

测试评级只对应列出的型号和日期，并非本站对全部节点的实时复测。部署生产业务前，应重新核对套餐资源、机房代码、服务条款和实际网络质量。

资料整理日期：2026-12-26。

## 搬瓦工不同机房与产品系列的判断重点 {#provider-assessment}

搬瓦工的选型重点不是只看“香港”“洛杉矶”这样的城市名称，而是核对机房代码、产品系列和实际网络。E-Commerce、Ultra 与 SLA 对应不同的产品定位，不能把某个机房的 CN2 GIA 测试结果套用到全部节点。CN2 GIA、CMIN2、SoftBank 和普通国际网络解决的访问方向并不相同；如果访客主要来自中国大陆，应分别检查电信、联通、移动的去程和回程，而不是只凭商品名称判断线路等级。

KiwiVM 中的迁移能力是多机房产品的一项特点，但迁移目标、可迁移系列和迁移后的 IP 变化都应在操作前核实。SLA 也只对明确列入协议的产品生效，不能视为全品牌统一的可用性承诺。对生产业务而言，机房代码、流量统计方式、备份恢复能力和退款适用条件，比宣传中的单一峰值带宽更值得逐项确认。

## 搬瓦工 VPS 部署时容易忽略的几个问题 {#deployment-notes}

搬瓦工的多机房架构给用户提供了迁移和区域部署的灵活性，但也意味着不能把一个节点的测试结果当成整个品牌的统一表现。实际部署时，建议把机房代码、产品系列、IP 地址和路由测试结果一起记录，后续迁移或更换节点时才容易判断变化来自哪里。

- **机房代码比城市名称更重要。** 洛杉矶不同数据中心的上游和网络策略并不相同。记录 USCA_5、USCA_6 或 USCA_9，比只记“洛杉矶 VPS”更有用。
- **迁移前先确认目标机房。** KiwiVM 中可见的迁移选项会受到产品系列和库存影响。迁移可能改变 IP、路由和访问表现，生产站点应先备份，再安排维护窗口。
- **把 IPv4 与 IPv6 分开测试。** 两种协议可能走不同的运营商路径。网站开启 AAAA 记录后，如果 IPv6 回程质量不佳，部分访客可能出现访问变慢或连接失败。
- **SLA 与普通产品分开理解。** SLA 只适用于明确列入协议的产品和条款，不代表所有节点都具备相同的可用性承诺；用户仍需准备站点监控和独立备份。

## 搬瓦工 VPS 常见问题 {#faq}

### 搬瓦工所有机房都使用 CN2 GIA 吗？

不是。CN2 GIA 只对应特定机房和产品系列，不能从品牌名称或城市名称推断。查看资料时应核对数据中心编号、产品系列以及对应测试型号的电信、联通、移动去程和回程记录。

### 搬瓦工的 E-Commerce、Ultra 和 SLA 有什么区别？

这些名称代表不同的产品定位和资源组合，不是单纯的性能等级。E-Commerce 更强调特定网络与业务场景，Ultra 通常需要结合其流量和端口规则理解，SLA 则涉及明确的服务等级条款。实际支持范围应以具体型号说明为准。

### 服务器迁移机房后，原来的 IP 和网络表现会保留吗？

不能默认保留。迁移可能涉及 IP 变化、路由变化或目标机房资源限制。迁移前应确认是否更换 IPv4、IPv6 是否同步调整、DNS 是否需要更新，并在迁移后重新测试目标运营商的访问路径。

### 搬瓦工适合直接承载面向中国大陆的网站吗？

要看具体机房和主要访客运营商。若大陆访问占比较高，应优先验证对应节点的三网去回程、晚高峰丢包、持续下载和上传表现。若访客主要在北美或欧洲，则应按用户地理位置选择节点，不必为了线路名称而忽略实际访问距离。

### 端口标注达到多 Gbps，为什么实际下载速度仍可能不高？

端口标注通常表示网络接口或实例可用的峰值规格，不代表单连接、跨境路径和任意时段都能达到该值。上游拥塞、运营商互联、对端服务器、单线程性能和流量策略都会影响实际吞吐。建议使用多地区测速节点，并同时观察单线程、多线程和晚高峰结果。
