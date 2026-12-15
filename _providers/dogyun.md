---
name: "DogYun（狗云）"
provider_id: "dogyun"
permalink: /idc/dogyun.html
description: "DogYun（狗云）产品资料整理：香港、韩国等地区的云服务器与物理服务器，涵盖 KC、EQ、MG-BGP、MG-GB、CLD、大盘及韩国经典云、弹性云系列。套餐价格和网络数据均注明资料时间，购买前请以服务商当前页面为准。"
regions: ["香港", "韩国"]
categories: ["云服务器", "物理服务器", "BGP线路", "大容量存储"]
updated: "2026-12-15"
legacy_url: "/idc/dogyun.html"
---

本文按香港与韩国机房逐组整理 DogYun 的套餐型号、配置及历史价格，并补充对应的历史测试日期、评级、三网线路与用户反馈摘要。表格中的金额是历史整理价格，不应误认为当前官网促销价；每个套餐组均提供官网入口，点击“查看官网优惠价”可核对当前售价、优惠活动、库存和结算金额。

## 产品资料与测试说明

DogYun 的产品线并非单一规格的 VPS，而是按香港不同机房/网络系列以及韩国节点划分。香港资料中包括 KC、KC 物理服务器、EQ、MG-BGP、MG-GB、MG 物理服务器、CLD 和大盘系列；韩国资料中包括经典云和弹性云。不同系列在端口带宽、流量配额、IP 类型和线路路由方面存在区别，不能只比较每月价格或 CPU 核心数量。

需要特别留意，套餐表里的流量标注为 In+Out 时，表示页面记录的双向流量口径；“原生 IP”仅保留为产品资料中的备注，不应理解为所有型号都提供原生 IP。部分产品有 IPv6-only 或弹性计费形式，选购前应确认系统、IP 协议、计费方式和实际可用区域。

## 中国 {#china}

### 香港 {#hongkong}

#### 香港 KC 云服务器 {#hongkong-kc}

该系列资料介绍为多线路可选，并可附加高防 IP。以下按型号列出页面记录的规格：

| 型号 | 售价（人民币） | 核心 | 内存 | 存储 | 月流量（双向） | 带宽 | 备注 | 官网优惠价 / 购买 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| HK.KC.S | ¥35/月；¥420/年 | 1 | 1 GB | 20 GB | 250 GB（双向） | 15 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.KC.M | ¥45/月；¥540/年 | 1 | 1 GB | 30 GB | 350 GB（双向） | 20 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.KC.H | ¥60/月；¥720/年 | 1 | 2 GB | 40 GB | 500 GB（双向） | 25 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| KC.HIGH.S | ¥100/月；¥1,200/年 | 2 | 4 GB | 60 GB | 800 GB（双向） | 30 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| KC.HIGH.M | ¥180/月；¥2,160/年 | 4 | 8 GB | 120 GB | 1 TB（双向） | 30 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| KC.HIGH.L | ¥340/月；¥4,080/年 | 8 | 16 GB | 180 GB | 1.5 TB（双向） | 30 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |

**线路与测试记录**

- 页面记录的测试型号为 KC.HIGH.S，数据时间为 2025-12-09。
- IPv4 去程/回程记录：电信 CN2/CN2、移动 CMI/CMI、联通 4837/4837。
- IPv6 去程/回程记录：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- 页面给出的综合评级为 E5（一般），属于来源页面的历史评测结论，并非本站独立复测。

**使用观察（重新整理）**

历史反馈提到该系列曾进行过 CPU 平台升级，计算性能评价相对积极，但磁盘 I/O 表现没有同步改善。另有用户反馈认为原生 IP 的流媒体/区域识别表现有吸引力，但端口带宽偏小。实际体验会受具体节点、套餐和使用时段影响，不能直接套用到全部型号。

#### 香港 KC 物理服务器 {#hongkong-kc-baremetal}

| 型号 | 售价（人民币） | 核心 | 内存 | 存储 | 月流量（双向） | 带宽 | 备注 | 官网优惠价 / 购买 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| HK.KC.M.S | ¥350/月；¥4,200/年 | 12 | 32 GB | 480 GB | 1 TB（双向） | 50 Mbps | 可自定义配置 | <a href="https://ds.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |

