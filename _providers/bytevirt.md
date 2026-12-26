---
name: "ByteVirt（字节虚拟）"
provider_id: "bytevirt"
permalink: /idc/bytevirt.html
description: "ByteVirt 海外 VPS 产品资料，覆盖美国洛杉矶、香港、日本、新加坡、台湾和土耳其节点，整理 CN2 GIA、Elite、Signature、Premium、ISP、Lite 与标准 KVM 系列的套餐配置、参数及历史线路测试。"
regions: ["美国", "香港", "台湾", "日本", "新加坡", "土耳其"]
categories: ["VPS", "KVM云服务器", "CN2 GIA线路", "优化线路", "ISP节点", "大流量服务器", "IPv6"]
updated: "2026-12-26"
plans:
  - "LA-China Optimized CN2 GIA"
  - "LA-China Optimized Elite"
  - "LA-China Optimized Signature"
  - "LA-China Optimized"
  - "VPS-US-KVM"
  - "HK-ISP VPS"
  - "VPS-HK-KVM"
  - "VPS-HK-KVM-Lite"
  - "VPS-TW-KVM-Lite"
  - "JP-China Optimized"
  - "JP-ISP VPS"
  - "VPS-JP-KVM DC1"
  - "VPS-JP-KVM DC3"
  - "VPS-JP-KVM-Lite"
  - "SG-China Optimized"
  - "VPS-SG-KVM"
  - "VPS-TR-KVM"
tests:
  - "LA-China Optimized CN2 GIA，2026-05-15"
  - "LA-China Optimized Elite，2026-02-16"
  - "LA-China Optimized Signature，2026-08-27"
  - "LA-China Optimized，2026-11-08"
  - "VPS-US-KVM，2024-09-13"
  - "HK-ISP VPS，2026-01-03"
  - "VPS-HK-KVM，2026-11-07"
  - "VPS-HK-KVM-Lite，2026-11-06"
  - "VPS-TW-KVM-Lite，2025-02-09"
  - "JP-China Optimized，2025-10-05"
  - "JP-ISP VPS，2026-05-24"
  - "VPS-JP-KVM DC1，2025-05-08"
  - "VPS-JP-KVM DC3，2026-02-14"
  - "VPS-JP-KVM-Lite，2025-05-19"
  - "SG-China Optimized，2025-05-06"
  - "VPS-SG-KVM，2025-02-09"
  - "VPS-TR-KVM，2025-05-10"
---
ByteVirt 的产品并不是单一线路、单一机房的 VPS。现有资料覆盖美国洛杉矶、香港、日本、新加坡、台湾和土耳其，既有面向中国大陆访问优化的 CN2 GIA、Elite、Premium 系列，也有 ISP、Lite 和普通 KVM 产品。不同系列在网络上游、流量配额、端口带宽和 IP 属性方面差别较大，选购时需要先确定目标地区和业务用途，再比较具体型号。

套餐、库存、IP 和线路可能调整，页面未确认的信息不作推测。

## 产品目录与地区导航 {#product-directory}

