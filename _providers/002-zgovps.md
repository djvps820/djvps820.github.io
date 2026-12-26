---
name: "ZgoCloud（ZgoVPS）"
provider_id: "zgovps"
layout: provider
published: true
slug: zgovps
permalink: /idc/zgovps.html
description: "ZgoCloud（ZgoVPS）海外 VPS 与 VDS 产品档案，整理美国洛杉矶、香港、东京、大阪、德国法兰克福及 Falkenstein 等节点，涵盖 AMD EPYC、Ryzen 9、Intel Xeon、CN2 GIA、AS9929、CMIN2、IIJ 与国际网络产品。"
regions: ["美国", "香港", "日本", "德国"]
categories: ["KVM VPS", "VDS", "AMD EPYC", "AMD Ryzen", "Intel Xeon", "CN2 GIA", "AS9929", "CMIN2", "IIJ", "双 ISP IP", "国际网络"]
updated: "2026-12-26"
plans:
  - "HongKong AMD VPS"
  - "DE Frankfurt AMD VPS"
  - "DE Berlin AMD VPS（历史档案）"
  - "Falkenstein Intel VPS"
  - "Tokyo Intel VPS"
  - "Osaka AMD Performance VPS"
  - "Osaka AMD Ryzen9 Performance VPS"
  - "Los Angeles AMD Optimised VPS"
  - "Los Angeles ISP VPS"
  - "Los Angeles AMD/Intel VPS"
  - "Los Angeles Intel Performance VPS"
  - "Los Angeles Ryzen9 Performance VPS"
  - "Los Angeles Global VPS"
  - "Los Angeles AMD VDS"
  - "Los Angeles AMD Performance VPS"
tests:
  - "HongKong AMD VPS Specials Starter，2025-08-29"
  - "DE Berlin AMD VPS Specials Starter，2026-07-28"
  - "Falkenstein Intel VPS Starter，2025-04-04"
  - "Tokyo Intel VPS Specials Starter，2026-02-19"
  - "Osaka AMD Performance VPS Specials Standard，2024-06-02"
  - "Osaka AMD Ryzen9 Performance VPS Specials Starter，2026-09-25"
  - "Los Angeles AMD Optimised VPS Specials Standard，2026-03-31"
  - "Los Angeles ISP VPS Specials Starter，2026-05-31"
  - "Los Angeles AMD/Intel VPS Specials Starter，2025-04-29"
  - "Los Angeles Intel Performance VPS Specials Starter，2025-11-03"
  - "Los Angeles Ryzen9 Performance VPS Specials Lite，2026-01-23"
  - "Los Angeles Global VPS Specials Standard，2025-01-31"
  - "Los Angeles AMD VDS Specials Standard，2024-06-08"
  - "Los Angeles AMD Performance VPS Specials Starter，2025-11-05"
---
ZgoCloud（也常以 ZgoVPS 的名称被用户搜索）主要提供海外 KVM VPS 与 VDS，产品覆盖亚洲、北美和欧洲。与只销售单一线路的 VPS 商家不同，它把产品按机房、硬件平台和网络用途拆成多个系列：洛杉矶有中国优化、双 ISP IP、Intel 性能型、Ryzen 9 性能型、国际网络和 VDS；香港、东京、大阪则提供不同硬件与网络定位的节点；德国还包括法兰克福和 Falkenstein 等欧洲产品。

从品牌当前公开的产品目录看，主要销售地区包括香港、东京、大阪、洛杉矶和德国法兰克福；客户端产品目录还列出 Falkenstein Intel VPS。DigVPS 历史档案另有 Berlin AMD VPS 等测试记录。地区、产品名称和上架状态会随时间调整，因此本文将当前品牌产品说明与历史测评记录分开整理，避免把旧产品当成仍在售的型号。

品牌资料显示，ZgoShop, Inc. 于 2021 年在美国特拉华州注册，ZgoCloud 自有网络 ASN 为 AS197767，并与 NTT、Orange、Cogent 等国际运营商互联。品牌当前介绍的机房覆盖香港、东京、大阪、洛杉矶和法兰克福；其基础设施说明还提到 Equinix 托管、1+1 冗余供电、RAID1 与异地恢复能力，并提供全天候工单支持。这些属于品牌公开的基础设施与服务说明，不等于每一台 VPS 都具有独立物理资源或可用性 SLA，具体服务保障仍需看对应产品条款。

ZgoCloud 官方资料目前强调第四代 AMD EPYC 与 Intel Xeon Scalable 平台、PCIe 5.0、DDR5 ECC、NVMe 存储。不同产品并不都使用同一代 CPU 或相同磁盘规格：例如香港 AMD VPS 的历史套餐使用 EPYC 7002 与 DDR4，而大阪 AMD Performance VPS 产品资料列出 EPYC 9354P、DDR5 ECC 和 PCIe 4.0 NVMe。选购时应以具体系列的硬件清单为准，不能把品牌首页的最新硬件介绍套用到全部旧型号。