**线路与测试记录**

- 页面测试时间：2025-12-16。
- 参测型号：HK.KC.M.S；来源页面评级 E4（尚可）。
- IPv4 去程/回程：电信 CN2/CN2、移动 CMI/CMI、联通 10099/10099。
- IPv6 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。

**硬件与使用观察**

历史记录提及该配置使用 480 GB MLC SATA 固态硬盘。使用者反馈建站体验总体可用，偶尔会遇到响应较慢的情况。该信息是单一用户场景的反馈，不代表所有负载和时间段；如果用于数据库、持续写入或高并发业务，应自行测试磁盘 I/O 和持续负载表现。

#### 香港 EQ 系列 {#hongkong-eq}

| 型号 | 售价（人民币） | 核心 | 内存 | 存储 | 月流量（双向） | 带宽 | 备注 | 官网优惠价 / 购买 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| HK.EQ.S | ¥35/月；¥420/年 | 1 | 1 GB | 20 GB | 500 GB（双向） | 50 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.EQ.M | ¥60/月；¥720/年 | 2 | 2 GB | 40 GB | 1 TB（双向） | 75 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.EQ.L | ¥120/月；¥1,440/年 | 4 | 4 GB | 80 GB | 2 TB（双向） | 100 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.EQ.XL | ¥220/月；¥2,640/年 | 8 | 8 GB | 160 GB | 4 TB（双向） | 125 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |

**线路与测试记录**

- 页面测试时间：2025-12-09，参测型号 HK.EQ.S，来源页面评级 E4（尚可）。
- IPv4 去程/回程：电信 CN2/CMI、移动 CMI/CMI、联通 4837/4837。
- IPv6 去程/回程：电信 163/4837、移动 CMI/CMI、联通 4837/4837。

**使用观察**

历史评测提到该系列曾出现去程采用优化线路、回程以 CMI 为主的情况；当时的非高峰速率测试没有达到套餐标称值，评测者据此认为带宽冗余有限。IP 识别方面的记录对 IPv4、IPv6 均给出香港原生 IP 的判断。线路可能随运营商策略和产品调整而变化，不能把旧路由记录视为当前承诺。

#### 香港 MG-BGP 系列 {#hongkong-mgbgp}

| 型号 | 售价（人民币） | 核心 | 内存 | 存储 | 月流量（双向） | 带宽 | 备注 | 官网优惠价 / 购买 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| HK.MG.BGP.S | ¥25/月；¥300/年 | 1 | 1 GB | 20 GB | 500 GB（双向） | 100 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.BGP.M | ¥45/月；¥540/年 | 2 | 2 GB | 40 GB | 1 TB（双向） | 200 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.BGP.XM | ¥65/月；¥780/年 | 2 | 4 GB | 60 GB | 1.5 TB（双向） | 300 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.BGP.L | ¥80/月；¥960/年 | 2 | 4 GB | 80 GB | 2 TB（双向） | 400 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.BGP.XL | ¥110/月；¥1,320/年 | 4 | 8 GB | 120 GB | 3 TB（双向） | 500 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.BGP.XXL | ¥140/月；¥1,680/年 | 4 | 8 GB | 160 GB | 4 TB（双向） | 500 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.BGP.XXXL | ¥200/月；¥2,400/年 | 8 | 16 GB | 240 GB | 6 TB（双向） | 500 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |

**线路与测试记录**

- 页面记录的测试型号为 HK.MG.BGP.L，数据时间 2026-05-21，来源页面评级 E5（一般）。
- IPv4 去程/回程：电信 CN2/10099、移动 CMI/10099、联通 4837/10099。

**使用观察**

历史更新记录指出，该系列产品规格和线路曾发生较明显调整，后续记录中三网回程均转为联通方向；评测页面结合其历史延迟数据认为整体稳定性变化不大。更早的反馈则提到原生 IP、单线程速度表现，以及偶发卡顿现象。由于线路信息有时间属性，购买前应以自己的运营商进行路由追踪和晚高峰测试。