- [产品资料与产品参数说明](#product-notes)
- [美国](#united-states)
- [洛杉矶 LA-China Optimized CN2 GIA](#la-cn2-gia)
- [洛杉矶 LA-China Optimized Elite](#la-elite)
- [洛杉矶 LA-China Optimized Signature](#la-signature)
- [洛杉矶 LA-China Optimized Premium](#la-premium)
- [洛杉矶 VPS-US-KVM 标准系列](#us-standard)
- [香港](#hongkong)
- [香港 HK-ISP VPS](#hk-isp)
- [香港 VPS-HK-KVM 标准系列](#hk-standard)
- [香港 VPS-HK-KVM-Lite](#hk-lite)
- [台湾](#taiwan)
- [台湾 VPS-TW-KVM-Lite](#tw-lite)
- [日本](#japan)
- [日本 JP-China Optimized](#jp-optimized)
- [日本 JP-ISP VPS](#jp-isp)
- [日本 VPS-JP-KVM DC1 标准系列](#jp-dc1)
- [日本 VPS-JP-KVM DC3](#jp-dc3)
- [日本 VPS-JP-KVM-Lite](#jp-lite)
- [新加坡](#singapore)
- [新加坡 SG-China Optimized](#sg-optimized)
- [新加坡 VPS-SG-KVM 标准系列](#sg-standard)
- [土耳其](#turkey)
- [土耳其 VPS-TR-KVM](#tr-standard)
- [ByteVirt 不同产品系列如何区分](#series-comparison)
- [线路、IP 与性能测试需要注意什么](#network-notes)
- [ByteVirt VPS 怎么选](#buying-guide)

## 产品资料与产品参数说明 {#product-notes}

ByteVirt 同一地区可能同时存在优化线路、ISP 和普通 KVM 产品。名称中出现 China Optimized，代表该产品在定位上强调中国大陆访问体验，但不等于所有运营商、所有地区和所有时段都能获得相同速度；CN2 GIA、CMIN2、9929、4837、163、NTT、IIJ 等路由记录也必须结合测试时间和去回程方向判断。

流量栏标注 In+Out 的产品按双向流量理解；带宽是端口规格，不代表持续下载速度。多数套餐资料提及可提供快照或备份，但具体保留周期和恢复方式仍需单独确认。

## 美国 {#united-states}

### 洛杉矶 LA-China Optimized CN2 GIA {#la-cn2-gia}

该系列定位于美国洛杉矶中国访问优化 VPS。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-CN2 GIA-LA | 1 核 | 512 MB | 15 GB | 500 GB | 100 Mbps |
| VPS-1024-KVM-CN2 GIA-LA | 1 核 | 1 GB | 20 GB | 1 TB | 300 Mbps |
| VPS-2048-KVM-CN2 GIA-LA | 2 核 | 2 GB | 40 GB | 2 TB | 500 Mbps |
| VPS-4C8G100G1T-KVM-CN2 GIA-LA | 4 核 | 8 GB | 100 GB | 1 TB | 500 Mbps |
| VPS-3072-KVM-CN2 GIA-LA | 3 核 | 3 GB | 60 GB | 3 TB | 500 Mbps |
| VPS-4096-KVM-CN2 GIA-LA | 4 核 | 4 GB | 100 GB | 4 TB | 500 Mbps |
| VPS-8C16G100G10T-KVM-CN2 GIA-LA | 8 核 | 16 GB | 100 GB | 10 TB | 500 Mbps |

以上型号来源资料均注明可自定义配置，并有快照或备份选项。参测型号为 VPS-1024-KVM-CN2 GIA-LA，来源页面评级 E3（良好），测试记录更新至 2026-05-15。

**线路与历史测试**

- IPv4 去程/回程：电信 CN2/CN2、移动 CMIN2/CN2、联通 4837/CN2。
- IPv6 去程/回程：电信未记录/9929、移动 CMIN2/CMIN2、联通 4837/9929。
- 2026-05-15 的更新记录将其与 DMIT 同类线路作对比，并指出该产品的延迟波动幅度略大。
- 2025-08-01 的早期记录提到 IPv4 三网 CN2 回程，后续计划交付 IPv6 的 9929 与 CMIN2 回程。

从线路标签看，该系列的主要卖点是 CN2 GIA 回程方向，但实际体验还取决于本地运营商入口、跨境拥塞和具体测试地区。若对延迟抖动敏感，建议不要只看单次 Ping，应在晚高峰连续观察丢包、抖动和 TCP 下载表现。

### 洛杉矶 LA-China Optimized Elite {#la-elite}

Elite 同样面向中国大陆访问优化，但套餐端口规格和 CN2 GIA 系列不同。来源页面记录其 IPv4 路由曾在 2026 年发生调整，因此历史测试需要按时间区分，不能将早期数据和更新后的线路混为一谈。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-1024-KVM-Elite-LA | 1 核 | 1 GB | 20 GB | 1 TB | 500 Mbps |
| VPS-2048-KVM-Elite-LA | 2 核 | 2 GB | 40 GB | 2 TB | 800 Mbps |
| VPS-3072-KVM-Elite-LA | 3 核 | 3 GB | 60 GB | 3 TB | 800 Mbps |
| VPS-4096-KVM-Elite-LA | 4 核 | 4 GB | 60 GB | 4 TB | 800 Mbps |
| VPS-8192-KVM-Elite-LA | 8 核 | 8 GB | 120 GB | 8 TB | 1 Gbps |
| VPS-16C16G-KVM-Elite-LA | 16 核 | 16 GB | 120 GB | 10 TB | 1 Gbps |

参测型号为 VPS-1024-KVM-Elite-LA，来源页面评级 E4（尚可）。

**线路与历史测试**

- 2026-02-16 更新后的 IPv4 去程/回程：电信 CN2/9929、移动 CMIN2/CMIN2、联通 9929/9929。
- 同次记录中的 IPv6：电信 163/CMIN2、移动 CMIN2/CMIN2、联通 4837/CMIN2。
- 更新说明提到电信去程由 163 调整为 CN2，移动双程升级为 CMIN2，联通去程由 4837 调整为 9929。
- 2025-02-18 的早期记录与后续路由并不完全相同，不能作为当前路由的替代依据。

Elite 的历史资料显示三网路由曾有优化调整，但线路更新并不自动代表所有地区的体验都同步提升。实际部署前应从自己的运营商测试回程，并关注晚高峰波动。

### 洛杉矶 LA-China Optimized Signature {#la-signature}

该系列与 CN2 GIA、Elite 的路线定位不同，历史测试记录中的三网回程以 4837 为主。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-1024-KVM-Signature-LA | 1 核 | 1 GB | 20 GB | 1 TB | 500 Mbps |
| VPS-2048-KVM-Signature-LA | 2 核 | 2 GB | 20 GB | 2 TB | 800 Mbps |
| VPS-3072-KVM-Signature-LA | 3 核 | 3 GB | 30 GB | 3 TB | 800 Mbps |
| VPS-4096-KVM-Signature-LA | 4 核 | 4 GB | 40 GB | 4 TB | 800 Mbps |

参测型号为 VPS-2048-KVM-Signature-LA，来源页面评级 E4（尚可），记录时间为 2026-08-27。

**线路与历史测试**

- IPv4 去程/回程：电信 163/4837、移动 9929/4837、联通 9929/4837。
- IPv6 去程/回程：电信 163/163、移动 CMI/CMI、联通 4387/4387（来源页面原记录）。
- 2026-08-27 的简评认为移动去程采用 9929 较少见，但三网回程以 4837 为主，属于不同于 CN2 GIA 的线路选择。

### 洛杉矶 LA-China Optimized Premium {#la-premium}

Premium 系列覆盖范围较广，从低配 VPS 到高流量、大端口型号都有。来源页面的流量均标注 In+Out，表示双向统计。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-Premium-LA | 1 核 | 500 MB | 15 GB | 1 TB | 500 Mbps |
| VPS-1024-KVM-Premium-LA | 1 核 | 1 GB | 20 GB | 2 TB | 500 Mbps |
| VPS-2048-KVM-Premium-LA | 2 核 | 2 GB | 20 GB | 4 TB | 800 Mbps |
| VPS-3072-KVM-Premium-LA | 3 核 | 3 GB | 30 GB | 6 TB | 800 Mbps |
| VPS-4096-KVM-Premium-LA | 4 核 | 4 GB | 40 GB | 8 TB | 800 Mbps |
| VPS-8192-KVM-Premium-LA | 4 核 | 8 GB | 50 GB | 8 TB | 800 Mbps |
| VPS-4096-KVM-Premium-LA-150G40T | 4 核 | 4 GB | 105 GB | 40 TB | 1 Gbps |
| VPS-10G-KVM-Premium-LA-200G100T | 10 核 | 10 GB | 200 GB | 100 TB | 1 Gbps |
| VPS-10G-KVM-Premium-LA-200G-330T | 10 核 | 10 GB | 200 GB | 330 TB | 10 Gbps |

参测型号为 VPS-1024-KVM-Premium-LA，来源页面评级 E4（尚可），最近一次记录为 2026-11-08。

**线路与历史测试**

- IPv4 去程/回程：电信 163/4837、移动 CMI/4837、联通 4837/4837。
- IPv6 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- 2026-11-08 更新记录认为线路没有明显变化，整体表现较为平稳。
- 2024-12-01 的历史记录提到 IP 段、CPU 和上游均曾变化，硬件与磁盘数据重新测试后出现改善；早期还记录过晚高峰波动。

Premium 的高流量套餐适合有明确流量需求的业务，但大流量并不等于高并发性能。若运行网站或数据库，还应重点看 CPU、内存和磁盘性能，而不只是流量额度与端口数字。

### 洛杉矶 VPS-US-KVM 标准系列 {#us-standard}

来源页面列出七档配置。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-US | 1 核 | 512 MB | 5 GB | 1.5 TB | 500 Mbps |
| VPS-1024-KVM-US | 1 核 | 1 GB | 10 GB | 2.5 TB | 500 Mbps |
| VPS-2048-KVM-US | 2 核 | 2 GB | 20 GB | 5 TB | 600 Mbps |
| VPS-4096-KVM-US | 2 核 | 4 GB | 40 GB | 15 TB | 800 Mbps |
| VPS-5120-KVM-US | 3 核 | 5 GB | 60 GB | 20 TB | 1 Gbps |
| VPS-8192-KVM-US | 4 核 | 8 GB | 80 GB | 15 TB | 800 Mbps |
| VPS-6144-KVM-US-6C | 6 核 | 6 GB | 60 GB | 20 TB | 1 Gbps |

参测型号为 VPS-1024-KVM-US，来源页面评级 E4（尚可），测试记录时间为 2024-09-13。

**线路记录**

- IPv4 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- IPv6 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- 历史简评将其定位为面向常规用途的美国 VPS 选择之一。

标准系列没有在资料中标注为 CN2 GIA 产品。若面向中国大陆用户，建议先确认目标地区的连接表现；如果主要服务北美用户或用于普通海外部署，则应结合应用所在区域和资源需求来判断。

## 香港 {#hongkong}

### 香港 HK-ISP VPS {#hk-isp}

HK-ISP 系列主要提供香港 ISP 节点，来源页面列出三档套餐。此类产品需要特别区分 IP 所属网络和线路质量：ISP 属性并不自动意味着所有运营商访问速度都更快，也不等于住宅宽带 IP。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-ISP-HK | 1 核 | 512 MB | 15 GB | 500 GB | 500 Mbps |
| VPS-1024-KVM-ISP-HK | 1 核 | 1 GB | 20 GB | 1 TB | 500 Mbps |
| VPS-2048-KVM-ISP-HK | 2 核 | 2 GB | 40 GB | 2 TB | 500 Mbps |

参测型号 VPS-1024-KVM-ISP-HK，来源页面评级 E3（良好），记录时间为 2026-01-03。

**线路与测试记录**

- IPv4 去程/回程：电信 163/4837、移动 CMI/CMI、联通 4837/4837。
- 2025-12-09 的早期反馈提到更换 IP 前出现部分请求无响应的情况。
- 2026-01-03 的后续记录说明更换 IP 后网络恢复正常。

从资料看，该产品的 IP 网络属性是其主要辨识点，但 IP 质量、地理定位和访问线路是不同维度。若业务依赖特定地区识别，应单独核实具体 IP；不要仅凭 ISP 字样推断其为家宽或能解锁所有平台。

### 香港 VPS-HK-KVM 标准系列 {#hk-standard}

该系列为普通香港 KVM VPS，来源页面列出两档产品，适合对资源要求不高、希望部署在香港节点的基础用途。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-1024-KVM-HK | 1 核 | 1 GB | 10 GB | 750 GB | 500 Mbps |
| VPS-2048-KVM-HK | 2 核 | 2 GB | 20 GB | 1.5 TB | 500 Mbps |

参测型号 VPS-1024-KVM-HK，来源页面评级 E4（尚可），记录时间为 2026-11-07。

**线路与测试记录**

- IPv4 去程/回程：电信 163/163、移动 CMI/Lumen、联通 4837/4837。
- 2026-11-07 的记录提到移动部分地区和时间段表现较好。
- 来源页面没有给出足够信息证明该系列属于 CN2 GIA 或全程精品线路，因此不作此类归类。

### 香港 VPS-HK-KVM-Lite {#hk-lite}

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-Lite-HK | 1 核 | 512 MB | 5 GB | 1.5 TB | 500 Mbps |
| VPS-1024-KVM-Lite-HK | 1 核 | 1 GB | 10 GB | 2.5 TB | 500 Mbps |
| VPS-2048-KVM-Lite-HK | 2 核 | 2 GB | 20 GB | 5 TB | 500 Mbps |
| VPS-4096-KVM-Lite-HK | 2 核 | 4 GB | 40 GB | 15 TB | 800 Mbps |
| VPS-4C8G-KVM-Lite-HK | 4 核 | 8 GB | 60 GB | 20 TB | 1 Gbps |
| VPS-4C8G-KVM-Lite-HK-100T | 4 核 | 8 GB | 60 GB | 100 TB | 1 Gbps |
| VPS-4C8G-KVM-Lite-HK-330T | 4 核 | 8 GB | 60 GB | 330 TB | 1 Gbps |

参测型号 VPS-1024-KVM-Lite-HK，来源页面评级 E4（尚可），记录时间为 2026-11-06。

**线路与测试记录**

- IPv4 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- IPv6 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- 2026-11-06 的定期更新认为产品性能一般，但稳定性不错。
- 2024-11-28 的早期记录提到 IP 定位、磁盘 DD 与 fio 测试结果存在差异，提醒不要仅凭单一磁盘测速结果判断持续 I/O 性能。

Lite 的大流量档位需要结合实际业务流量与持续吞吐测试来评估。对于网站和轻量服务，优先核对内存、磁盘和流量是否匹配；如果用于文件分发，应重点测试持续下载与磁盘读写。

## 台湾 {#taiwan}

### 台湾 VPS-TW-KVM-Lite {#tw-lite}

台湾 Lite 系列的来源资料包含多个流量档位，适合希望部署台湾节点或服务台湾地区用户的场景。需要注意，来源历史测试明确提到测试 IP 并非台湾原生 IP，不能把节点所在地与 IP 原生属性混为一谈。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-Lite-TW | 1 核 | 512 MB | 10 GB | 1 TB | 500 Mbps |
| VPS-1024-KVM-Lite-TW | 1 核 | 1 GB | 10 GB | 2 TB | 800 Mbps |
| VPS-1024-KVM-Lite-TW-10T | 1 核 | 1 GB | 10 GB | 10 TB | 800 Mbps |
| VPS-2048-KVM-Lite-TW | 2 核 | 2 GB | 20 GB | 20 TB | 1 Gbps |
| VPS-2C4G-KVM-Lite-TW | 2 核 | 4 GB | 80 GB | 20 TB | 1 Gbps |
| VPS-4096-KVM-Lite-TW | 6 核 | 4 GB | 40 GB | 40 TB | 2 Gbps |
| VPS-4096-KVM-Lite-TW-100T | 6 核 | 4 GB | 40 GB | 100 TB | 2 Gbps |

参测型号 VPS-1024-KVM-Lite-TW，来源页面评级 E4（尚可），测试记录时间为 2025-02-09。

**线路与 IP 记录**

- IPv4 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- IPv6 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- 历史评测提到 IP 定位在台湾，但并非台湾原生 IP，流媒体解锁表现当时较好。

若业务要求台湾原生 IP、当地 ISP 属性或特定平台识别，必须单独检测实际分配的 IPv4 与 IPv6。机房位于台湾并不能证明 IP 注册、广播或地理库定位也一定属于台湾原生。

## 日本 {#japan}

### 日本 JP-China Optimized {#jp-optimized}

JP-China Optimized 面向中国大陆访问优化，来源页面列出的套餐覆盖 512 MB 至 16 GB 内存，并有更高流量的定制型号。该系列测试记录以 NTT 为主要 IPv4 去程网络，IPv6 路由另有 IIJ 方向。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-Premium-JP | 1 核 | 512 MB | 15 GB | 500 GB | 500 Mbps |
| VPS-1024-KVM-Premium-JP | 1 核 | 1 GB | 30 GB | 1 TB | 800 Mbps |
| VPS-2048-KVM-Premium-JP | 2 核 | 2 GB | 50 GB | 1.5 TB | 1 Gbps |
| VPS-4096-KVM-Premium-JP | 2 核 | 4 GB | 50 GB | 2 TB | 1 Gbps |
| VPS-8192-KVM-Premium-JP | 4 核 | 8 GB | 50 GB | 5 TB | 1 Gbps |
| VPS-16384-KVM-Premium-JP | 8 核 | 16 GB | 100 GB | 10 TB | 1 Gbps |
| VPS-4096-KVM-Premium-JP-100G-20T | 4 核 | 4 GB | 100 GB | 20 TB | 1 Gbps |
| VPS-4096-KVM-Premium-JP-100G-40T | 4 核 | 4 GB | 100 GB | 40 TB | 1 Gbps |

参测型号 VPS-1024-KVM-Premium-JP，来源页面评级 E4（尚可），测试记录更新至 2025-10-05。

**线路与测试记录**

- IPv4 去程/回程：电信 NTT/未记录、移动 NTT/未记录、联通 NTT/未记录。
- IPv6 去程/回程：电信 NTT/IIJ、移动 NTT/IIJ、联通 NTT/IIJ。
- 历史记录提到 IP 段曾更换，2025-07-10 更新后已不能按早期记录视为原生 IP。
- 2024-07-07 的早期评测认为该节点的 IIJ 网络表现不错，移动单线程下载曾测得较高速度。

该系列适合需要东京节点、并希望了解 NTT 与 IIJ 网络路径的用户。来源记录的测试时间较早，且 IP 段有过调整，不能直接沿用早期 IP 质量结论。

### 日本 JP-ISP VPS {#jp-isp}

JP-ISP 系列采用日本 ISP 方向的产品定位，端口规格为 300 Mbps。来源页面参测型号的三网去程与回程均记录为 IIJ，但同时也指出 IP 质量存在不确定性。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-ISP-JP | 1 核 | 512 MB | 15 GB | 500 GB | 300 Mbps |
| VPS-1024-KVM-ISP-JP | 1 核 | 1 GB | 20 GB | 1 TB | 300 Mbps |
| VPS-2048-KVM-ISP-JP | 2 核 | 2 GB | 40 GB | 2 TB | 300 Mbps |

参测型号 VPS-1024-KVM-ISP-JP，来源页面评级 E4（尚可），记录时间为 2026-05-24。

**线路与测试记录**

- IPv4 去程/回程：电信 IIJ/IIJ、移动 IIJ/IIJ、联通 IIJ/IIJ。

- 同一记录也提醒 IP 质量出现异常，尚不能确定是单个 IP 还是整个 IP 段的问题。

ISP 产品不能只看线路名称。若业务依赖日本地区 IP 识别、邮件发送或第三方平台账号环境，应先测试 IP 声誉、地理定位与目标服务可用性。

### 日本 VPS-JP-KVM DC1 标准系列 {#jp-dc1}

DC1 是日本标准 KVM 产品系列，覆盖从 512 MB 入门规格到可定制的大容量存储配置。来源资料列出七个配置档。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-JP | 1 核 | 512 MB | 8 GB | 500 GB | 500 Mbps |
| VPS-1024-KVM-JP | 1 核 | 1 GB | 10 GB | 750 GB | 500 Mbps |
| VPS-2048-KVM-JP | 2 核 | 2 GB | 15 GB | 1 TB | 500 Mbps |
| VPS-2560-KVM-JP | 2 核 | 3 GB | 20 GB | 1.5 TB | 500 Mbps |
| VPS-4096-KVM-JP | 2 核 | 4 GB | 40 GB | 2 TB | 500 Mbps |
| VPS-8192-KVM-JP | 4 核 | 8 GB | 60 GB | 2.5 TB | 800 Mbps |
| 定制-4C8G100G10T-JP-KVM | 4 核 | 8 GB | 1,000 GB | 10 TB | 800 Mbps |

参测型号 VPS-1024-KVM-JP，来源页面评级 E4（尚可），记录时间为 2025-05-08。IPv4 去回程记录为电信 163/163、移动 CMI/CMI、联通 4837/4837。来源简评将其定位为日本基础款，硬件表现尚可。

### 日本 VPS-JP-KVM DC3 {#jp-dc3}

DC3 与 DC1 使用相似的标准 KVM 套餐规格，但来源页面记录的上游与线路不同。参测型号为 VPS-2048-KVM-JP，测试记录时间为 2026-02-14，来源页面评级 E4+（尚可）。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-JP | 1 核 | 512 MB | 8 GB | 500 GB | 500 Mbps |
| VPS-1024-KVM-JP | 1 核 | 1 GB | 10 GB | 750 GB | 500 Mbps |
| VPS-2048-KVM-JP | 2 核 | 2 GB | 15 GB | 1 TB | 500 Mbps |
| VPS-2560-KVM-JP | 2 核 | 3 GB | 20 GB | 1.5 TB | 500 Mbps |
| VPS-4096-KVM-JP | 2 核 | 4 GB | 40 GB | 2 TB | 500 Mbps |
| VPS-8192-KVM-JP | 4 核 | 8 GB | 60 GB | 2.5 TB | 800 Mbps |
| 定制-4C8G100G10T-JP-KVM | 4 核 | 8 GB | 1,000 GB | 10 TB | 800 Mbps |

**线路与测试记录**

- IPv4 去程/回程：电信 NTT/NTT、移动 CMI/Lumen、联通 NTT/NTT。
- IPv6 去程/回程：电信 163/NTT、移动 CMI/Lumen、联通 NTT/NTT。
- 来源页面提到 DC3 上游为 DMIT，并将其与 Tokyo Tier 1 同类产品作比较。
- 历史简评认为该线路以 NTT 为主，对部分联通网络用户较友好。

DC1 与 DC3 的套餐名称相近，但不能据此认为机房和网络相同。选择时应确认具体数据中心编号，并从自己的运营商验证路由和延迟。

### 日本 VPS-JP-KVM-Lite {#jp-lite}

日本 Lite 系列包括多档入门 VPS 和高流量型号。

| 历史型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-Lite-JP | 1 核 | 512 MB | 5 GB | 1.5 TB | 500 Mbps |
| VPS-1024-KVM-Lite-JP | 1 核 | 1 GB | 10 GB | 2.5 TB | 500 Mbps |
| VPS-2048-KVM-Lite-JP | 2 核 | 2 GB | 20 GB | 5 TB | 500 Mbps |
| VPS-4096-KVM-Lite-JP | 2 核 | 4 GB | 40 GB | 15 TB | 800 Mbps |
| VPS-4C8G-KVM-Lite-JP | 4 核 | 8 GB | 60 GB | 20 TB | 1 Gbps |
| VPS-4C8G-KVM-Lite-JP-330T | 4 核 | 8 GB | 60 GB | 330 TB | 1 Gbps |
| VPS-4C8G-KVM-Lite-JP-100T | 4 核 | 8 GB | 60 GB | 100 TB | 1 Gbps |

参测型号 VPS-1024-KVM-Lite-JP，来源页面评级 E4（尚可），记录时间为 2025-05-19。历史线路记录显示 IPv4 电信去程为 163、移动为 SoftBank，回程分别记录 NTT/IIJ 与 4837/IIJ。来源简评认为其属于入门级产品，IP 质量一般，硬件尚可。

## 新加坡 {#singapore}

### 新加坡 SG-China Optimized {#sg-optimized}

该系列面向中国大陆访问优化，套餐从 512 MB 到 16 GB 内存。来源页面参测型号为 VPS-1024-KVM-Premium-SG，评级 E4（尚可），记录时间为 2025-05-06。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-Premium-SG | 1 核 | 512 MB | 15 GB | 500 GB | 500 Mbps |
| VPS-1024-KVM-Premium-SG | 1 核 | 1 GB | 30 GB | 1 TB | 800 Mbps |
| VPS-2048-KVM-Premium-SG | 2 核 | 2 GB | 50 GB | 1.5 TB | 1 Gbps |
| VPS-4096-KVM-Premium-SG | 2 核 | 4 GB | 50 GB | 2 TB | 1 Gbps |
| VPS-8192-KVM-Premium-SG | 4 核 | 8 GB | 50 GB | 5 TB | 1 Gbps |
| VPS-16384-KVM-Premium-SG | 8 核 | 16 GB | 100 GB | 10 TB | 1 Gbps |

**线路与测试记录**

- IPv4 去程/回程：电信 163/4837、移动 CMI/CMI、联通 4837/4837。
- IPv6 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。

该系列是否适合大陆用户，仍需结合运营商和实际访问区域判断。新加坡节点也常用于东南亚业务部署，若访客主要来自东南亚，应优先关注目标国家到机房的延迟和带宽。

### 新加坡 VPS-SG-KVM 标准系列 {#sg-standard}

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-SG | 1 核 | 512 MB | 8 GB | 500 GB | 500 Mbps |
| VPS-1024-KVM-SG | 1 核 | 1 GB | 10 GB | 750 GB | 500 Mbps |
| VPS-2048-KVM-SG | 2 核 | 2 GB | 20 GB | 1 TB | 500 Mbps |
| VPS-2560-KVM-SG | 2 核 | 3 GB | 20 GB | 1.5 TB | 500 Mbps |
| VPS-4096-KVM-SG | 2 核 | 4 GB | 40 GB | 2 TB | 500 Mbps |
| VPS-2C4G80G-KVM-SG | 2 核 | 4 GB | 80 GB | 2 TB | 500 Mbps |
| VPS-8192-KVM-SG | 4 核 | 8 GB | 60 GB | 2.5 TB | 800 Mbps |
| VPS-16384-KVM-SG | 8 核 | 16 GB | 120 GB | 5 TB | 1 Gbps |
| VPS-4096-KVM-SG-150G-40T | 4 核 | 4 GB | 150 GB | 40 TB | 1 Gbps |
| VPS-2C4G100T-KVM-SG | 2 核 | 4 GB | 80 GB | 100 TB | 1 Gbps |
| VPS-KVM-10C10G-SG-200G-100T | 10 核 | 10 GB | 200 GB | 100 TB | 1 Gbps |

参测型号 VPS-1024-KVM-SG，来源页面评级 E4（尚可），测试记录时间为 2025-02-09。

**线路与 IP 记录**

- IPv4 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- IPv6 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- 历史评测提到当时 IP 的 IPv4、IPv6 地理定位均显示新加坡，平台解锁表现较好；该结论只对应当时测试 IP。

标准系列的优势在于配置和流量档位较多，适合根据资源用量选择。对于需要大流量传输的用户，应同时核对双向流量统计、带宽共享情况和持续吞吐，不能将 100 TB 流量额度理解为全程独享 1 Gbps。

## 土耳其 {#turkey}

### 土耳其 VPS-TR-KVM {#tr-standard}

土耳其标准 KVM 系列的来源资料包含四档套餐，覆盖低配入门和 20 TB 双向流量型号。参测型号为 VPS-1024-KVM-TR，来源页面评级 E4（尚可），测试记录时间为 2025-05-10。

| 型号 | CPU | 内存 | 存储 | 流量（双向） | 端口 |
| --- | --- | --- | --- | --- | --- |
| VPS-512-KVM-TR | 1 核 | 512 MB | 6 GB | 750 GB | 500 Mbps |
| VPS-1024-KVM-TR | 1 核 | 1 GB | 12 GB | 1.5 TB | 500 Mbps |
| VPS-2048-KVM-TR | 2 核 | 2 GB | 24 GB | 3 TB | 600 Mbps |
| VPS-4096-KVM-TR-20T | 4 核 | 4 GB | 50 GB | 20 TB | 600 Mbps |

**线路与 IP 记录**

- IPv4 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- 来源评测在 2025-05-10 提到测试 IP 为土耳其广播 IP，定位表现符合当地节点特征。

土耳其节点更适合有明确土耳其或周边区域访问需求的业务。若主要面向中国大陆用户，不建议仅凭地理距离或节点名称判断网络质量，应先测试跨境路径和实际访问速度。

## ByteVirt 不同产品系列如何区分 {#series-comparison}

需要中国大陆方向优化时，应进一步比较具体三网去回程；如果主要服务北美访客，标准 KVM 也可以纳入比较，但不能把普通线路等同于 CN2 GIA。

香港产品可以分成 ISP、普通 KVM 和 Lite 三组。ISP 系列更需要关注 IP 属性及其实际可用性；普通 KVM 适合基础部署；Lite 系列有较大的流量档位，但高流量不意味着持续传输性能一定更好。台湾 Lite 的历史资料则明确提醒 IP 并非台湾原生，若有 IP 地理属性要求应先做验证。

日本产品的差别主要体现在 China Optimized、ISP、DC1、DC3 和已下架 Lite。尤其 DC1 与 DC3 虽然套餐名相似，但上游和路由记录不同，不能忽略机房编号。新加坡同时提供优化系列与标准 KVM，土耳其则以标准 KVM 为主。

## 线路、IP 与性能测试需要注意什么 {#network-notes}

ByteVirt 的历史测试覆盖 CN2、CMIN2、9929、4837、163、NTT、IIJ、Lumen 和 SoftBank 等网络标识。它们反映的是某个测试型号在指定时间、指定运营商下观察到的路径，不代表同一商家所有产品长期使用同样线路。去程和回程也可能不同，IPv4 与 IPv6 的路径更不能互相替代。

购买前建议逐项确认：

1. **确认具体系列和机房。** 同为洛杉矶节点，CN2 GIA、Elite、Signature、Premium 和标准 KVM 的路由并不相同。

1. **核对双向流量。** 本页产品表中的 In+Out 表示双向流量口径，需确认流量用尽后的限速、停机或其他处理规则。
2. **区分端口与实际速度。** 500 Mbps、1 Gbps 或更高端口是网络规格，不等于任何时段都能持续跑满。
3. **核实 IP 类型。** ISP、原生 IP、广播 IP、普通数据中心 IP 和地理库定位并非同一概念；IPv4 与 IPv6 也应分别检测。
4. **分别测试运营商。** 面向中国大陆用户时，建议用电信、联通、移动网络分别进行 Ping、MTR、TCP 连接和晚高峰下载测试。
5. **留意磁盘和资源限制。** 不同型号的 CPU、内存和 I/O 资源可能更适合轻量用途，数据库或持续写入业务需要先压测。
6. **核实快照与备份。** 产品资料提到的备份选项不等于自动包含完整异地备份，应确认保留周期和恢复方式。

## ByteVirt VPS 怎么选 {#buying-guide}

如果主要用户在中国大陆，先从业务所在省份和运营商出发，比较洛杉矶 CN2 GIA、Elite、Signature、Premium 的具体回程，而不是只按产品名称里的 Optimized 判断。对线路稳定性要求较高的业务，最好先短期验证延迟波动、丢包和晚高峰吞吐，再考虑长期付款。

如果主要服务美国或其他海外用户，普通 US KVM 可以作为基础部署选项；若业务需要较大流量，则要同时评估磁盘容量、端口、双向流量与实际持续速度。香港、日本、新加坡节点则应根据目标用户所在区域选择，并特别核对 ISP 或 IP 地理属性是否符合业务需求。土耳其节点更适合有当地或周边区域用户的项目。

个人网站、测试环境和轻量应用通常不需要盲目选择高流量或高核心套餐；套餐名称相似并不代表资源和网络完全相同，尤其日本 DC1 与 DC3 应按独立机房看待。

## ByteVirt 不同网络系列的选型重点 {#provider-assessment}

ByteVirt 的 LA-China Optimized 系列包含 CN2 GIA、Elite、Signature 与 Premium 等不同定位，不能仅凭系列名称判断网络质量。应把各型号对应的测试日期、三网 IPv4/IPv6 去回程、端口规格和流量统计方式放在一起比较。日本 DC1 与 DC3 也应视为不同机房，不能把一个机房的延迟和路由结论直接套用到另一个机房。

ISP 节点与普通 KVM 节点的用途也不相同。若业务需要特定地区或运营商属性，先确认实际分配 IP 的 ASN、注册信息和平台识别情况；若用于普通网站或应用，则更应关注磁盘随机 I/O、内存余量、网络稳定性及备份恢复。页面中的历史评级属于对应测试型号和日期的记录，不是所有套餐的统一表现。

## 资料范围与更新说明 {#source-notes}

本页根据公开产品档案、套餐规格和历史网络测试记录重新组织内容，旨在帮助读者理解 ByteVirt 不同地区与产品系列的差异。页面中的评级和路由数据属于来源站历史记录，并非 DJVPS820 对所有套餐进行的独立现场复测；个别用户反馈也不能直接代表全部用户的长期体验。

**资料核对日期：2026-12-26。** 部分产品测试记录较早，且个别系列在来源页面标注下架或曾调整线路。本文不提供服务商官网跳转或购买入口，仅展示服务商产品和技术资料。

## ByteVirt VPS 实际部署时的检查重点 {#deployment-notes}

ByteVirt 的产品名称包含 CN2 GIA、Elite、Signature、Premium、ISP、Lite 和标准 KVM 等多个系列。名称相似并不意味着线路、IP 和资源配置相同，尤其是同一地区的优化网络与普通 KVM，应按独立产品看待。

- **洛杉矶优化系列要按型号核对。** CN2 GIA、Elite、Signature 和 Premium 的测试记录对应不同型号和时间，不能将其中一个型号的路由结果当成全系列表现。
- **香港 ISP 与香港标准 KVM 用途不同。** 前者更需要关注 IP 的运营商属性和目标平台识别，后者则应重点检查常规建站所需的磁盘、内存和网络稳定性。
- **日本 DC1 与 DC3 分开验收。** 即使都位于日本，不同机房的上游、路由和硬件也可能不同。切换机房后应重新测试 IPv4、IPv6 和目标运营商连接。
- **快照不等于完整备份。** 快照适合回滚系统状态，重要网站数据仍应定期备份到独立位置，并验证恢复流程。

## ByteVirt 常见问题 {#faq}

### ByteVirt 的 CN2 GIA、Elite、Signature 和 Premium 有什么区别？

这些名称代表不同的产品系列或网络定位，不能仅凭名称推断每个系列的上游和线路质量。应查看具体型号的三网去回程、测试日期、端口规格和流量口径，并将历史数据与当前实例测试分开记录。

### ByteVirt 香港 ISP VPS 与标准 KVM 应该怎么选？

如果业务需要特定的 IP 运营商属性，应重点验证 ISP 产品实际分配的 ASN、地理定位和平台识别；如果只是部署网站、API 或开发环境，则标准 KVM 更需要关注 CPU、内存、磁盘 I/O 和访问稳定性。两类产品不是简单的高低配置关系。

### 日本 DC1 和 DC3 可以使用同一份网络测试结论吗？

不建议。机房代号不同，网络上游、交换路径和硬件平台都可能不同。应分别测试本地电信、联通、移动网络的去程和回程，并检查 IPv4、IPv6 的差异。

### IPv4 显示美国，IPv6 显示香港是否正常？

这在多地区地址资源或不同上游配置中可能出现。IPv4 和 IPv6 是独立的地址与路由体系，地理数据库也可能给出不同结果。网站启用双栈前，应确认两个协议都能正常访问，并检查 DNS、TLS 和目标平台的地区识别。

### ByteVirt 是否适合中国大陆用户建站？

要看所选机房和优化系列。洛杉矶 CN2 GIA 等产品需要结合具体运营商测试，香港、日本和新加坡节点也不能仅按距离判断。建议先部署测试站点，观察首屏加载、接口响应、晚高峰丢包、上传速度和磁盘 I/O，再决定是否承载正式业务。
