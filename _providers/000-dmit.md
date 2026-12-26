---
name: "DMIT（大妈）"
provider_id: "dmit"
permalink: /idc/dmit.html
description: "DMIT（大妈）海外 VPS 产品档案，整理香港、日本东京和美国洛杉矶节点，涵盖 Tier 1、Eyeball、Premium 等线路系列的套餐配置、配置、流量带宽与历史网络测试。"
regions: ["香港", "日本", "美国"]
categories: ["VPS", "KVM云服务器", "CN2 GIA线路", "CMIN2线路", "国际BGP线路", "大流量服务器"]
updated: "2026-12-26"
plans:
  - "Hong Kong Tier 1 - AS3"
  - "Hong Kong Eyeball - AS3"
  - "Hong Kong Premium - AS3"
  - "Tokyo Premium - AS3"
  - "Tokyo Tier 1 - AS3"
  - "Los Angeles Premium - AN5"
  - "Los Angeles Premium - AN4"
  - "Los Angeles Eyeball - AN4"
  - "Los Angeles Eyeball - AS3"
  - "Los Angeles Tier 1 - AN4"
tests:
  - "Hong Kong Tier 1 - AS3，2025-12-21"
  - "Hong Kong Eyeball - AS3，2025-05-18"
  - "Hong Kong Premium - AS3，2026-04-08"
  - "Tokyo Premium - AS3，2026-12-26"
  - "Tokyo Tier 1 - AS3，2025-05-23"
  - "Los Angeles Premium - AN5，2025-10-21"
  - "Los Angeles Premium - AN4，2026-04-08"
  - "Los Angeles Eyeball - AN4，2025-04-09"
  - "Los Angeles Eyeball - AS3，2026-07-10"
  - "Los Angeles Tier 1 - AN4，2025-05-21"
---
DMIT（大妈）主要提供香港、日本东京和美国洛杉矶等地区的 VPS，产品按网络定位划分为 Tier 1、Eyeball 和 Premium。三类产品并不是简单的高、中、低档关系：Tier 1 更偏向国际网络互联，Eyeball 会在国际线路基础上尽力兼顾中国大陆方向，Premium 则整合多家优质上游，并包含电信 CN2 GIA 等线路资源。选购时需要先看具体机房、产品系列和本地运营商路由，不能只看 DMIT 品牌或节点所在国家。

流量标注 Max(In, Out) 与 In+Out 的产品需要留意统计规则，端口带宽也不代表持续下载速度。

## 产品目录与地区导航 {#product-directory}