#### 香港 MG-GB 系列 {#hongkong-mggb}

该系列资料强调较高端口带宽，并可选高防 IP。套餐中包含仅提供 IPv6 的型号，购买前应确认应用是否支持 IPv6-only 环境。

| 型号 | 售价/计费周期 | 核心 | 内存 | 存储 | 月流量（双向） | 带宽 | 备注 | 官网优惠价 / 购买 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| HK.MG.IPV6 | ¥45/半年（约 ¥7.50/月） | 1 | 1 GB | 20 GB | 1 TB（双向） | 500 Mbps | 仅 IPv6 | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.GB.S | ¥65/半年（约 ¥10.83/月） | 1 | 1 GB | 20 GB | 1 TB（双向） | 500 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.GB.M | ¥65/季度（约 ¥21.67/月） | 2 | 2 GB | 40 GB | 2 TB（双向） | 750 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.GB.XM | ¥30/月 | 2 | 4 GB | 60 GB | 3 TB（双向） | 1 Gbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.GB.L | ¥40/月 | 4 | 4 GB | 80 GB | 4 TB（双向） | 1.5 Gbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.GB.XL | ¥55/月 | 4 | 8 GB | 120 GB | 6 TB（双向） | 2 Gbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.GB.XXL | ¥70/月 | 8 | 8 GB | 160 GB | 8 TB（双向） | 2.5 Gbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.MG.GB.XXXL | ¥100/月 | 8 | 16 GB | 240 GB | 12 TB（双向） | 3 Gbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |

**线路与测试记录**

- 页面测试型号：HK.MG.GB.L；记录时间 2026-09-15；来源页面评级 E6（较差）。
- IPv4 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。
- IPv6 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。

**使用观察**

历史反馈认为该系列 CPU 表现尚可，但部分测试中的磁盘 I/O 较弱；网络方面不同运营商体验并不一致。较早的使用反馈提到高规格型号包含原生 IP，适合关注 IP 属性的用户。需要大流量或高带宽的用户，仍应确认峰值带宽是否共享、流量统计方式以及持续传输时的实际速度。

#### 香港 MG 物理服务器 {#hongkong-mg-baremetal}

| 型号 | 售价（人民币） | 核心 | 内存 | 存储 | 月流量（双向） | 带宽 | 备注 | 官网优惠价 / 购买 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| HK.MG.A | ¥800/月；¥9,600/年 | 32 | 64 GB | 1,000 GB | 15 TB（双向） | 1 Gbps | — | <a href="https://ds.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |

**线路与测试记录**

- 页面测试时间：2025-12-09，参测型号 HK.MG.A，来源页面评级 E4（尚可）。
- IPv4 去程/回程：电信 CN2/CMI、移动 CMI/CMI、联通 4837/CMI。

**硬件、网络与适用场景**

历史资料提及该机型采用 Dell PowerEdge C6320 平台，磁盘记录为 SATA 接口的 Crucial BX500。评测记录认为磁盘性能并不突出，但流量额度和端口带宽对预算有限、流量需求较高的用户有一定吸引力；资料还提及当时支持未使用流量结转，以及额外购买流量的历史价格。另一方面，历史观察指出 MG 机房线路曾出现断线或路由切换，因此对稳定性要求高的生产业务应先进行持续监测和压力测试。

#### 香港 CLD 系列 {#hongkong-cld}

资料将 CLD 描述为较早期、强调性价比的机房系列。

| 型号 | 售价（人民币） | 核心 | 内存 | 存储 | 月流量（双向） | 带宽 | 备注 | 官网优惠价 / 购买 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| HK.CLD.S | ¥25/月；¥300/年 | 1 | 1 GB | 20 GB | 300 GB（双向） | 50 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.CLD.M | ¥35/月；¥420/年 | 1 | 1 GB | 30 GB | 500 GB（双向） | 60 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.CLD.L | ¥50/月；¥600/年 | 1 | 2 GB | 40 GB | 800 GB（双向） | 70 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.HIGH.S | ¥80/月；¥960/年 | 2 | 4 GB | 60 GB | 1 TB（双向） | 70 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.HIGH.M | ¥150/月；¥1,800/年 | 4 | 8 GB | 120 GB | 2 TB（双向） | 70 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.HIGH.L | ¥250/月；¥3,000/年 | 8 | 16 GB | 180 GB | 3 TB（双向） | 70 Mbps | 原生 IP | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |

