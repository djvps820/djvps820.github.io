---
name: "GoMami（狗妈）"
provider_id: "gomami"
permalink: /idc/gomami.html
description: "GoMami（狗妈）香港、日本、新加坡、美国洛杉矶及德国法兰克福 VPS 与物理服务器资料，整理 Pulse、Turin、Forge 等系列套餐配置、和历史线路测试。"
regions: ["香港", "日本", "新加坡", "美国", "德国"]
categories: ["VPS", "云服务器", "物理服务器", "优化线路", "CN2线路", "CMI线路", "9929线路"]
updated: "2026-12-26"
legacy_url: "/gomami-vps-cloud-server.html"
plans:
  - "HKG Turin Mini"
  - "HKG Turin Air"
  - "HKG Turin Pro"
  - "HKG Turin Ultra"
  - "HKG Pulse Nano"
  - "HKG Pulse Mini"
  - "HKG Pulse Air"
  - "HKG Pulse Pro"
  - "HKG Pulse Ultra"
  - "HKG Forge Mini"
  - "HKG Forge Air"
  - "JPN Pulse Nano"
  - "JPN Pulse Mini"
  - "JPN Pulse Air"
  - "JPN Pulse Pro"
  - "JPN Pulse Ultra"
  - "SIN Pulse Nano"
  - "SIN Pulse Mini"
  - "SIN Pulse Air"
  - "SIN Pulse Pro"
  - "SIN Pulse Ultra"
  - "LAX Pulse Nano"
  - "LAX Pulse Mini"
  - "LAX Pulse Air"
  - "LAX Pulse Pro"
  - "LAX Pulse Ultra"
  - "LAX Pulse Titan"
  - "FRA Pulse Nano"
  - "FRA Pulse Mini"
  - "FRA Pulse Air"
  - "FRA Pulse Pro"
  - "FRA Pulse Ultra"
  - "FRA Pulse Titan"
tests:
  - "HKG Turin Mini，2025-10-24"
  - "HKG Pulse Mini，2025-10-09"
  - "HKG Peak X5 Mini，2025-10-09（历史型号）"
  - "JPN Pulse Mini，2025-10-09"
  - "SIN Pulse Mini，2025-12-06"
  - "LAX Pulse Mini，2026-07-06"
  - "FRA Pulse Nano，2026-11-07"
---
GoMami（狗妈）的产品覆盖香港、日本、新加坡、美国洛杉矶和德国法兰克福，产品线以 Pulse 系列 VPS 为主，香港另有 Turin 高性能云服务器和 Forge 物理服务器。不同地区并不是简单地把同一套配置搬到不同机房：CPU 平台、端口带宽、流量额度以及中国大陆方向的路由都有差异。选购时应先确定访问用户所在地区，再比较具体型号，而不是只看套餐名称或标称端口速度。

本页根据 DigVPS 的 GoMami 商家资料、产品规格和历史测试记录整理。

## 产品目录与地区导航 {#product-directory}