- **香港机房**：[Hong Kong Tier 1 - AS3](#hk-tier1)、[Hong Kong Eyeball - AS3](#hk-eyeball)、[Hong Kong Premium - AS3](#hk-premium)
- **日本东京**：[Tokyo Premium - AS3](#tyo-premium)、[Tokyo Tier 1 - AS3](#tyo-tier1)
- **美国洛杉矶**：[Los Angeles Premium - AN5](#lax-an5-premium)、[Los Angeles Premium - AN4](#lax-an4-premium)、[Los Angeles Eyeball - AN4](#lax-an4-eyeball)、[Los Angeles Eyeball - AS3](#lax-as3-eyeball)、[Los Angeles Tier 1 - AN4](#lax-an4-tier1)
- **选购与线路说明**：[不同线路怎么选](#line-types)、[网络测试记录](#network-tests)、[购买前核对事项](#selection)

## 香港 VPS 套餐与线路 {#hongkong}

### Hong Kong Tier 1 - AS3 {#hk-tier1}

香港 Tier 1 的定位是改善欧洲-亚洲及亚洲区域之间的国际网络路由，并不以中国大陆网络优化为主要目标。

| 型号 | CPU | 内存 | 存储 | 流量 | 端口 | 达量后限速 |
| --- | --- | --- | --- | --- | --- | --- |
| HKG.AS3.T1.WEE | 1核 | 1 GB | 20 GB | 1 TB Max(In, Out) | 1 Gbps | 50 Mbps |
| HKG.AS3.T1.TINY | 1核 | 1 GB | 20 GB | 2 TB Max(In, Out) | 4 Gbps | 100 Mbps |
| HKG.AS3.T1.STARTER | 1核 | 2 GB | 40 GB | 4 TB Max(In, Out) | 10 Gbps | 100 Mbps |
| HKG.AS3.T1.MINI | 2核 | 2 GB | 60 GB | 8 TB Max(In, Out) | 10 Gbps | 100 Mbps |
| HKG.AS3.T1.MICRO | 4核 | 4 GB | 80 GB | 16 TB Max(In, Out) | 10 Gbps | 200 Mbps |
| HKG.AS3.T1.MEDIUM | 4核 | 8 GB | 160 GB | 32 TB Max(In, Out) | 10 Gbps | 200 Mbps |
| HKG.AS3.T1.LARGE | 8核 | 16 GB | 320 GB | 64 TB Max(In, Out) | 10 Gbps | 500 Mbps |
| HKG.AS3.T1.GIANT | 8核 | 24 GB | 640 GB | 128 TB Max(In, Out) | 10 Gbps | 1 Gbps |

**历史线路记录**

参测型号为 HKG.AS3.T1.MEDIUM，来源测评记录评级 E4（尚可）。IPv4 去程/回程分别记录为电信 163/163、移动 Lumen/Lumen、联通 4837/4837；IPv6 记录为电信 163/163、移动 CMI/CMI、联通 4837/4837。

这条线路曾接入 GSL 转 Lumen。历史测试显示，移动方向在部分时段可以获得直连路径，但速率表现并不稳定；2025 年 12 月的用户测试反馈中，某次测速仅有约 1 Mbps。这个结果不能推断所有用户都会遇到相同情况，却足以说明 Tier 1 不适合仅凭低延迟作为大陆方向高速线路来选择。若主要访客来自中国大陆，尤其是移动用户，应先确认实际吞吐和晚高峰表现。

### Hong Kong Eyeball - AS3 {#hk-eyeball}

Eyeball 在 Tier 1 国际网络基础上，尝试通过 CMI 或类似中国运营商网络改善大陆方向连接。它并不是保证三网始终走同一条精品线路，IPv4、IPv6 的去程和回程也可能不同。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| HKG.AS3.EB.TINY | 1核 | 1 GB | 20 GB | 500 GB | 1 Gbps |
| HKG.AS3.EB.STARTER | 1核 | 2 GB | 40 GB | 1 TB | 1 Gbps |
| HKG.AS3.EB.MINI | 2核 | 4 GB | 60 GB | 1.5 TB | 1 Gbps |
| HKG.AS3.EB.MICRO | 4核 | 4 GB | 80 GB | 2 TB | 1 Gbps |
| HKG.AS3.EB.MEDIUM | 4核 | 8 GB | 160 GB | 2.5 TB | 1 Gbps |

参测型号为 HKG.AS3.EB.TINYv2，历史评级 E3（良好）。IPv4 去程/回程记录为电信 CN2/CMI、移动 CMI/CMI、联通 4837/CMI；IPv6 则为电信 163/163、移动 CMI/CMI、联通 4837/4837。2025 年 5 月的测速反馈认为晚高峰速度尚可，但也提醒 CMI 方向可能存在时段限速，不能将某个时点的速率当作长期承诺。

### Hong Kong Premium - AS3 {#hk-premium}

Premium 的线路定位比 Tier 1 更全面，资料中包含多家优质 Transit 上游以及中国电信 CN2 GIA。对于需要香港节点、同时比较重视大陆方向网络质量的用户，它比普通国际线路更值得关注；不过香港产品仍要结合当期网络状态判断。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| HKG.AS3.Pro.TINY | 1核 | 1 GB | 20 GB | 500 GB | 1 Gbps |
| HKG.AS3.Pro.STARTER | 1核 | 2 GB | 40 GB | 1 TB | 1 Gbps |
| HKG.AS3.Pro.MINI | 2核 | 2 GB | 60 GB | 1.5 TB | 1 Gbps |
| HKG.AS3.Pro.MICRO | 2核 | 4 GB | 80 GB | 2 TB | 1 Gbps |
| HKG.AS3.Pro.MEDIUM | 4核 | 4 GB | 160 GB | 2.5 TB | 1 Gbps |

参测型号 HKG.AS3.Pro.TINY 的历史评级为 E3+（良好）。IPv4 去程/回程记录为电信 CN2/CN2、移动 CMI/CN2、联通 4837/CN2；IPv6 记录为电信 163/163、移动 CMI/CMI、联通 163/163。2026 年 4 月的评测更新指出，移动线路近几个月存在波动，实际速率偏低，评级因此下调。香港节点也曾出现持续受到攻击、可选产品稳定性不足的情况。对于生产业务，建议把稳定运行和网络监控放在宣传线路名称之前考虑。

## 日本东京 VPS 套餐与线路 {#japan}

### Tokyo Premium - AS3 {#tyo-premium}

Tokyo Premium 是日本东京面向优化网络需求的系列，资料中包含 Tier 1 和 Premium Transit 上游，并列有 CN2 GIA。套餐从 1 核入门配置到 8 核、24 GB 内存的高配型号，全部采用 1 Gbps 端口。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| TYO.AS3.Pro.TINY | 1核 | 1 GB | 20 GB | 500 GB | 1 Gbps |
| TYO.AS3.Pro.STARTER | 1核 | 2 GB | 40 GB | 1 TB | 1 Gbps |
| TYO.AS3.Pro.MINI | 2核 | 4 GB | 60 GB | 2 TB | 1 Gbps |
| TYO.AS3.Pro.MICRO | 4核 | 4 GB | 80 GB | 4 TB | 1 Gbps |
| TYO.AS3.Pro.MEDIUM | 4核 | 8 GB | 160 GB | 6 TB | 1 Gbps |
| TYO.AS3.Pro.LARGE | 8核 | 16 GB | 320 GB | 8 TB | 1 Gbps |
| TYO.AS3.Pro.GIANT | 8核 | 24 GB | 640 GB | 15 TB | 1 Gbps |

参测型号 TYO.AS3.Pro.TINY 的历史评级为 E3（良好）。IPv4 去程/回程记录为电信 CTG/CTG、移动 CMI/CTG、联通 4837/CTG；IPv6 记录为电信 163/163、移动 CMI/CMI、联通 163/163。

需要特别留意 2026 年 12 月 26 日的最新历史更新：线路整体变化不大，但移动方向测速表现很差，非高峰时段只有两位数 Mbps，晚高峰降至数 Mbps，个别时段甚至不足 1 Mbps；该型号同时被记录为长期未开放购买。因此，不能只看 CN2/CTG 等路由标签就认定日本 Premium 当前适合移动用户，也不要把历史套餐表理解为实时库存。

### Tokyo Tier 1 - AS3 {#tyo-tier1}

Tokyo Tier 1 更偏向亚洲与欧美之间的国际路由优化，不以中国大陆方向优化为目标。其配置和香港 Tier 1 接近，特点是流量配额较大，达量后按套餐档位限速。

| 型号 | CPU | 内存 | 存储 | 流量 | 端口 | 达量后限速 |
| --- | --- | --- | --- | --- | --- | --- |
| TYO.AS3.T1.WEE | 1核 | 1 GB | 20 GB | 1 TB Max(In, Out) | 1 Gbps | 50 Mbps |
| TYO.AS3.T1.TINY | 1核 | 1 GB | 20 GB | 2 TB Max(In, Out) | 1 Gbps | 100 Mbps |
| TYO.AS3.T1.STARTER | 1核 | 2 GB | 40 GB | 4 TB Max(In, Out) | 1 Gbps | 100 Mbps |
| TYO.AS3.T1.MINI | 2核 | 2 GB | 60 GB | 8 TB Max(In, Out) | 1 Gbps | 100 Mbps |
| TYO.AS3.T1.MICRO | 4核 | 4 GB | 80 GB | 16 TB Max(In, Out) | 1 Gbps | 200 Mbps |
| TYO.AS3.T1.MEDIUM | 4核 | 8 GB | 160 GB | 32 TB Max(In, Out) | 1 Gbps | 200 Mbps |
| TYO.AS3.T1.LARGE | 8核 | 16 GB | 320 GB | 64 TB Max(In, Out) | 1 Gbps | 500 Mbps |
| TYO.AS3.T1.GIANT | 8核 | 24 GB | 640 GB | 128 TB Max(In, Out) | 1 Gbps | 1 Gbps |

参测型号 TYO.AS3.T1.TINY 的历史评级为 E4+（尚可）。IPv4 去程/回程记录为电信 NTT/NTT、移动 NTT/Lumen、联通 NTT/NTT；IPv6 记录为电信 NTT/NTT、移动 CMI/NTT、联通 NTT/NTT。2025 年 5 月的记录认为上海移动、联通方向表现尚可，但该结果仅对应当时的测试环境。

## 美国洛杉矶 VPS 套餐与线路 {#united-states}

### Los Angeles Premium - AN5 {#lax-an5-premium}

AN5 Premium 是洛杉矶较新的 Premium 产品档位，端口为 10 Gbps，套餐从 4 核、4 GB 内存起步，最高提供 12 核、24 GB 内存和 50 TB 双向流量。需要注意，测试记录中的参测型号为 LAX.AN5.Pro.POCKET，而当前资料表列出的套餐型号从 MINI 起，两者并非同一个型号。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| LAX.AN5.Pro.MINI | 4核 | 4 GB | 80 GB | 5 TB | 10 Gbps |
| LAX.AN5.Pro.MICRO | 4核 | 4 GB | 160 GB | 7 TB | 10 Gbps |
| LAX.AN5.Pro.MEDIUM | 6核 | 8 GB | 160 GB | 14 TB | 10 Gbps |
| LAX.AN5.Pro.LARGE | 8核 | 16 GB | 320 GB | 25 TB | 10 Gbps |
| LAX.AN5.Pro.GIANT | 12核 | 24 GB | 640 GB | 50 TB | 10 Gbps |

历史测试评级为 E2（优秀）。参测型号 LAX.AN5.Pro.POCKET 的 IPv4 去程/回程记录为电信 CN2/CN2、移动 CMIN2/CN2、联通 9929/CN2；IPv6 记录为电信 4809/9929、移动 CMIN2/CMIN2、联通 4837/9929。2025 年 10 月的测试说明提到产品采用分层硬件架构，网络和硬件综合表现受到肯定，同时也指出硬件升级、迁移维护可能带来业务短时中断。生产环境应关注维护通知、迁移安排和备份恢复能力。

### Los Angeles Premium - AN4 {#lax-an4-premium}

端口从 1 Gbps 到 10 Gbps，流量最高达到 50 TB；但资料中的达量限速值较低，尤其需要大量持续传输的业务，不能只看初始端口带宽。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 | 达量后限速 |
| --- | --- | --- | --- | --- | --- | --- |
| LAX.AN4.Pro.TINY | 1核 | 2 GB | 20 GB | 1 TB | 1 Gbps | 4 Mbps |
| LAX.AN4.Pro.POCKET | 2核 | 2 GB | 40 GB | 1.5 TB | 4 Gbps | 4 Mbps |
| LAX.AN4.Pro.STARTER | 2核 | 2 GB | 80 GB | 3 TB | 10 Gbps | 4 Mbps |
| LAX.AN4.Pro.MINI | 4核 | 4 GB | 80 GB | 5 TB | 10 Gbps | 8 Mbps |
| LAX.AN4.Pro.MICRO | 4核 | 4 GB | 160 GB | 7 TB | 10 Gbps | 8 Mbps |
| LAX.AN4.Pro.MEDIUM | 6核 | 8 GB | 160 GB | 14 TB | 10 Gbps | 10 Mbps |
| LAX.AN4.Pro.LARGE | 8核 | 16 GB | 320 GB | 25 TB | 10 Gbps | 10 Mbps |
| LAX.AN4.Pro.GIANT | 12核 | 24 GB | 640 GB | 50 TB | 10 Gbps | 10 Mbps |

参测型号 LAX.AN4.Pro.TINY 的历史评级为 E2（优秀）。IPv4 去程/回程记录为电信 CN2/CN2、移动 CMIN2/CN2、联通 9929/CN2；IPv6 记录为电信 163/9929、移动 CMIN2/CMIN2、联通 4837/9929。

2026 年 4 月的测试更新认为网络整体表现符合当时测试预期，但也记录了硬件层面的限制：参测节点使用 AMD EPYC 9654，磁盘读写约 1 GB/s、IOPS 约 21K，4K 随机读取表现相对弱。若用于数据库、动态网站或大量小文件读写，应把随机 I/O 纳入测试，不能只看顺序读写和 CPU 型号。

### Los Angeles Eyeball - AN4 {#lax-an4-eyeball}

AN4 Eyeball 通过 CMIN2 或类似中国运营商网络尽力改善大陆方向连接。与 Premium 相比，它的流量配额更高，但线路策略和测试评级不同。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 | 达量后限速 |
| --- | --- | --- | --- | --- | --- | --- |
| LAX.AN4.EB.TINY | 1核 | 2 GB | 20 GB | 1.5 TB | 2 Gbps | 4 Mbps |
| LAX.AN4.EB.POCKET | 2核 | 2 GB | 40 GB | 3 TB | 4 Gbps | 4 Mbps |
| LAX.AN4.EB.STARTER | 2核 | 2 GB | 80 GB | 5 TB | 10 Gbps | 4 Mbps |
| LAX.AN4.EB.MINI | 4核 | 4 GB | 80 GB | 10 TB | 10 Gbps | 8 Mbps |
| LAX.AN4.EB.MICRO | 4核 | 4 GB | 160 GB | 14 TB | 10 Gbps | 8 Mbps |
| LAX.AN4.EB.MEDIUM | 6核 | 8 GB | 160 GB | 30 TB | 10 Gbps | 10 Mbps |
| LAX.AN4.EB.LARGE | 8核 | 16 GB | 320 GB | 50 TB | 10 Gbps | 10 Mbps |
| LAX.AN4.EB.GIANT | 8核 | 24 GB | 640 GB | 100 TB | 10 Gbps | 10 Mbps |

参测型号 LAX.AN4.EB.TINY 的历史评级为 E3（良好）。IPv4 去程/回程记录为电信 CN2/9929、移动 CMIN2/CMIN2、联通 9929/9929；IPv6 记录为电信 163/9929、移动 CMIN2/CMIN2、联通 4837/9929。历史更新显示联通路由曾经调整，调整后延迟和速率有一定变化，但联通网络仍可能出现波动。

### Los Angeles Eyeball - AS3 {#lax-as3-eyeball}

AS3 Eyeball 同样以 CMIN2 或类似网络改善中国大陆方向路由，套餐规格与 AN4 系列并不完全相同。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| LAX.AS3.EB.TINY | 1核 | 2 GB | 20 GB | 1.5 TB | 2 Gbps |
| LAX.AS3.EB.POCKET | 2核 | 2 GB | 40 GB | 3 TB | 4 Gbps |
| LAX.AS3.EB.STARTER | 2核 | 2 GB | 80 GB | 5 TB | 10 Gbps |
| LAX.AS3.EB.MINI | 4核 | 4 GB | 80 GB | 10 TB | 10 Gbps |
| LAX.AS3.EB.MICRO | 4核 | 4 GB | 160 GB | 14 TB | 10 Gbps |
| LAX.AS3.EB.MEDIUM | 6核 | 8 GB | 160 GB | 30 TB | 10 Gbps |

参测型号 LAX.AS3.EB.TINY 的历史评级为 E3（良好）。IPv4 去程/回程记录为电信 CN2/9929、移动 CMIN2/CMIN2、联通 9929/9929；IPv6 记录为电信 163/9929、移动 CMIN2/CMIN2、联通 4837/9929。2026 年 7 月的反馈认为网络波动与 AN4 Eyeball 测试机相近，主要差异体现在硬件配置；磁盘随机读表现曾被记录为十几 MB/s，选购时应结合业务类型评估。

### Los Angeles Tier 1 - AN4 {#lax-an4-tier1}

AN4 Tier 1 面向亚洲—美洲和美洲内部的国际路由优化，不以中国大陆优化为目标。

| 型号 | CPU | 内存 | 存储 | 流量 | 端口 | 达量后限速 |
| --- | --- | --- | --- | --- | --- | --- |
| LAX.AN4.T1.WEE | 1核 | 1 GB | 20 GB | 1 TB Max(In, Out) | 1 Gbps | 100 Mbps |
| LAX.AN4.T1.TINY | 1核 | 1 GB | 20 GB | 2 TB Max(In, Out) | 1 Gbps | 200 Mbps |
| LAX.AN4.T1.STARTER | 1核 | 2 GB | 40 GB | 4 TB Max(In, Out) | 1 Gbps | 200 Mbps |
| LAX.AN4.T1.MINI | 2核 | 2 GB | 60 GB | 8 TB Max(In, Out) | 1 Gbps | 200 Mbps |
| LAX.AN4.T1.MICRO | 4核 | 4 GB | 80 GB | 16 TB Max(In, Out) | 1 Gbps | 500 Mbps |

参测型号 LAX.AN4.T1.TINY 的历史评级为 E4（尚可）。IPv4 与 IPv6 的去程/回程记录均为电信 163/163、移动 CMI/CMI、联通 4837/4837。若业务主要面向大陆用户，不应把这条 Tier 1 产品当作 CN2 GIA 或三网精品线路替代品。

## DMIT 不同线路系列有什么区别 {#line-types}

**Tier 1：国际网络优先。** 这类产品侧重区域间和国际网络互联，适合目标用户分布较广、并不要求中国大陆三网优化的业务。低价和高流量是部分套餐的特点，但大陆访问体验需要单独验证。

**Eyeball：兼顾大陆方向的路由。** Eyeball 会在 Tier 1 基础上，尝试通过 CMI、CMIN2 或类似中国运营商网络改善访问路径。它不等同于全程精品线路，也不能保证电信、移动、联通三网表现一致。

**Premium：多家优质上游与精品网络。** Premium 产品资料包含多家优质 Transit，并在相关地区标注 CN2 GIA。通常适合更重视跨境访问质量的用户，但仍要留意具体机房、运营商和当期路由。线路名称不是速度承诺，实测比产品标签更重要。

## DMIT 网络测试与历史表现 {#network-tests}

从已整理的测试记录看，DMIT 在洛杉矶 Premium 系列上的三网回程表现较有辨识度，AN4 和 AN5 的历史记录均出现 CN2 回程；Eyeball 系列则更多涉及 CMIN2、9929 等路由。香港 Premium 的移动方向曾出现速率波动，日本 Premium 在 2026 年 12 月的更新中也出现移动速率明显下降的情况。不同机房之间不能互相套用结论。

测试记录还反映出几个容易忽略的问题：

- **路由会变化。** 同一产品在不同月份可能调整上游、去程或回程，旧的 MTR 截图不能证明当前路由。
- **IPv4 与 IPv6 不一定相同。** 部分产品的 IPv6 路由更绕，部分产品则可能出现与 IPv4 不同的运营商路径。
- **延迟低不代表下载快。** 香港 Tier 1 的历史测试曾出现延迟表现尚可、实际吞吐却很低的情况。
- **硬件性能要看磁盘细项。** AN4 Premium 的历史记录中，顺序读写与 4K 随机读取并不处于同一水平，数据库业务尤其需要关注随机 I/O。
- **测试评级有时间范围。** E2、E3、E4 等评级来自特定测试型号和记录日期，不是 DMIT 全部套餐的统一评分，也不是本站对所有型号的独立复测。

## DMIT VPS 怎么选：按用途比较 {#selection}

如果主要用户在中国大陆，先确定电信、联通、移动哪一类访问占比最高，再比较香港和洛杉矶 Premium、Eyeball 的实际回程。不要只因为套餐名称里出现 Premium、CN2 或 CMIN2 就直接下结论；同一条线路在不同地区、不同运营商的表现可能差异很大。

如果业务主要面向北美或欧洲用户，Tier 1 的国际路由定位可能更符合需求，选择时应优先考虑目标访客所在区域、跨区域访问延迟和实际流量消耗。日本节点适合需要日本本地或东亚区域部署的业务，但应注意 Tokyo Premium 的移动网络历史测速问题，以及相关型号长期未开放的记录。

如果需要大流量传输，务必确认套餐是 Max(In, Out) 还是 In+Out，并核对流量用尽后的限速值。洛杉矶部分 Premium 和 Eyeball 套餐虽然端口标注 10 Gbps，但达到流量额度后可能降至 4 Mbps、8 Mbps 或 10 Mbps；端口峰值与超额后的速度是两回事。

如果运行数据库、动态网站或高并发应用，不建议仅按 CPU 核心数选购。应同时关注内存余量、磁盘类型、随机读写、IOPS、备份策略和宿主机负载。对于生产环境，还要了解硬件升级迁移的安排、维护通知方式和故障恢复流程。

## DMIT 线路系列的实际选型重点 {#provider-assessment}

DMIT 的 Tier 1、Eyeball 与 Premium 应视为不同网络定位，而不是简单的高低档命名。Tier 1 更偏向国际互联；Eyeball 会结合面向终端用户的网络路径；Premium 则在特定机房提供更明确的优质上游或中国方向路由。具体到香港 AS3、东京 AS3、洛杉矶 AN4 和 AN5，仍要以对应型号的路由记录为准，不能用一个地区的测试替代另一个地区。

阅读历史测速时，建议同时记录测试日期、IPv4/IPv6、运营商、去程/回程和测试时段。端口标称值不等于持续吞吐，Max(In, Out) 与 In+Out 也不是相同的流量算法。若业务对大陆访问敏感，至少应在自己的电信、联通、移动网络上分别进行 MTR、丢包和持续下载测试，再决定是否适合承载生产业务。

## 购买前需要核对的事项

1. **确认型号和机房代号。** 香港 AS3、日本 AS3、洛杉矶 AN4 与 AN5 是不同节点，不能只按城市名称比较。

1. **看懂流量规则。** Max(In, Out) 与 In+Out 的统计口径不同，还要确认超额后限速、流量重置日期和是否允许额外购买流量。
2. **区分端口带宽和限速策略。** 端口标注 1 Gbps、4 Gbps 或 10 Gbps，不代表达到流量阈值后仍能维持该速率。
3. **测试本地运营商。** 使用自己的电信、联通或移动网络，在非高峰和晚高峰分别进行 Ping、MTR、丢包和多线程下载测试。
4. **检查 IP 与协议支持。** 确认 IPv4、IPv6 是否包含在套餐内，业务是否依赖特定 IP 归属地或访问策略。
5. **确认维护与退款政策。** 重点查看升级迁移是否需要停机、是否提前通知、备份责任和退款适用条件。

页面没有将历史测试写成实时承诺，也没有把单个型号的表现推广到 DMIT 全部产品。资料更新日期：2026-12-26。

## DMIT VPS 部署时需要重点观察什么 {#deployment-notes}

DMIT 的产品命名中包含地区、网络系列和机房代号。对于长期运行的网站、API 或远程办公服务，建议把网络验证放在正式上线之前，而不是只在开通后简单 Ping 一次。尤其是香港、东京和洛杉矶节点，面向中国大陆的路径并不完全相同。

- **先确定访问方向。** 主要面向中国大陆的业务，需要分别观察三大运营商；面向欧美用户的业务，则要从当地网络测试回源和页面加载。
- **记录产品系列与机房代号。** Tier 1、Eyeball、Premium 不能互相替代，AN4、AN5 和 AS3 等代号也不应省略。
- **检查流量阈值前后的行为。** Max(In, Out) 与 In+Out 的统计方式不同，部分产品达到额度后会触发限速。持续传输业务应关注限速后的实际连接能力。
- **将硬件与网络分开验收。** CPU 跑分正常不代表磁盘随机 I/O 也足够；路由优秀也不能弥补内存不足或磁盘延迟过高。

## DMIT VPS 常见问题 {#faq}

### DMIT 的 Tier 1、Eyeball 和 Premium 是什么关系？

它们描述的是不同网络定位，并非所有地区都能按同一标准排序。Tier 1 更侧重国际互联，Eyeball 关注面向终端用户网络的连接，Premium 则在具体机房整合相应的上游资源。判断时应结合地区和测试记录，而不是只看系列名称。

### DMIT Premium 就一定适合中国大陆用户吗？

不能一概而论。Premium 的具体线路与效果取决于所在机房、测试时间和目标运营商。即使某个型号的电信回程表现较好，移动或联通的去程也可能不同。应查看 IPv4、IPv6 两套路径，并使用自己的网络环境复测。

### Max(In, Out) 和 In+Out 有什么区别？

两种标注代表不同的流量统计口径，不能简单当作同一种双向额度。Max(In, Out) 通常需要关注上传和下载中较大的一侧如何计入，而 In+Out 通常是上传与下载合并统计。最终应以具体产品的流量规则说明为准。

### 10Gbps 端口是否意味着网站能持续跑满 10Gbps？

不意味着。端口能力只是其中一个条件，实例限速、共享网络、跨境互联、对端带宽和磁盘读取能力都会形成瓶颈。对网站而言，真实用户的首屏加载、接口响应和晚高峰丢包往往比单次峰值测速更有参考价值。

### DMIT 的历史线路测试可以代表当前网络吗？

不能。历史测试适合用来了解某个型号曾经的网络表现和变化趋势，但线路可能因上游调整而改变。正式部署前应重新检查路由、丢包和持续传输，并保留测试日期、运营商和测试目标，避免把旧记录当成实时承诺。