**线路与测试记录**

- 页面测试型号 HK.CLD.L，数据时间 2026-05-26，来源页面评级 E5（一般）。
- IPv4 去程/回程：电信 CN2/10099、移动 CMI/CMI、联通 4837/10099。

**使用观察**

历史评测认为该系列价格相对有吸引力，但整体网络表现比较普通。关于非原生 IP 型号的历史对比反馈显示，在特定 IP 解锁场景中与同系列其他产品未必存在明显差异；若对原生 IP 有明确要求，应在下单前确认具体型号和 IP 属性，不应只依据系列名称判断。

#### 香港大盘系列 {#hongkong-storage}

该系列主要面向需要较大存储容量和流量额度的场景。大容量硬盘与高 I/O 性能是两回事，适合文件存储、备份或对随机读写要求不高的用途；数据库和高并发应用需要单独评估磁盘性能。

| 型号 | 售价（人民币） | 核心 | 内存 | 存储 | 月流量（双向） | 带宽 | 备注 | 官网优惠价 / 购买 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| HK.ST.S | ¥40/月；¥480/年 | 1 | 1 GB | 250 GB | 5 TB（双向） | 1 Gbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.ST.M | ¥80/月；¥960/年 | 2 | 2 GB | 500 GB | 10 TB（双向） | 2 Gbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.ST.L | ¥140/月；¥1,680/年 | 4 | 4 GB | 1,000 GB | 20 TB（双向） | 3.5 Gbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| HK.ST.XL | ¥260/月；¥3,120/年 | 8 | 8 GB | 2,000 GB | 40 TB（双向） | 5 Gbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |

**线路与测试记录**

- 页面测试型号 HK.ST.S，数据时间 2026-06-27，来源页面评级 E5（一般）。
- IPv4 去程/回程：电信 163/163、移动 CMI/CMI、联通 4837/4837。

**使用观察**

历史评测将其定位为以 HDD 大容量存储为主要特点的产品，并提醒随着使用量增长，磁盘读写性能可能成为瓶颈；当时的测试记录对写入性能评价偏低。IP 质量方面的历史反馈相对正面。因此，选购时应先明确是需要容量还是 IOPS，不要仅凭 1 Gbps 以上的端口标称值判断整机适合高性能业务。

## 韩国 {#korea}

### 韩国经典云 {#korea-classic}

页面资料介绍该系列位于韩国首尔，提供多线路 BGP 网络优化。

| 型号 | 售价（人民币） | 核心 | 内存 | 存储 | 月流量（双向） | 带宽 | 备注 | 官网优惠价 / 购买 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| KR.S | ¥25/月；¥300/年 | 1 | 1 GB | 20 GB | 500 GB（双向） | 30 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| KR.M | ¥40/月；¥480/年 | 1 | 2 GB | 40 GB | 1 TB（双向） | 30 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |
| KR.L | ¥50/月；¥600/年 | 2 | 2 GB | 60 GB | 1 TB（双向） | 30 Mbps | — | <a href="https://vm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |

**线路与测试记录**

- 页面测试型号 KR.S，数据时间 2026-06-01，来源页面评级 E5（一般）。
- IPv4 去程/回程：电信 163/CN2、移动 CMI/CMI、联通 4837/4837。

**使用观察**

历史更新记录提到电信回程曾从包含 CN2 跳点的路由调整为 163，评测者当时观察到实际表现变化并不明显；较早的反馈认为该韩国节点具有一定直连线路特点，但端口带宽相对有限。由于跨境线路会动态调整，建议在自己的网络环境中进行 Ping、MTR 和实际下载测试。

### 韩国弹性云 {#korea-elastic}

弹性云采用硬件费用与流量费用分开计费的方式，适合希望按需调整配置、流量用量相对可控的用户。页面所列为一个参考配置：