## 产品目录与地区导航 {#product-directory}

- **香港**：[HongKong AMD VPS](#hongkong)
- **德国**：[Frankfurt AMD VPS](#frankfurt)、[Berlin AMD VPS 历史测试](#berlin)、[Falkenstein Intel VPS](#falkenstein)
- **日本**：[Tokyo Intel VPS](#tokyo)、[Osaka AMD Performance VPS](#osaka-epyc)、[Osaka Ryzen 9 Performance VPS](#osaka-ryzen)
- **美国洛杉矶**：[AMD Optimised VPS](#la-optimised)、[ISP 双 ISP IP VPS](#la-isp)、[AMD/Intel VPS](#la-amd-intel)、[Intel Performance VPS](#la-intel)、[Ryzen 9 Performance VPS](#la-ryzen)、[Global VPS](#la-global)、[AMD VDS](#la-vds)、[AMD Performance VPS](#la-performance)
- **网络与选购**：[线路类型区别](#network-types)、[IP 地址属性](#ip-address)、[硬件与磁盘性能](#hardware)、[选购建议](#selection)、[购买前核对事项](#checklist)

## 香港 AMD VPS：BGP 网络与基础优化 {#hongkong}

HongKong AMD VPS 是 ZgoCloud 较早推出的香港产品，历史套餐使用 AMD EPYC 7002 系列处理器、NVMe SSD 和 BGP 网络，产品说明将其定位为面向中国访问的优化 VPS。香港套餐的端口规格为 100 Mbps，月流量从 500 GB 到 2 TB，采用上传与下载合计计量。它的配置与带宽定位偏向轻量网站、远程管理和小型应用，不适合仅凭“香港机房”就预期获得高带宽下载体验。

| 型号 | CPU | 内存 | NVMe | 月流量（双向） | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Specials - Starter | 1核 | 1 GB | 10 GB | 500 GB | 100 Mbps |
| Starter | 1核 | 1 GB | 10 GB | 500 GB | 100 Mbps |
| Specials - Standard | 2核 | 2 GB | 20 GB | 1 TB | 100 Mbps |
| Standard | 2核 | 2 GB | 20 GB | 1 TB | 100 Mbps |
| Pro | 3核 | 3 GB | 30 GB | 1.5 TB | 100 Mbps |
| Premium | 4核 | 4 GB | 50 GB | 2 TB | 100 Mbps |

历史参测型号为 Specials - Starter，评级 E4（尚可）。2025 年 8 月测试记录显示 IPv4 去回程为电信 CN2/163、移动 CMI/CMI、联通 4837/4837。电信去程走 CN2，而移动与联通主要走各自普通骨干路径。该测试说明香港节点的线路并非三网完全相同，判断访问质量时应分别测试电信、移动和联通。

## 德国法兰克福 AMD VPS：AS9929 优化路由 {#germany}

### DE Frankfurt AMD VPS {#frankfurt}

品牌当前客户端产品目录列有 DE Frankfurt AMD VPS，产品说明为 AMD EPYC 7002、NVMe SSD 和 9929 Advanced Network Routing，定位为中国方向优化网络。套餐规格以 1 至 4 核为主，月流量采用双向计量。Starter 与 Standard 适合轻量业务，Pro、Premium 提供更多内存和磁盘空间。

| 型号 | CPU | 内存 | NVMe | 月流量（双向） | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Starter | 1核 | 1 GB | 10 GB | 1 TB | 200 Mbps |
| Standard | 2核 | 2 GB | 20 GB | 2 TB | 200 Mbps |
| Pro | 3核 | 4 GB | 50 GB | 2 TB | 300 Mbps |
| Premium | 4核 | 6 GB | 80 GB | 2 TB | 300 Mbps |

历史测评中 Berlin AMD VPS 的 Starter 曾获得 E4+ 评级，IPv4 去回程为电信 163/9929、移动 CMI/9929、联通 9929/9929。该结果对应 Berlin 历史测试节点，不能直接替代当前 Frankfurt 产品的实时路由数据。

### Berlin AMD VPS：历史测试档案 {#berlin}

DE Berlin AMD VPS 在历史测评中采用 AMD EPYC 7002、NVMe SSD 和 9929 路由优化。测试型号 Specials - Starter，历史评级 E4+（尚可），IPv4 去回程为电信 163/9929、移动 CMI/9929、联通 9929/9929。

| 套餐型号 | CPU | 内存 | 磁盘 | 流量（双向） | 带宽 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| Berlin AMD VPS Premium | 4 核 | 6 GB | 80 GB | 2 TB | 300 Mbps | 历史产品记录 |
| Specials Starter（历史参测型号） | 待核实 | 待核实 | 待核实 | 待核实 | 待核实 | 参考资料未提供该测试档位的完整参数 |


需要注意，品牌当前公开产品目录显示的是 Frankfurt AMD VPS，而不是 Berlin AMD VPS。这里保留 Berlin 资料是为了让旧测试结果有对应的历史档案，不代表 Berlin 节点当前仍可下单。选择德国服务器时，应先确认实际城市和机房，再对照具体套餐路由。

### Falkenstein Intel VPS {#falkenstein}

Falkenstein Intel VPS 的产品介绍列出 Intel Xeon Gold 5412U、NVMe SSD 和国际网络，定位与 Frankfurt 中国优化系列不同。客户端目录明确提示该产品采用 International network，不针对中国大陆优化；如果主要访客在中国大陆，不应仅凭德国节点或 Intel CPU 选择它。

| 套餐型号 | CPU | 内存 | 磁盘 | 流量（双向） | 带宽 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| Starter | 1 核 | 1 GB | 20 GB | 2 TB | 1 Gbps | 国际网络 |
| Standard | 2 核 | 2 GB | 40 GB | 4 TB | 1 Gbps | 国际网络 |


测试记录评级 E4（尚可），IPv4 去回程为电信 163/163、移动 CMI/CMI、联通 4837/4837。2025 年 4 月的历史测试认为 CPU 性能不错，磁盘 I/O 一般，IP 并非德国原生。

## 日本 VPS：东京 Intel 与大阪 AMD {#japan}

### Tokyo Intel VPS {#tokyo}

Tokyo Intel VPS 采用 Intel Xeon Gold 6248、NVMe SSD 和 BGP 网络，品牌产品说明定位为中国优化。历史套餐带宽为 100 Mbps，月流量从 500 GB 到 2 TB。与大阪高性能 AMD 产品相比，东京 Intel 更偏向基础配置和传统 VPS 使用场景。

| 型号 | CPU | 内存 | NVMe | 月流量（双向） | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Starter | 1核 | 1 GB | 10 GB | 500 GB | 100 Mbps |
| Standard | 2核 | 2 GB | 20 GB | 1 TB | 100 Mbps |
| Pro | 3核 | 3 GB | 30 GB | 1.5 TB | 100 Mbps |
| Premium | 4核 | 4 GB | 50 GB | 2 TB | 100 Mbps |

历史参测型号 Specials - Starter，评级 E4+（尚可）。IPv4 去回程记录为电信 163/163、移动 CMI/CMI、联通 4837/10099。东京产品的历史路由并非三网使用相同上游，建议按本地运营商测试实际体验。

### Osaka AMD Performance VPS：EPYC 9354P {#osaka-epyc}

Osaka AMD Performance VPS 使用 AMD EPYC 9354P，产品资料列出 DDR5 ECC、PCIe 4.0 NVMe 和 IIJ 网络。官方产品说明特别注明 IIJ 网络不等于中国大陆优化线路，因此不宜把它当作 CN2 GIA 或三网精品回程产品。其硬件规格较新，适合关注 CPU、内存和 NVMe 性能，同时目标用户位于日本或国际网络的业务。

| 型号 | CPU | 内存 | NVMe | 月流量 | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Starter | 1核 | 1 GB DDR5 ECC | 20 GB | 1 TB | 400 Mbps |
| Standard | 2核 | 2 GB DDR5 ECC | 40 GB | 1 TB | 800 Mbps |
| Pro | 3核 | 4 GB DDR5 ECC | 80 GB | 1 TB | 800 Mbps |

历史测试型号 Specials - Standard，评级 E4（尚可），IPv4 去回程为电信 IIJ/IIJ、移动 CMI/IIJ、联通 IIJ/IIJ。较早测试记录提到晚高峰出现过丢包，移动单线程速度表现较好，但联通上行曾有明显限速现象。旧测试时间较早，不能作为当前服务质量保证；日本节点应重点观察晚高峰延迟和持续吞吐。

### Osaka AMD Ryzen9 Performance VPS {#osaka-ryzen}

大阪 Ryzen9 系列采用 AMD Ryzen 9 7950X，搭配 NVMe 存储和 IIJ 网络。与 EPYC 9354P 产品相比，这款更强调高频桌面级处理器的单核性能，适合编译、轻量数据库、应用服务和对 CPU 响应速度敏感的任务。官方当前目录将其列为 IIJ 国际网络产品，并明确不针对中国大陆优化。

| 型号 | CPU | 内存 | NVMe | 月流量 | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Specials - Lite | 1核 | 512 MB | 15 GB | 700 GB | 400 Mbps |
| Specials - Starter | 1核 | 1 GB | 20 GB | 1 TB | 800 Mbps |
| Starter | 1核 | 1 GB | 20 GB | 1 TB | 800 Mbps |
| Standard | 2核 | 2 GB | 40 GB | 2 TB | 800 Mbps |

参测型号 Specials - Starter，历史评级 E4（尚可）。IPv4 去回程为电信 IIJ/IIJ、移动 CMI/IIJ、联通 IIJ/IIJ。2026 年 9 月更新认为 CPU 与磁盘性能依旧较强，整体状态平稳，但日本非精品线路面向中国大陆的优化效果有限。若目标用户主要在中国大陆，需要把晚高峰延迟、丢包和实时速率作为重点判断指标。

## 美国洛杉矶 VPS：多种线路与硬件系列 {#united-states}

### Los Angeles AMD Optimised VPS：CN2 GIA、9929 与 CMIN2 {#la-optimised}

该系列采用 AMD EPYC 7002、NVMe SSD，产品定位为 China Premium Optimised，网络组合包含电信 CN2 GIA、联通 9929 和移动 CMIN2。历史资料中套餐端口为 200 Mbps，入门型号为 1 核、1 GB 内存、10 GB NVMe、500 GB 双向流量。其卖点是三网分别采用精品网络方向，而不是单一运营商优化。

| 型号 | CPU | 内存 | NVMe | 月流量（双向） | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Specials - Starter | 1核 | 1 GB | 10 GB | 500 GB | 200 Mbps |
| Starter | 1核 | 1 GB | 10 GB | 500 GB | 200 Mbps |
| Specials - Standard | 2核 | 2 GB | 20 GB | 1 TB | 200 Mbps |
| Standard | 2核 | 2 GB | 20 GB | 1 TB | 200 Mbps |
| Pro | 3核 | 3 GB | 30 GB | 1.5 TB | 200 Mbps |
| Premium | 4核 | 4 GB | 50 GB | 2 TB | 200 Mbps |

参测型号 Specials - Standard，历史评级 E3-（良好）。2026 年 3 月测试记录的 IPv4 去回程为电信 CN2/CN2、移动 CMIN2/CMIN2、联通 9929/9929。记录认为性能不错，三网各自有精品网络路径，但带宽端口相对保守。对于持续上传或大流量下载业务，200 Mbps 的端口规格需要纳入考虑。

### Los Angeles ISP VPS：双 ISP IP {#la-isp}

ISP VPS 是一个需要特别理解产品边界的系列。品牌说明中明确指出，双 ISP IP 属于数据中心托管地址，并非住宅宽带 IP；部分 IP 数据库可能将地址识别为双 ISP，也可能因用户使用情况出现定位到中国大陆的情况。品牌同时说明，从洛杉矶到中国方向使用 9929、CMIN2 等优质线路，但从中国到洛杉矶的反向路径并不做同样优化，以维持 ISP 属性。因此它不是典型的三网双向优化 VPS。

| 型号 | CPU | 内存 | NVMe | 月流量（双向） | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Specials - Starter | 1核 | 1 GB | 10 GB | 500 GB | 100 Mbps |
| Starter | 1核 | 1 GB | 10 GB | 500 GB | 100 Mbps |
| Specials - Standard | 2核 | 2 GB | 20 GB | 1 TB | 100 Mbps |
| Standard | 2核 | 2 GB | 20 GB | 1 TB | 100 Mbps |
| Pro | 3核 | 3 GB | 30 GB | 1.5 TB | 200 Mbps |
| Premium | 4核 | 4 GB | 50 GB | 2 TB | 200 Mbps |

参测型号 Specials - Starter，历史评级 E4+（尚可）。IPv4 去回程为电信 163/9929、移动 CMI/CMIN2、联通 4837/9929。2026 年 5 月的记录认为 IP 质量表现较好，硬件性能尚可。购买前需要确认自己的用途是否真的需要双 ISP 属性，并接受去程和回程线路不对称、IP 数据库识别不一致以及相关退款限制。

### Los Angeles AMD/Intel VPS：EPYC 7003 或 Xeon Gold {#la-amd-intel}

该系列采用 AMD EPYC 7003 或 Intel Xeon Gold 平台，产品说明为 NVMe SSD、9929 与 CMIN2 中国优化网络。它的配置跨度比 AMD Optimised VPS 更大，套餐内存从 1 GB 到 8 GB，带宽从 200 Mbps 到 500 Mbps，适合对内存和计算资源有不同需求的建站、应用和开发环境。

| 型号 | CPU | 内存 | NVMe | 月流量（双向） | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Specials - Lite | 1核 | 1 GB | 20 GB | 600 GB | 200 Mbps |
| Specials - Starter | 1核 | 2 GB | 30 GB | 1 TB | 300 Mbps |
| Specials - Standard | 2核 | 3 GB | 50 GB | 2 TB | 300 Mbps |
| Starter | 1核 | 2 GB | 30 GB | 1 TB | 300 Mbps |
| Standard | 2核 | 3 GB | 50 GB | 2 TB | 300 Mbps |
| Pro | 3核 | 4 GB | 80 GB | 2 TB | 300 Mbps |
| Premium | 4核 | 6 GB | 100 GB | 2 TB | 300 Mbps |
| Ultra | 6核 | 8 GB | 120 GB | 2 TB | 500 Mbps |

历史测试型号 Specials - Starter，评级 E4（尚可），IPv4 去回程为电信 CN2/9929、移动 CMI/CMIN2、联通 4837/9929。记录显示 IP 解锁能力较好，电信单线程下载表现不错，但三网去程曾以普通骨干线路为主，高峰期体验和上行速度可能受到影响。

### Los Angeles Intel Performance VPS：Xeon Platinum 8452Y {#la-intel}

Intel Performance VPS 采用 Intel Xeon Platinum 8452Y，定位为高性能 Intel 计算节点，网络说明为 9929 与 CMIN2。与 AMD EPYC 7003 系列相比，该产品更适合对 Intel 平台有明确要求、希望使用较高单核或多核性能的用户。

| 型号 | CPU | 内存 | NVMe | 月流量（双向） | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Specials - Lite | 1核 | 768 MB | 15 GB | 600 GB | 200 Mbps |
| Specials - Starter | 1核 | 1 GB | 20 GB | 1 TB | 300 Mbps |
| Starter | 1核 | 1 GB | 20 GB | 1 TB | 300 Mbps |
| Standard | 2核 | 2 GB | 40 GB | 2 TB | 300 Mbps |
| Pro | 3核 | 4 GB | 80 GB | 2 TB | 300 Mbps |
| Premium | 4核 | 6 GB | 100 GB | 2 TB | 300 Mbps |
| Ultra | 6核 | 8 GB | 120 GB | 2 TB | 500 Mbps |

参测型号 Specials - Starter，历史评级 E4（尚可）。2025 年 11 月更新记录显示移动回程恢复 CMIN2，联通回程调整为双程 9929；此前测试也曾发现去程路由出现变化，产品标注与实际路径不一定始终一致。对于网络敏感业务，不能只看产品系列名称，需要以实时路由为准。

### Los Angeles Ryzen9 Performance VPS：Ryzen 9 7950X {#la-ryzen}

Ryzen9 Performance VPS 使用 AMD Ryzen 9 7950X，搭配 NVMe 存储和 9929、CMIN2 网络。该系列面向希望使用高频 CPU 的应用，适合编译、轻量数据库、游戏服务端和对单核性能有要求的工作负载。

| 型号 | CPU | 内存 | NVMe | 月流量（双向） | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Specials - Lite | 1核 | 512 MB | 15 GB | 500 GB | 200 Mbps |
| Specials - Starter | 1核 | 1 GB | 25 GB | 1 TB | 500 Mbps |
| Starter | 1核 | 1 GB | 25 GB | 1 TB | 500 Mbps |
| Specials - Standard | 2核 | 2 GB | 40 GB | 2 TB | 500 Mbps |
| Standard | 2核 | 2 GB | 40 GB | 1 TB | 500 Mbps |

参测型号 Specials - Lite，历史评级 E4（尚可）。2026 年 1 月更新记录显示电信回程从 CN2 调整为 9929；更早测试中曾出现网络波动、延迟上升和短时断流反馈。历史记录还提到优化套餐补货并不稳定。对持续在线的生产环境，建议先确认实际库存、当前路由和晚高峰表现。

### Los Angeles Global VPS：国际网络 {#la-global}

Global VPS 采用 AMD EPYC 7002 系列与 NVMe SSD，定位为国际网络，不以中国大陆优化为卖点。它更适合国际访客、开发测试和普通海外网站，不应与 CN2 GIA 或 9929/CMIN2 优化产品直接比较。

| 型号 | CPU | 内存 | NVMe | 月流量（双向） | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Specials - Lite | 1核 | 512 MB | 15 GB | 1 TB | 1 Gbps |
| Specials - Basic | 1核 | 768 MB | 18 GB | 1.5 TB | 1 Gbps |
| Specials - Starter | 1核 | 1 GB | 20 GB | 2 TB | 1 Gbps |
| Specials - Standard | 2核 | 2 GB | 40 GB | 4 TB | 1 Gbps |
| Starter | 1核 | 1 GB | 20 GB | 2 TB | 1 Gbps |
| Standard | 2核 | 2 GB | 40 GB | 4 TB | 1 Gbps |
| Pro | 3核 | 4 GB | 60 GB | 6 TB | 1 Gbps |
| Premium | 4核 | 6 GB | 80 GB | 8 TB | 1 Gbps |

历史参测型号 Specials - Standard，评级 E4（尚可），IPv4 去回程为电信 163/163、移动 CMI/CMI、联通 4837/4837。历史 IP 解锁结果曾有变化，说明流媒体和地区识别不能长期依赖单次测试。若业务需要特定国家的 IP 归属或平台解锁，应在部署前自行核对 IP 数据库和目标服务的识别结果。

### Los Angeles AMD VDS：独立资源型产品 {#la-vds}

AMD VDS 使用 AMD EPYC 7003 系列、NVMe SSD 和国际网络，产品说明强调 Fair Use，并支持安装 Windows。与普通 VPS 相比，VDS 更适合需要较多 CPU、内存和磁盘资源的应用，但“独立资源”仍需结合实际宿主机策略和资源分配说明理解，不代表所有硬件完全独占。

| 型号 | CPU | 内存 | NVMe | 月流量（双向） | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Specials - Starter | 2核 | 4 GB | 60 GB | 10 TB | 1 Gbps |
| Specials - Standard | 4核 | 8 GB | 150 GB | 20 TB | 1 Gbps |
| Starter | 2核 | 4 GB | 60 GB | 10 TB | 1 Gbps |
| Standard | 4核 | 8 GB | 150 GB | 20 TB | 1 Gbps |
| Specials - Pro | 8核 | 16 GB | 250 GB | 20 TB | 2 Gbps |
| Pro | 8核 | 16 GB | 250 GB | 20 TB | 2 Gbps |
| Specials - Premium | 12核 | 24 GB | 500 GB | 20 TB | 2 Gbps |
| Premium | 12核 | 24 GB | 500 GB | 20 TB | 2 Gbps |

历史参测型号 Specials - Standard，评级 E5（一般），IPv4 和 IPv6 去回程均记录为电信 163/163、移动 CMI/CMI、联通 4837/4837。历史评测指出该系列适合需要较长时间运行、资源需求更高的应用，但实际性能仍会受到宿主机邻居负载、Fair Use 规则和磁盘 I/O 的影响。

### Los Angeles AMD Performance VPS：EPYC 7003 {#la-performance}

AMD Performance VPS 采用 EPYC 7003 系列，网络定位为中国优化，产品资料强调 CMIN2。与 Los Angeles AMD Optimised VPS 相比，该系列硬件平台更新，套餐带宽可到 1 Gbps，但历史测试路由曾出现电信与联通回程调整。该系列适合关注 AMD EPYC 7003、资源规格和移动网络体验的用户。

| 型号 | CPU | 内存 | NVMe | 月流量（双向） | 带宽 |
| --- | --- | --- | --- | --- | --- |
| Specials - Lite | 1核 | 1 GB | 20 GB | 600 GB | 500 Mbps |
| Specials - Starter | 1核 | 2 GB | 30 GB | 1 TB | 1 Gbps |
| Starter | 1核 | 2 GB | 30 GB | 1 TB | 1 Gbps |
| Standard | 2核 | 3 GB | 50 GB | 2 TB | 1 Gbps |
| Pro | 3核 | 4 GB | 80 GB | 2 TB | 1 Gbps |
| Premium | 4核 | 6 GB | 100 GB | 2 TB | 1 Gbps |
| Ultra | 6核 | 8 GB | 120 GB | 2 TB | 1 Gbps |

参测型号 Specials - Starter，历史评级 E4+（尚可）。IPv4 去回程为电信 CN2/9929、移动 CMIN2/CMIN2、联通 9929/9929；IPv6 记录为电信 163/163、移动 CMIN2/CMI、联通 163/4837。2025 年 11 月的更新记录显示电信和联通 IPv4 回程调整为 9929，IPv6 回程也发生变化。旧数据反映的是当时的线路状态，部署前需要重新检查。

## ZgoCloud 的线路类型怎么区分 {#network-types}

**CN2 GIA** 主要对应中国电信的优质国际网络路径。洛杉矶 AMD Optimised VPS 的历史记录中，电信去回程均出现 CN2；但移动和联通分别使用 CMIN2、9929，不能把它描述成三网 CN2。

**AS9929** 常用于中国联通优质网络方向。德国 Frankfurt 产品和部分洛杉矶产品强调 9929 路由，实际去程和回程仍可能不同。联通用户应特别查看本地到海外的去程是否进入 9929，而不仅仅看回程。

**CMIN2** 是中国移动的精品网络。部分洛杉矶产品将 CMIN2 作为移动方向的重要上游。若主要用户使用中国移动宽带或手机网络，需要单独测试移动晚高峰的延迟、丢包和下载速度。

**IIJ** 是日本常见的国际网络运营商。大阪产品使用 IIJ，但官方客户端明确提示其不针对中国大陆优化。IIJ 网络适合日本本地或国际互联需求，不应因为日本节点距离中国较近就认定访问一定快。

**国际网络** 主要面向全球普通访问，不承诺中国大陆方向的专门优化。Falkenstein Intel VPS、Los Angeles Global VPS 和 AMD VDS 等产品属于这一定位，适合海外用户或对大陆路由没有特殊要求的业务。

## 双 ISP IP、原生 IP 与数据中心 IP {#ip-address}

ZgoCloud 的 Los Angeles ISP VPS 需要特别注意 IP 属性。官方说明双 ISP IP 是托管在数据中心的地址，并非住宅宽带 IP；不同 IP 数据库可能显示为 Dual ISP，也可能因历史使用和定位数据库差异出现不同国家或地区的结果。双 ISP 属性不等于家庭宽带属性，也不代表所有流媒体、广告平台或风控系统都会将其识别为住宅用户。

品牌同时说明该产品的出站方向（洛杉矶到中国）使用 9929、CMIN2 等优质线路，而中国到洛杉矶的回程不采用相同优化路径。这种不对称是产品设计的一部分，适合明确需要特定 ISP 属性且了解线路限制的用户，不适合要求三网双向低延迟的普通建站场景。

判断原生 IP 时，应分别检查 IP 注册地、BGP 宣告、WHOIS、地理数据库、反向解析和实际服务识别结果。服务器机房位于洛杉矶，不代表分配的 IPv4 一定是美国原生；同样，某个数据库定位到中国或其他地区，也不一定能代表全部平台的判断结果。

## ZgoCloud VPS 的 CPU、NVMe 与带宽如何选择 {#hardware}

ZgoCloud 的产品线覆盖多代 AMD EPYC、AMD Ryzen 9 和 Intel Xeon。AMD EPYC 7002/7003 适合常见云服务器负载；Ryzen 9 7950X 更偏高频计算；Intel Xeon Platinum 8452Y 面向需要 Intel 平台的场景；EPYC 9354P 与 DDR5 ECC 则出现在大阪 AMD Performance 产品中。不同系列的 CPU 代际、内存类型和磁盘接口并不相同，不能只按“AMD VPS”或“Intel VPS”名称判断性能。

NVMe SSD 也不代表所有型号的随机 I/O、持续写入和磁盘延迟相同。数据库、邮件服务、缓存和大量小文件业务，建议在实际实例上测试 4K 随机读写、队列深度和持续写入表现。若是普通网站、轻量 API 或开发环境，则可根据内存占用和流量额度选择。

带宽也需要与流量分开看。100 Mbps、200 Mbps、300 Mbps、1 Gbps 是端口速率或产品限速；500 GB、1 TB、2 TB 等是月流量配额。端口较高但月流量很少，未必适合大文件下载；月流量较高但端口受限，也不代表可以长期跑满。表格中 In+Out 表示上传和下载合计计量，VDS 产品另有 Fair Use 使用规则。

## ZgoCloud / ZgoVPS 怎么选：按用途区分 {#selection}

- **中国大陆访问为主的网站：** 可以比较洛杉矶 AMD Optimised、AMD/Intel、AMD Performance 和德国 Frankfurt AMD VPS。选择前先看本地三网去回程，不要只凭“China Optimised”字样判断。
- **中国移动用户较多：** 重点比较 CMIN2 路由产品，并在移动网络晚高峰测试丢包和下载速度。
- **中国联通用户较多：** 可关注 9929 路由产品，德国 Berlin 历史测试曾表现出对联通较适配，但当前应以 Frankfurt 实际节点为准。
- **电信用户较多：** 洛杉矶 AMD Optimised 历史记录中电信双向 CN2；但不同时间可能发生路由调整，建议重新测试。
- **需要双 ISP IP 属性：** 选择 ISP VPS 前，先确认数据中心 IP 与住宅 IP 的差别，并接受去回程不对称及退款限制。
- **日本本地或国际业务：** 大阪 AMD Performance、Ryzen9 Performance 可按 CPU 性能选择；它们使用 IIJ，不是中国大陆精品优化线路。
- **日本基础 VPS：** Tokyo Intel VPS 的配置和端口相对保守，适合轻量服务；购买前核对库存，因为历史测试时部分型号曾缺货。
- **欧洲业务：** Frankfurt AMD VPS 面向 9929 优化方向；Falkenstein Intel VPS 是国际网络，适合不同访问目标，二者不要混为同一种线路。
- **需要 Windows 或更高资源：** 可评估洛杉矶 AMD VDS，先确认 Windows 安装方式、授权责任、Fair Use 和资源分配规则。

## 购买 ZgoCloud VPS 前需要核对的事项 {#checklist}

1. **核对实际机房。** 当前品牌产品目录列出香港、东京、大阪、洛杉矶和法兰克福，客户端还列有 Falkenstein。历史 Berlin 测试不代表 Berlin 仍在售。
2. **确认网络用途。** CN2 GIA、9929、CMIN2、IIJ 和国际网络的目标不同，先确定主要访客的运营商与国家。
3. **检查去程和回程。** 不要只看单方向路由，尤其 ISP VPS 明确采用不对称网络。
4. **核对 IP 属性。** 双 ISP IP 是数据中心托管地址，不等于住宅宽带；原生 IP 和地理定位也应分别核实。
5. **看清流量口径。** 多数套餐按 In+Out 统计，上传、下载都会占用配额；VDS 还需关注 Fair Use。
6. **确认端口限制。** 香港产品历史端口为 100 Mbps，洛杉矶优化系列常见 200 至 500 Mbps，其他系列可能达到 1 Gbps 或更高。
7. **核对 CPU 与内存。** EPYC、Ryzen 9、Xeon 不同代际差异较大，轻量网站和高并发数据库的资源需求也不同。

1. **了解退款规则。** 部分国际网络、IIJ 和 ISP IP 产品明确注明相关网络定位或 IP 属性原因不支持退款，购买前应阅读适用条款。
2. **先做业务测试。** 生产环境上线前，验证 SSH、重启、磁盘性能、网络稳定性、备份恢复和服务支持流程。

ZgoCloud（ZgoVPS）的产品特点是系列划分细，既有面向中国大陆方向的 CN2 GIA、9929、CMIN2 产品，也有日本 IIJ、德国国际网络、双 ISP IP 和 VDS。它的选择空间比较大，但不同产品之间的网络定位差别也很明显。真正需要比较的是具体机房、CPU 型号、月流量、端口上限和 IP 属性，而不是简单地把所有产品都归为“高配优化 VPS”。

本页把品牌当前公开目录中的产品说明与历史测试记录分开呈现。资料整理日期：2026-12-26。

## ZgoCloud 产品系列与 IP 类型的判断重点 {#provider-assessment}

ZgoCloud 的产品跨度较大，既有面向中国大陆方向的 CN2 GIA、AS9929、CMIN2，也有日本 IIJ、国际网络、双 ISP IP 和 VDS。CPU 平台同样存在 AMD EPYC、Ryzen 与 Intel Xeon 等差异。比较时应把网络定位、处理器代际、磁盘类型、流量口径和 IP 属性放在同一张核对清单中，不能把“优化 VPS”“双 ISP”或“高性能”当成统一规格。

双 ISP 地址通常描述网络运营商或地址归属特征，不等于家庭宽带接入；原生 IP、广播 IP 和数据库中的地理定位也不是同一个概念。若业务依赖平台风控、地区识别或特定运营商入口，应先取得实际 IP 后交叉检测，并确认更换 IP 的规则。历史 Berlin 测试、已调整线路和当前产品目录要分开理解，不能把历史存在过的节点当作当前可用节点。

## ZgoCloud / ZgoVPS 选型时容易混淆的地方 {#deployment-notes}

ZgoCloud 的产品覆盖香港、德国、日本和美国，处理器平台与网络类型差异较大。比较时应把“机房地区、CPU 平台、线路方向、IP 类型”拆开判断，不能因为两个产品都标注 AMD 或双 ISP，就认为它们适合相同的业务。

- **处理器代际比品牌名称更有意义。** EPYC、Ryzen 和 Xeon 跨越多个代际，核心数相同也可能存在单核性能、缓存和内存带宽差异。数据库和高并发程序还需要观察持续负载下的频率表现。
- **日本 IIJ 与大陆优化线路不是一回事。** IIJ 主要体现日本及国际互联方向，不能直接等同于 CN2 GIA、9929 或 CMIN2。若用户在中国大陆，应检查实际路由是否绕行。
- **双 ISP 不等于住宅宽带。** 双 ISP 描述 IP 或上游网络特征，不代表服务器接入的是家庭宽带。媒体识别、地区数据库和平台风控结果也可能因数据库不同而不同。
- **VDS 资源要看实际分配。** 除 CPU 和内存外，还应核对磁盘是否独立、虚拟化方式、资源共享策略及 Fair Use 规则，尤其是持续高负载场景。

## ZgoCloud VPS 常见问题 {#faq}

### ZgoCloud 和 ZgoVPS 是不同服务商吗？

本页按 ZgoCloud 品牌及用户常用的 ZgoVPS 搜索名称整理同一组产品资料。搜索时可能出现不同写法，判断具体产品仍应以型号、机房和产品说明为准。

### 9929、CN2 GIA 和 CMIN2 哪条线路更好？

没有适用于所有用户的统一答案。它们对应不同运营商网络和互联路径，实际表现还受到去程、回程、地区和时段影响。应先确认访客来自电信、联通还是移动，再用对应网络测试延迟、丢包和吞吐。

### 日本 IIJ 节点适合中国大陆建站吗？

要看实际路由和用户所在地区。IIJ 具有日本及国际网络属性，但不应直接视为中国大陆优化线路。如果网站主要服务大陆访客，应检查三网去程和回程，并在晚高峰测试页面加载和接口响应。

### 双 ISP IP 是否等于住宅 IP？

不等于。双 ISP 主要说明地址或网络侧的运营商特征；住宅 IP 则涉及地址类型和上游接入属性。即使某个 IP 在部分数据库中显示为住宅或家宽，也不能保证所有平台都采用相同识别结果。

### 为什么同一产品的线路测试会发生变化？

上游互联、路由策略、网络拥塞、IP 段调整和机房维护都可能影响路径。历史记录只能反映特定型号在特定日期的测试结果。若业务对线路敏感，应在实例开通后重新做 MTR、TCP 连通性和多时段测速。