- [中国](#china)
- [香港](#hongkong)
- [香港 HKG Turin 云服务器](#hkg-turin)
- [香港 HKG Pulse 云服务器](#hkg-pulse)
- [香港 HKG Forge 物理服务器](#hkg-forge)
- [香港 HKG Peak 历史系列（已下架）](#hkg-peak)
- [日本](#japan)
- [日本 JPN Pulse 云服务器](#jpn-pulse)
- [新加坡](#singapore)
- [新加坡 SIN Pulse 云服务器](#sin-pulse)
- [美国](#united-states)
- [美国洛杉矶 LAX Pulse 云服务器](#lax-pulse)
- [德国](#germany)
- [德国法兰克福 FRA Pulse 云服务器](#fra-pulse)
- [GoMami 的线路、IP 与性能数据应该怎样看](#network-notes)
- [GoMami 不同地区和系列怎么选](#buying-guide)

## 产品资料与测试说明

GoMami 目前可查到的产品主要分为三类：香港 Turin 与 Pulse 云服务器、多个地区共用产品命名的 Pulse 系列，以及香港 Forge 物理服务器。Pulse 系列在日本、新加坡、洛杉矶和法兰克福均有节点，基础档通常从 2 核配置起步；高档套餐会增加内存、磁盘、流量和端口规格。

流量字段沿用来源页面的 Out 标注，表示页面记录的出站流量额度；不能把它直接理解为双向流量。不同套餐的端口速率也不等于任何时段都能持续跑满，实际吞吐还会受到上游网络、共享情况、目标站点和本地运营商影响。

## 中国 {#china}

### 香港 {#hongkong}

#### 香港 HKG Turin 云服务器 {#hkg-turin}

Turin 是香港产品中定位较高的云服务器系列。来源页面介绍该系列采用 AMD EPYC 9575F（Zen 5 架构），搭配 PCIe Gen5 U.2 SSD 与 DDR5 6400MHz 内存。与 Pulse 相比，Turin 的起步磁盘容量更大，适合对 CPU 单核性能、磁盘空间和计算响应较敏感的业务。需要注意，以下为来源页面公布的套餐资料，不应据此推断所有 Turin 型号均使用完全相同的硬件分配方式。

| 型号 | CPU | 内存 | 存储 | 出站流量 | 端口带宽 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| HKG.Turin.Mini | 2 核 | 4 GB | 100 GB | 1 TB | 2 Gbps | — |
| HKG.Turin.Air | 4 核 | 8 GB | 140 GB | 2 TB | 2 Gbps | — |
| HKG.Turin.Pro | 6 核 | 16 GB | 180 GB | 5 TB | 5 Gbps | 可安装 Windows |
| HKG.Turin.Ultra | 12 核 | 32 GB | 220 GB | 10 TB | 5 Gbps | 可安装 Windows |

**线路与测试记录**

- 来源页面记录的参测型号为 HKG.Turin.Mini，测试时间为 2025-10-24。
- 页面综合评级为 E3（良好），该评级属于来源站的历史评测结果，不是本站独立复测。
- IPv4 去程/回程记录：电信 163/CN2、移动 CMI/CMIN2、联通 10099/9929。
- 来源评测提到该系列采用 AMD EPYC 9575F，最高加速频率可达 5.0 GHz，并使用 PCIe Gen5 U.2 SSD。

**使用观察**

从规格看，Turin 的主要优势在于 CPU 平台和较大的起步磁盘空间。来源评测认为其高频 CPU 对数据库等单线程敏感任务更有帮助，三网回程也采用了相对优化的网络。

#### 香港 HKG Pulse 云服务器 {#hkg-pulse}

Pulse 是 GoMami 在香港的另一条主要云服务器产品线。来源页面介绍该系列使用 AMD EPYC 7763，最大加速频率为 3.5 GHz。套餐从 2 核、2 GB 内存起步，较高型号提供更多流量和更高端口带宽。购买前应特别比较 Nano、Mini 与高档型号的磁盘容量和月流量，不要只按 CPU 核数判断是否够用。

| 型号 | CPU | 内存 | 存储 | 出站流量 | 端口带宽 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| HKG.Pulse.Nano | 2 核 | 2 GB | 40 GB | 500 GB | 1 Gbps | — |
| HKG.Pulse.Mini | 2 核 | 4 GB | 60 GB | 1 TB | 1 Gbps | — |
| HKG.Pulse.Air | 4 核 | 8 GB | 80 GB | 2 TB | 1 Gbps | — |
| HKG.Pulse.Pro | 8 核 | 16 GB | 100 GB | 5 TB | 3 Gbps | 可安装 Windows |
| HKG.Pulse.Ultra | 16 核 | 32 GB | 300 GB | 10 TB | 5 Gbps | 可安装 Windows |

**线路与测试记录**

- 来源页面参测型号为 HKG.Pulse.Mini，测试记录时间为 2025-10-09，页面评级 E3（良好）。
- IPv4 去程/回程记录：电信 163/CN2、移动 CMI/CMIN2、联通 10099/9929。
- 来源评测记录了晚高峰路由调整后的速率变化：电信表现较强，移动较此前有所提升，联通在不同测试时段出现过明显波动。
- 另一条较早记录提到三网主干直连，但联通单线程速度和不同地区的表现并不完全一致。

**使用观察**

Pulse 的网络资料有一定参考价值，但历史测试本身也说明，运营商、测试地点和时间会影响结果。来源页面在不同日期记录到联通速率有较大起伏，因此不能把某一次测速结果当作长期保证。若网站访客主要来自中国大陆，建议在购买前用自己的电信、联通或移动网络分别测试 Ping、TCP 连通性和晚高峰下载速度。

#### 香港 HKG Forge 物理服务器 {#hkg-forge}

Forge 是香港物理服务器系列，与 VPS 的虚拟 CPU 配置不同，适合需要独占整机资源或较大内存容量的用户。来源页面给出的两档产品均使用 AMD EPYC 7663，标注频率为 3.5 GHz。

| 型号 | CPU | 内存 | 存储 | 出站流量 | 端口带宽 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| HKG.Forge.Mini | AMD EPYC 7663 · 3.5 GHz | 128 GB | 960 GB NVMe SSD | 10 TB | 2 Gbps | 可安装 Windows |
| HKG.Forge.Air | AMD EPYC 7663 · 3.5 GHz | 256 GB | 4 TB NVMe SSD | 20 TB | 2 Gbps | 可安装 Windows |

来源页面说明 Forge 为香港物理机版本，网络表现可参考香港其他系列的线路资料；但这不代表物理服务器与 VPS 在所有网络细节上完全相同。物理机预算较高，建议在下单前进一步确认 CPU 实际分配、硬盘数量与 RAID 方式、带宽是否共享、额外 IP 费用、远程管理方式和故障处理流程。对于数据库、虚拟化或持续高负载业务，最好先确认硬件维护和备件更换的服务条款。

#### 香港 HKG Peak 历史系列（已下架） {#hkg-peak}

Peak X5 在来源页面中标注为下架产品。保留这部分记录是为了方便查询旧型号和历史测评，不应将其理解为当前仍可购买的在售套餐。

| 历史型号 | CPU | 内存 | 存储 | 出站流量 | 端口带宽 |
| --- | --- | --- | --- | --- | --- |
| HKG.Peak.X5.Mini | 2 核 | 4 GB | 40 GB | 1 TB | 2 Gbps |
| HKG.Peak.X5.Air | 4 核 | 8 GB | 60 GB | 2 TB | 2 Gbps |
| HKG.Peak.X5.Pro | 6 核 | 16 GB | 80 GB | 5 TB | 5 Gbps |

**历史线路记录**

- 来源页面参测型号为 HKG.Peak.X5.Mini，记录时间为 2025-10-09，评级 E3（良好）。
- IPv4 去程/回程记录：电信 163/CN2、移动 CMI/CMIN2、联通 4837/9929。
- 历史简评提到电信和移动在部分晚高峰测试中较稳定，联通速率则随地区和测试时段出现过较明显波动。

Peak 已下架，当前选购时应以 HKG Turin 和 HKG Pulse 等仍在产品资料中展示的系列为主。

## 日本 {#japan}

### 日本 JPN Pulse 云服务器 {#jpn-pulse}

日本 Pulse 面向需要日本节点的业务，套餐规格从 2 核、2 GB 内存起步，较高档提供 16 GB 或 32 GB 内存。来源页面列出的带宽并非每档相同，购买时应同时核对流量额度、端口速率和具体机房位置。

| 型号 | CPU | 内存 | 存储 | 出站流量 | 端口带宽 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| JPN.Pulse.Nano | 2 核 | 2 GB | 40 GB | 500 GB | 1 Gbps | — |
| JPN.Pulse.Mini | 2 核 | 4 GB | 40 GB | 1 TB | 1.5 Gbps | — |
| JPN.Pulse.Air | 4 核 | 8 GB | 60 GB | 2 TB | 1 Gbps | — |
| JPN.Pulse.Pro | 8 核 | 16 GB | 80 GB | 5 TB | 3 Gbps | 可安装 Windows |
| JPN.Pulse.Ultra | 12 核 | 32 GB | 300 GB | 10 TB | 3 Gbps | 可安装 Windows |

**线路与测试记录**

- 来源页面参测型号为 JPN.Pulse.Mini，测试记录时间为 2025-10-09，评级 E3（良好）。
- IPv4 去程/回程记录：电信 163/CN2、移动 CMI/CMIN2、联通 10099/9929。
- 历史评测记录提到当时路由调整后，三网速率均有改善；另一条较早观察则提到电信、联通方向存在绕香港的情况，单线程速度表现仍需结合后续路由变化判断。

日本节点并不天然代表所有中国大陆地区都能获得最低延迟。不同省份的运营商出口、跨境互联和晚高峰拥塞情况会影响访问体验。如果业务用户集中在华东、华南或其他特定区域，应从目标地区实测，而不是仅凭“日本机房”作判断。

## 新加坡 {#singapore}

### 新加坡 SIN Pulse 云服务器 {#sin-pulse}

新加坡 Pulse 的套餐梯度与日本系列相近，基础型号为 2 核、2 GB 内存，较高型号增加到 12 核、32 GB 内存。来源页面记录的端口带宽在部分型号之间有所区别，不能默认所有套餐都提供相同的网络规格。

| 型号 | CPU | 内存 | 存储 | 出站流量 | 端口带宽 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| SIN.Pulse.Nano | 2 核 | 2 GB | 40 GB | 500 GB | 1 Gbps | — |
| SIN.Pulse.Mini | 2 核 | 4 GB | 60 GB | 1 TB | 1 Gbps | — |
| SIN.Pulse.Air | 4 核 | 8 GB | 80 GB | 2 TB | 1 Gbps | — |
| SIN.Pulse.Pro | 8 核 | 16 GB | 100 GB | 5 TB | 3 Gbps | 可安装 Windows |
| SIN.Pulse.Ultra | 12 核 | 32 GB | 300 GB | 10 TB | 5 Gbps | 可安装 Windows |

**线路与测试记录**

- 来源页面参测型号为 SIN.Pulse.Mini，测试记录时间为 2025-12-06，评级 E3（良好）。
- IPv4 去程/回程记录：电信 163/CN2、移动 CMI/CMIN2、联通 10099/9929。
- 来源评测认为该节点去程为三网主干直连，回程为三网各自的优化线路。
- 测速记录提到测试启动后的最初几秒速率偏慢，后续表现需要结合持续传输结果判断。

新加坡节点常被用于东南亚业务、跨境服务和区域化部署，但是否适合面向中国大陆用户，仍要看实际路由和目标运营商。若业务需要稳定传输大量文件，应在试用阶段观察持续下载速度、丢包和晚高峰表现，避免只根据端口标称值估算实际带宽。

## 美国 {#united-states}

### 美国洛杉矶 LAX Pulse 云服务器 {#lax-pulse}

LAX Pulse 是 GoMami 在美国洛杉矶的产品系列。来源页面列出 Nano 至 Titan 六个档位，流量额度随套餐提升，Titan 档标注 10 Gbps 端口。不同档位的磁盘容量和 CPU 核心数并非完全按同一比例增长，比较时应结合业务实际资源需求。

| 型号 | CPU | 内存 | 存储 | 出站流量 | 端口带宽 |
| --- | --- | --- | --- | --- | --- |
| LAX.Pulse.Nano | 2 核 | 2 GB | 40 GB | 1 TB | 1 Gbps |
| LAX.Pulse.Mini | 2 核 | 4 GB | 60 GB | 2 TB | 1 Gbps |
| LAX.Pulse.Air | 4 核 | 8 GB | 80 GB | 4 TB | 2 Gbps |
| LAX.Pulse.Pro | 6 核 | 16 GB | 100 GB | 8 TB | 3 Gbps |
| LAX.Pulse.Ultra | 12 核 | 32 GB | 300 GB | 15 TB | 5 Gbps |
| LAX.Pulse.Titan | 12 核 | 32 GB | 600 GB | 30 TB | 10 Gbps |

**线路与测试记录**

- 来源页面参测型号为 LAX.Pulse.Mini，2026-07-06 的更新记录将评级调整为 E2（优秀）。
- IPv4 去程/回程记录：电信 CN2/CN2、移动 CMIN2/CMIN2、联通 9929/9929。
- 2026-06-19 的初始观察认为该节点三网双程精品线路，硬件表现尚可；当时评测者仍建议继续观察稳定性。
- 2026-07-06 的后续记录表示经过一段时间观察，产品稳定性表现不错，因此上调评级。

LAX 系列适合需要美国西海岸节点、服务北美用户或部署跨境业务的场景。若主要访客来自中国大陆，除了查看路由标签，还应从实际用户地区测试连接质量。CN2、CMIN2 和 9929 的记录说明来源页面在相应测试时观察到这些路由，但不能保证所有时间、所有套餐或所有网络入口始终保持不变。

## 德国 {#germany}

### 德国法兰克福 FRA Pulse 云服务器 {#fra-pulse}

FRA Pulse 位于德国法兰克福，套餐规格从 2 核、2 GB 内存起步，较高档提供 12 核、32 GB 内存。该系列的端口带宽和出站流量随型号增加，适合需要欧洲节点的应用、网站或跨区域服务。欧洲节点的选择还应考虑目标访客所在国家、上游互联和数据合规要求。

| 型号 | CPU | 内存 | 存储 | 出站流量 | 端口带宽 |
| --- | --- | --- | --- | --- | --- |
| FRA.Pulse.Nano | 2 核 | 2 GB | 40 GB | 1 TB | 1 Gbps |
| FRA.Pulse.Mini | 2 核 | 4 GB | 60 GB | 2 TB | 1 Gbps |
| FRA.Pulse.Air | 4 核 | 8 GB | 80 GB | 4 TB | 2 Gbps |
| FRA.Pulse.Pro | 8 核 | 16 GB | 100 GB | 8 TB | 3 Gbps |
| FRA.Pulse.Ultra | 12 核 | 32 GB | 300 GB | 15 TB | 5 Gbps |
| FRA.Pulse.Titan | 12 核 | 32 GB | 600 GB | 30 TB | 10 Gbps |

**线路与测试记录**

- 来源页面参测型号为 FRA.Pulse.Nano，测试记录时间为 2026-11-07，评级 E3（良好）。
- IPv4 去程/回程记录：电信 CN2/CTG、移动 CMI/CTG、联通 9929/9929。
- 来源评测记录该产品上游为 NetLab，并指出电信和移动回程均观察到 CTG/CN2 方向的定制路由。
- 评测者认为其硬件和套餐规格较为合理，同时提醒长期稳定性仍需持续观察。

这组记录的价值在于展示了法兰克福节点在当时测试中的路由情况，但单次路由追踪无法说明长期可用性。对欧洲用户提供服务时，应优先从目标国家测试访问时延和丢包；如果面向中国大陆用户，则应额外观察跨境链路在晚高峰的变化。

## GoMami 的线路、IP 与性能数据应该怎样看 {#network-notes}

GoMami 的不同地区产品采用不同的路由记录，不能简单概括为“全线 CN2”或“全线三网优化”。来源页面中的线路字段通常分别列出去程和回程，且同一地区不同系列、不同测试时间也可能出现变化。CN2、CTG、CMI、CMIN2、10099、9929、163 和 4837 是路由判断时需要结合上下文理解的网络标识；看到某个线路名称，并不代表端到端全程都由该网络承载。

选购前建议重点核实以下事项：

1. **确认节点位置。** 香港、日本、新加坡、洛杉矶和法兰克福面向的用户区域不同，先按主要访客所在地选机房。

1. **看清出站流量。** 来源表格使用 Out 标注，需确认服务商实际计费口径、超额费用和流量重置周期。
2. **不要混淆端口与吞吐。** 1 Gbps、5 Gbps 或 10 Gbps 是端口规格，不是对任意目标、任意时段下载速度的保证。
3. **核实 IP 属性。** 本页没有把任何型号统一标注为原生 IP；如业务需要特定国家归属、住宅属性或流媒体解锁，应针对具体 IP 单独检测。
4. **测试目标运营商。** 面向中国大陆用户时，分别从电信、联通、移动网络测试 Ping、MTR、TCP 连接和晚高峰下载。
5. **关注硬件和系统支持。** 数据库、虚拟化和高并发业务要核对 CPU 实际型号、磁盘类型、IOPS、备份策略和故障恢复方式。

## GoMami 不同地区和系列怎么选 {#buying-guide}

需要独立硬件和较大内存时，再考虑 HKG Forge 物理服务器，并提前确认硬件维护、远程管理和网络交付条款。

日本和新加坡节点更适合按目标用户区域选择。美国洛杉矶节点有从 Nano 到 Titan 的多个档位，适合北美西海岸业务或需要美国节点的服务；德国法兰克福则更适合欧洲区域用户，不能只凭中国大陆方向的单次测试决定是否购买。

预算有限、业务负载较轻时，优先核对 Nano 或 Mini 的内存、磁盘和月流量是否足够；数据库、持续计算或高并发任务应先做压力测试，再考虑 Turin 或更高配置。无论选择哪个系列，都建议先用短周期套餐验证业务兼容性和网络表现，再决定是否长期付款。

## GoMami Pulse、Turin 与 Forge 系列怎么区分 {#provider-assessment}

GoMami 的 Pulse、Turin 和 Forge 不应简单按核心数排序。Pulse 覆盖香港、日本、新加坡、洛杉矶和法兰克福等地区，适合按目标访客位置选择；Turin 是香港独立产品系列，应重点核对其 CPU 平台、磁盘与网络记录；Forge 属于物理服务器，评估重点则转向独享硬件、内存容量、磁盘组合、远程管理和故障维护。

页面中的流量字段沿用来源资料的 Out 标注时，应先确认它代表出站流量还是另有统计定义，不要自行当作双向流量。端口规格也不是持续吞吐承诺。历史线路测试需按具体地区、型号和日期阅读，不能用洛杉矶或法兰克福的结果推断香港、日本、新加坡节点。若业务面向中国大陆用户，必须使用本地运营商网络复测。

## 资料范围与更新说明 {#source-notes}

页面中的历史评级属于来源站记录，并非 DJVPS820 对所有型号进行的独立现场测试；单一套餐的结果也不能代表该商家全部地区和产品。

**资料核对日期：2026-12-26。页面未确认的信息不以推测值补齐，购买前请以服务商实际下单页面为准。