| 产品 | 月度硬件参考价 | CPU 核心 | 内存 | 存储 | 流量费用 | 带宽 | 备注 | 官网优惠价 / 购买 |
|---|---:|---:|---:|---:|---:|---:| --- |
| 韩国弹性云 | ¥42.84 | 1 | 2 GB | 20 GB | ¥0.10/GB | 50 Mbps | 流量另计，可自定义配置 | <a href="https://cvm.dogyun.com/server/create" target="_blank" rel="nofollow noopener">查看官网优惠价</a> |

**线路与测试记录**

- 页面测试型号：韩国弹性云；数据时间 2026-02-10；来源页面评级 E4+（尚可）。
- IPv4 去程/回程：电信 CN2/CN2、移动 CMI/CMI、联通 4837/4837。

**与经典云的线路差异**

历史对比记录认为，弹性云与经典云的主要差异之一出现在电信去程：当时经典云记录为 163，弹性云记录为 CN2，Ping 结果相差数毫秒。弹性云的计费模式则是固定硬件费用叠加流量费用，因此总成本需要根据实际流量计算，不能只比较表面月租。

## 线路、IP 与性能数据应该怎样看 {#network-notes}

以上网络数据是来源页面在不同日期对指定测试型号留下的历史记录。CN2、CMI、4837、10099 和 163 分别代表不同网络路由或运营商网络标识，去程和回程也可能并不相同。即使同一个服务商、同一个国家或城市，不同机房系列也可能使用不同上游和路由策略，因此不能将某一型号的测试结果推断到该商家的全部产品。

购买前建议重点核实以下事项：

1. **确认具体机房与型号。** 同为香港节点，KC、EQ、MG、CLD 和大盘系列的网络与资源配置并不相同。
2. **区分端口带宽和实际吞吐。** 1 Gbps 或更高端口不代表任意时间都能持续跑满，还要考虑共享情况、线路拥塞、流量限制和磁盘读写。
3. **核对流量统计规则。** 表格中的双向流量与单向流量口径不同，弹性云还需要把流量单价计入总成本。
4. **确认 IP 类型。** 原生 IP、普通数据中心 IP、IPv4 和 IPv6-only 是不同概念，应用兼容性也不同。
5. **测试目标运营商线路。** 如果主要用户在中国大陆，应分别从电信、联通、移动网络进行去程、回程和晚高峰测试。
6. **关注磁盘性能。** 大容量 HDD 适合容量优先的用途，不一定适合数据库、缓存或大量随机读写。
7. **核对续费与售后政策。** 首购价格、续费价格、退款条件、流量补充费用、工单响应时间都应在付款前确认。

## DogYun 产品如何选择 {#buying-guide}

如果更关注香港多线路和可选高防能力，可以优先对照 KC 系列的具体套餐；若希望在较低月租下获得较高端口带宽，可以把 EQ、MG-BGP 和 MG-GB 放在一起比较，但要特别关注实测线路与磁盘性能。需要物理服务器的用户，可以分别查看 KC 物理机和 MG 物理机的 CPU、内存、硬盘类型、流量配额及网络稳定性。存储容量优先的场景可以研究大盘系列，但不宜把大容量等同于高性能。韩国节点则应在经典云和弹性云之间比较网络路径与流量计费，结合自己的月流量估算实际支出。

以上选择建议只根据页面记录的产品规格和历史测试信息归纳，不构成对当前库存、性能或服务质量的保证。页面数据可能已随服务商产品更新而变化，最终请以购买时展示的配置、价格和服务条款为准。

## 资料范围与更新说明 {#source-notes}

本页将公开产品资料中的规格、价格、线路记录和评测观察重新组织为独立的中文说明，并非服务商官方页面，也不是本站对所有型号进行的现场测试。历史评级和网络记录均保留其对应测试型号与日期；用户体验内容采用概述方式呈现，不将个别反馈包装成普遍结论。

**资料核对日期：2026-12-15。** 后续如有新的套餐截图、官方配置说明或本站实测数据，可按机房、型号、测试时间逐项更新。没有得到确认的规格不会用推测值补齐。
