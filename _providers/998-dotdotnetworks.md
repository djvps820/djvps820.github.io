---
name: "Dotdot Networks"
title: "Dotdot Networks 美国 VPS 怎么选？Global、CU4837、CN2 GIA 与独立服务器档案"
keywords: ["Dotdot Networks", "Dotdot Networks VPS", "Dotdot Networks 美国 VPS", "美国 VPS", "美国 CN2 GIA VPS", "美国 CU4837 VPS", "CU9929 CMIN2", "美国多 IP VPS", "美国高防 VPS", "美国独立服务器", "AMD EPYC VPS"]
provider_id: "dotdotnetworks"
permalink: /idc/dotdotnetworks.html
description: "Dotdot Networks 美国 VPS 与独立服务器资料档案，整理 Global 国际网络、CU4837、CN2 GIA、CU9929+CMIN2、多个 IPv4 地址 VPS、高防 VPS 及美国物理服务器系列，分别列出 AMD EPYC 配置、NVMe 容量、流量、端口和 IP 资源。"
regions: ["美国洛杉矶", "美国"]
categories: ["KVM VPS", "国际 BGP", "CU4837", "CN2 GIA", "CU9929", "CMIN2", "多 IP VPS", "高防 VPS", "美国独立服务器"]
updated: "2027-01-01"
plans:
  - "美国 VPS Global 国际网络"
  - "美国 VPS CU4837"
  - "美国 VPS CN2 GIA"
  - "美国 VPS CU9929 + CMIN2"
  - "美国多 IP VPS CU9929 + CMIN2"
  - "美国高防 VPS CU9929 + CMIN2"
  - "美国独立服务器与宿主机系列"
tests:
  - "Global 1C1G1TIN（US）历史路由记录，2025-07-02"
  - "CU4837 2C1G1TCU（US）历史路由记录，2025-07-03"
  - "CN2 GIA 2C1G500GCN2（US）历史路由记录，2025-07-05，后续更新 2026-05-12"
  - "CU9929 + CMIN2 2C1G500GCNBGP（US）历史路由记录，2025-07-08"
---
Dotdot Networks 是一家以美国服务器资源为主的服务商，产品覆盖普通国际网络 VPS、面向中国大陆优化的多种线路 VPS、多 IP 地址 VPS、高防 VPS，以及配置更高的美国独立服务器。它的产品并不是简单地按 CPU 和内存划分档次：相同核心数的实例，可能对应不同的回国路由、端口速率、流量上限和 IP 数量。选型时先确定业务面向的访问地区，再比较具体系列，会比只按套餐名称或核心数挑选更可靠。

目前公开资料中，VPS 产品均以 KVM 虚拟化为主，CPU 使用 AMD EPYC 平台，系统盘主要采用 NVMe SSD，并提供 IPv4 地址。不同产品页面给出的硬盘容量和线路选项存在差别，因此下文按系列单独列出；没有在产品规格中明确出现的 CPU 具体代际、IP 原生属性和独享资源情况，不作推断。

## 产品目录与地区导航 {#product-directory}

- **美国普通国际网络**：[Global VPS](#global-vps)
- **美国联通优化网络**：[CU4837 VPS](#cu4837-vps)
- **美国电信精品网络**：[CN2 GIA VPS](#cn2gia-vps)
- **美国联通与移动精品组合**：[CU9929 + CMIN2 VPS](#cu9929-cmin2-vps)
- **多地址资源**：[多 IP VPS](#multi-ip-vps)
- **攻击缓解产品**：[Anti-DDoS VPS](#anti-ddos-vps)
- **物理服务器**：[美国独立服务器与宿主机](#dedicated-server)
- **线路和资源说明**：[线路差异](#network-differences)、[IP 地址注意事项](#ip-notes)、[选购建议](#selection)、[常见问题](#faq)

## 美国 Global VPS：面向国际访问的基础系列 {#global-vps}

Global 系列主要面向国际网络访问，公开介绍列出 Arelion、NTT 等上游，适合目标用户分布在多个国家和地区、并不要求固定走某条中国大陆精品回程线路的业务。其产品有按月流量计费和限速不限流量两种形式，二者的使用方式差异很大。

| 型号 | CPU | 内存 | NVMe 存储 | 流量 | 端口带宽 | IPv4 | 虚拟化 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 1C1G1TIN | AMD EPYC 1 核 | 1GB DDR4 | 10GB | 1TB 双向 | 1Gbps | 1 个 | KVM |
| 2C1G2TIN | AMD EPYC 2 核 | 1GB DDR4 | 20GB | 2TB 双向 | 1Gbps | 1 个 | KVM |
| 4C2G4TIN | AMD EPYC 4 核 | 2GB DDR4 | 30GB | 4TB 双向 | 3Gbps | 1 个 | KVM |
| 6C4G6TIN | AMD EPYC 6 核 | 4GB DDR4 | 40GB | 6TB 双向 | 4Gbps | 1 个 | KVM |
| 8C6G10TIN | AMD EPYC 8 核 | 6GB DDR4 | 50GB | 10TB 双向 | 5Gbps | 1 个 | KVM |
| 10C8G14TIN | AMD EPYC 10 核 | 8GB DDR4 | 60GB | 14TB 双向 | 10Gbps | 1 个 | KVM |
| 12C10G20TIN | AMD EPYC 12 核 | 10GB DDR4 | 80GB | 20TB 双向 | 10Gbps | 1 个 | KVM |
| 16C14G32TIN | AMD EPYC 16 核 | 14GB DDR4 | 100GB | 32TB 双向 | 10Gbps | 1 个 | KVM |
| 8C6G200MIN | AMD EPYC 8 核 | 6GB DDR4 | 50GB | 不限流量 | 200Mbps | 1 个 | KVM |
| 12C10G500MIN | AMD EPYC 12 核 | 10GB DDR4 | 80GB | 不限流量 | 500Mbps | 1 个 | KVM |
| 16C14G1000MIN | AMD EPYC 16 核 | 14GB DDR4 | 100GB | 不限流量 | 1Gbps | 1 个 | KVM |

表中 TIN 型号按月流量额度计算，MIN 型号则通过限制端口速率提供不限流量方案。若运行企业网站、海外 API 或跨国应用，Global 系列可作为普通国际网络节点评估；若用户集中在中国大陆，应当与 CU4837、CN2 GIA 和 CU9929 + CMIN2 分别进行路由测试，不宜把国际 BGP 直接当成回国优化线路。

DigVPS 历史记录中的 1C1G1TIN 参测样本，电信去回程为 163/163、联通为 4837/4837、移动为 CMI/CMI。记录曾提到 IP 地理库识别结果与常见美国地址不同。单个地址的识别情况不代表整个系列，也不能据此承诺其他 IP 的注册地或平台解锁能力。

## 美国 CU4837 VPS：联通方向优化系列 {#cu4837-vps}

CU4837 系列的产品说明强调联通 CU4837 网络，三网回程历史记录也以 AS4837 为主要方向。其规格同时包含按流量计费的高速端口型号，以及限速不限流量型号。需要留意的是，10Gbps 等端口标称值并不等于长期可持续吞吐，实际体验仍取决于共享资源、路由拥塞和目标端网络。

| 型号 | CPU | 内存 | NVMe 存储 | 流量 | 端口带宽 | IPv4 | 虚拟化 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 2C1G1TCU | AMD EPYC 2 核 | 1GB DDR4 | 10GB | 1TB 双向 | 1Gbps | 1 个 | KVM |
| 4C2G2TCU | AMD EPYC 4 核 | 2GB DDR4 | 20GB | 2TB 双向 | 1Gbps | 1 个 | KVM |
| 6C4G4TCU | AMD EPYC 6 核 | 4GB DDR4 | 30GB | 4TB 双向 | 1Gbps | 1 个 | KVM |
| 8C6G6TCU | AMD EPYC 8 核 | 6GB DDR4 | 40GB | 6TB 双向 | 2Gbps | 1 个 | KVM |
| 10C8G8TCU | AMD EPYC 10 核 | 8GB DDR4 | 50GB | 8TB 双向 | 2Gbps | 1 个 | KVM |
| 12C10G12TCU | AMD EPYC 12 核 | 10GB DDR4 | 60GB | 12TB 双向 | 3Gbps | 1 个 | KVM |
| 14C12G16TCU | AMD EPYC 14 核 | 12GB DDR4 | 80GB | 16TB 双向 | 4Gbps | 1 个 | KVM |
| 16C14G20TCU | AMD EPYC 16 核 | 14GB DDR4 | 100GB | 20TB 双向 | 5Gbps | 1 个 | KVM |
| 18C16G32TCU | AMD EPYC 18 核 | 16GB DDR4 | 120GB | 32TB 双向 | 10Gbps | 1 个 | KVM |
| 2C1G10MCU | AMD EPYC 2 核 | 1GB DDR4 | 20GB | 不限流量 | 10Mbps | 1 个 | KVM |
| 4C2G50MCU | AMD EPYC 4 核 | 2GB DDR4 | 40GB | 不限流量 | 50Mbps | 1 个 | KVM |
| 6C4G100MCU | AMD EPYC 6 核 | 4GB DDR4 | 60GB | 不限流量 | 100Mbps | 1 个 | KVM |
| 8C6G200MCU | AMD EPYC 8 核 | 6GB DDR4 | 80GB | 不限流量 | 200Mbps | 1 个 | KVM |
| 10C8G500MCU | AMD EPYC 10 核 | 8GB DDR4 | 100GB | 不限流量 | 500Mbps | 1 个 | KVM |
| 12C10G1000MCU | AMD EPYC 12 核 | 10GB DDR4 | 160GB | 不限流量 | 1Gbps | 1 个 | KVM |

历史参测型号 2C1G1TCU 的去程记录为电信 163、移动 CMI、联通 4837；回程记录为电信 4837、移动 4837、联通 4837。该结果说明样本当时的回程方向偏向 AS4837，但不意味着不同地区、不同时间的三网访问路径完全一致。

CU4837 系列官方说明特别指出，所提供的是数据中心 IP，不承诺流媒体解锁，也不承诺因 IP 在中国大陆受到屏蔽而免费更换。因此，如果业务对 IP 可用性、平台识别或国内访问限制比较敏感，建议先评估 IP 风险，再决定是否用于正式业务。

## 美国 CN2 GIA VPS：电信精品网络系列 {#cn2gia-vps}

CN2 GIA 系列面向重视电信方向网络质量的用户。官方线路描述以 CN2 GIA 为核心，历史测试显示电信去回程均为 CN2；移动去回程使用 CMIN2，联通去程为 4837、回程为 CN2。不同型号仍有不同端口和流量档位，不能因为同属 CN2 GIA 就认为网络资源完全相同。

| 型号 | CPU | 内存 | NVMe 存储 | 流量 | 端口带宽 | IPv4 | 虚拟化 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 2C1G500GCN2 | AMD EPYC 2 核 | 1GB DDR4 | 20GB | 500GB 双向 | 50Mbps | 1 个 | KVM |
| 2C1G3MCN2 | AMD EPYC 2 核 | 1GB DDR4 | 10GB | 不限流量 | 3Mbps | 1 个 | KVM |
| 4C2G1TCN2 | AMD EPYC 4 核 | 2GB DDR4 | 30GB | 1TB 双向 | 100Mbps | 1 个 | KVM |
| 6C2G10MCN2 | AMD EPYC 6 核 | 2GB DDR4 | 40GB | 不限流量 | 10Mbps | 1 个 | KVM |
| 6C4G2TCN2 | AMD EPYC 6 核 | 4GB DDR4 | 40GB | 2TB 双向 | 150Mbps | 1 个 | KVM |
| 10C6G4TCN2 | AMD EPYC 10 核 | 6GB DDR4 | 60GB | 4TB 双向 | 200Mbps | 1 个 | KVM |
| 12C8G6TCN2 | AMD EPYC 12 核 | 8GB DDR4 | 80GB | 6TB 双向 | 250Mbps | 1 个 | KVM |
| 14C10G8TCN2 | AMD EPYC 14 核 | 10GB DDR4 | 100GB | 8TB 双向 | 300Mbps | 1 个 | KVM |
| 8C6G30MCN2 | AMD EPYC 8 核 | 6GB DDR4 | 60GB | 不限流量 | 30Mbps | 1 个 | KVM |
| 10C8G50MCN2 | AMD EPYC 10 核 | 8GB DDR4 | 80GB | 不限流量 | 50Mbps | 1 个 | KVM |
| 16C12G12TCN2 | AMD EPYC 16 核 | 12GB DDR4 | 120GB | 12TB 双向 | 500Mbps | 1 个 | KVM |
| 12C10G100MCN2 | AMD EPYC 12 核 | 10GB DDR4 | 100GB | 不限流量 | 100Mbps | 1 个 | KVM |
| 14C12G200MCN2 | AMD EPYC 14 核 | 12GB DDR4 | 120GB | 不限流量 | 200Mbps | 1 个 | KVM |

这里同时存在 3Mbps、10Mbps 等低速不限流量型号，也有 50Mbps 至 500Mbps 的按量计费型号。不限流量并不等于适合大文件传输：如果端口只有 3Mbps，实际下载速度仍会受到明显限制。对于访问量稳定的网站、接口服务或远程管理，可按流量峰值与带宽需求选择；若需要频繁分发文件，则应优先评估端口速率和双向流量额度。

历史参测型号 2C1G500GCN2 的路由记录为电信 CN2/CN2、移动 CMIN2/CMIN2、联通 4837/CN2。后续记录曾更新性能与网络状态，同时历史资料也出现过 IP 识别结果异常及联通部分地区连通性问题。IP 数据库、运营商策略和路由会发生变化，不应把某次测试结果视为永久属性。

## 美国 CU9929 + CMIN2 VPS：联通与移动精品组合 {#cu9929-cmin2-vps}

CU9929 + CMIN2 系列的主要特点是联通 CU9929 与移动 CMIN2 的组合回程方向。它与 CN2 GIA 系列不是同一线路：虽然部分型号也有电信 CN2 去程，但不能因此把它归类为三网 CN2 GIA。产品同样提供按量计费与限速不限流量两种规格。

| 型号 | CPU | 内存 | NVMe 存储 | 流量 | 端口带宽 | IPv4 | 虚拟化 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 2C1G500GCNBGP | AMD EPYC 2 核 | 1GB DDR4 | 10GB | 500GB 双向 | 50Mbps | 1 个 | KVM |
| 2C1G3MCNBGP | AMD EPYC 2 核 | 1GB DDR4 | 10GB | 不限流量 | 3Mbps | 1 个 | KVM |
| 4C2G1TCNBGP | AMD EPYC 4 核 | 2GB DDR4 | 20GB | 1TB 双向 | 50Mbps | 1 个 | KVM |
| 6C4G2TCNBGP | AMD EPYC 6 核 | 4GB DDR4 | 30GB | 2TB 双向 | 100Mbps | 1 个 | KVM |
| 4C2G10MCNBGP | AMD EPYC 4 核 | 2GB DDR4 | 20GB | 不限流量 | 10Mbps | 1 个 | KVM |
| 8C6G4TCNBGP | AMD EPYC 8 核 | 6GB DDR4 | 50GB | 4TB 双向 | 100Mbps | 1 个 | KVM |
| 10C8G6TCNBGP | AMD EPYC 10 核 | 8GB DDR4 | 60GB | 6TB 双向 | 200Mbps | 1 个 | KVM |
| 12C10G8TCNBGP | AMD EPYC 12 核 | 10GB DDR4 | 80GB | 8TB 双向 | 200Mbps | 1 个 | KVM |
| 14C12G12TCNBGP | AMD EPYC 14 核 | 12GB DDR4 | 100GB | 12TB 双向 | 500Mbps | 1 个 | KVM |
| 6C4G30MCNBGP | AMD EPYC 6 核 | 4GB DDR4 | 30GB | 不限流量 | 30Mbps | 1 个 | KVM |
| 16C14G16TCNBGP | AMD EPYC 16 核 | 14GB DDR4 | 120GB | 16TB 双向 | 500Mbps | 1 个 | KVM |
| 8C6G50MCNBGP | AMD EPYC 8 核 | 6GB DDR4 | 40GB | 不限流量 | 50Mbps | 1 个 | KVM |
| 10C8G100MCNBGP | AMD EPYC 10 核 | 8GB DDR4 | 60GB | 不限流量 | 100Mbps | 1 个 | KVM |
| 16C14G200MCNBGP | AMD EPYC 16 核 | 14GB DDR4 | 100GB | 不限流量 | 200Mbps | 1 个 | KVM |

该系列历史参测型号为 2C1G500GCNBGP，去程记录为电信 CN2、移动 CMIN2、联通 4837；回程为电信 9929、移动 CMIN2、联通 9929。与 CN2 GIA 相比，这一线路组合更突出联通与移动方向的回程优化，电信用户则应结合具体地区和当前路由单独判断。

## 美国多 IP VPS：CU9929 + CMIN2 地址资源系列 {#multi-ip-vps}

多 IP VPS 与普通单 IPv4 VPS 的主要区别是地址数量和虚拟化方式。小规格型号仍采用 KVM；较大地址数量的型号使用 Hyper-V，并配置成组 IPv4 地址。多 IP 资源适合需要多个独立服务地址的业务，但地址数量多不代表地址具有住宅属性，也不代表各地址在所有平台上都能获得相同信誉。

| 型号 | CPU | 内存 | NVMe 存储 | 流量 | 端口带宽 | IPv4 数量 | 虚拟化 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 8C6G10M13IP | AMD EPYC 8 核 | 6GB DDR4 | 80GB | 不限流量 | 10Mbps | 13 个 | KVM |
| 10C8G20M25IP | AMD EPYC 10 核 | 8GB DDR4 | 100GB | 不限流量 | 20Mbps | 25 个 | KVM |
| 24C32G50M116IP | AMD EPYC 24 核 | 32GB DDR4 | 40GB + 240GB NVMe | 不限流量 | 50Mbps | 116 个（/27 × 4） | Hyper-V |
| 32C64G100M232IP | AMD EPYC 32 核 | 64GB DDR4 | 40GB + 1000GB NVMe | 不限流量 | 100Mbps | 232 个（/27 × 8） | Hyper-V |

这里的多个 IPv4 地址以产品规格中列出的数量为准。大地址池型号的存储采用系统盘与数据盘组合描述，不能简单将两块盘容量误认为同一块系统盘。若应用需要为每个服务绑定独立地址，应进一步确认地址是否独立路由、是否支持反向解析、是否允许批量绑定，以及地址段的历史使用情况。

## 美国 Anti-DDoS VPS：CU9929 + CMIN2 高防系列 {#anti-ddos-vps}

高防 VPS 的产品介绍标注面向中国方向的 DDoS 缓解能力，并采用 CU9929 + CMIN2 回程组合。规格中包含 50G 至 200G 不同档位的防护标注。防护数值属于产品说明中的容量参数，不应直接等同于所有攻击类型、所有协议和所有持续时间下都能达到相同清洗效果。

| 型号 | CPU | 内存 | NVMe 存储 | 流量 | 端口带宽 | 标注防护 | IPv4 | 虚拟化 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 4C2G20M50GDDOS | AMD EPYC 4 核 | 2GB DDR4 | 50GB | 不限流量 | 20Mbps | 50G | 3 个 | KVM |
| 8C6G30M80GDDOS | AMD EPYC 8 核 | 6GB DDR4 | 80GB | 不限流量 | 30Mbps | 80G | 3 个 | KVM |
| 12C10G40M100GDDOS | AMD EPYC 12 核 | 10GB DDR4 | 100GB | 不限流量 | 40Mbps | 100G | 3 个 | KVM |
| 16C14G50M150GDDOS | AMD EPYC 16 核 | 14GB DDR4 | 120GB | 不限流量 | 50Mbps | 150G | 5 个 | KVM |
| 18C16G80M200GDDOS | AMD EPYC 18 核 | 16GB DDR4 | 160GB | 不限流量 | 80Mbps | 200G | 5 个 | KVM |

产品介绍中还提到高防流量经 CU9929 与 CMIN2 回程。需要注意，带宽和防护是两种不同指标：20Mbps 端口不会因为标注 50G 防护就变成 50Gbps 业务带宽。对在线游戏、API、网站等业务，应核实防护覆盖范围、清洗触发条件、清洗后的可用带宽、误封处理方式和黑洞策略。具体防护细节未在可核实规格中完整披露的部分，均应在部署前确认。

## 美国独立服务器：通用型、宿主机与多 IP 资源 {#dedicated-server}

除 VPS 外，Dotdot Networks 还提供美国物理服务器。公开资料中的产品可分为 VPS 宿主机型、通用物理机和多 IP 物理机。它们与 KVM VPS 不同，配置包含整机 CPU、内存、NVMe 容量和批量 IPv4 地址，部分型号还允许在不同线路组合之间选择。

### VPS 宿主机型：AMD EPYC 7002 {#host-server}

| 型号 | CPU | 内存 | NVMe 存储 | CU9929 + CMIN2 选项 | CU4837 选项 | IPv4 |
| --- | --- | ---: | ---: | --- | --- | ---: |
| VPS Production A | EPYC 7002，64 核 / 128 线程 | 128GB DDR4 | 3.84TB | 50Mbps 不限流量，或 500Mbps / 20TB | 500Mbps 不限流量，或 5Gbps / 200TB | 125（/25） |
| VPS Production B | EPYC 7002，64 核 / 128 线程 | 256GB DDR4 | 3.84TB | 50Mbps 不限流量，或 500Mbps / 20TB | 500Mbps 不限流量，或 5Gbps / 200TB | 125（/25） |
| VPS Production C | EPYC 7002，64 核 / 128 线程 | 512GB DDR4 | 3.84TB | 100Mbps 不限流量，或 500Mbps / 40TB | 1Gbps 不限流量，或 5Gbps / 400TB | 253（/24） |
| VPS Production D | 双路 EPYC 7002，128 核 / 256 线程 | 512GB DDR4 | 7.68TB | 100Mbps 不限流量，或 500Mbps / 50TB | 1Gbps 不限流量，或 10Gbps / 500TB | 253（/24） |

宿主机系列提供较大的 CPU、内存和 IPv4 资源，适合用于虚拟化节点或需要较多实例的业务。线路选项需要在订购时明确，不能把同一台服务器的两种可选线路理解为同时叠加。规格中的流量配额和端口速率为不同可选方案，最终应以实际选定的配置为准。

### 通用型物理服务器 {#general-server}

| 型号 | CPU | 内存 | NVMe 存储 | 网络选项 | IPv4 |
| --- | --- | ---: | ---: | --- | ---: |
| General A | 双路 E5-2673 v4，40 核 / 80 线程 | 64GB DDR4 | 3.84TB | CU9929 + CMIN2：50Mbps 不限流量；CU4837：500Mbps 不限流量；Global：1Gbps 不限流量 | 5（/29） |
| General B | 双路 E5-2673 v4，40 核 / 80 线程 | 64GB DDR4 | 3.84TB | CU4837：10Gbps 不限流量 | 5（/29） |
| General C | 双路 E5-2673 v4，40 核 / 80 线程 | 64GB DDR4 | 3.84TB | CU9929 + CMIN2：500Mbps 不限流量 | 5（/29） |
| General D | 双路 E5-2673 v4，40 核 / 80 线程 | 64GB DDR4 | 3.84TB | Global：10Gbps 不限流量 | 5（/29） |

通用型系列的核心区别在网络方向和端口方案，而不是 CPU 与内存。若部署面向大陆用户的业务，应优先按电信、联通、移动的实际访问路径选择；若服务面向海外用户，则应重点测试国际上游和目标地区的延迟、丢包与吞吐。

### 多 IP 物理服务器 {#multi-ip-dedicated}

| 型号 | CPU | 内存 | NVMe 存储 | 网络 | IPv4 |
| --- | --- | ---: | ---: | --- | ---: |
| Multi-IP Dedicated A | 双路 E5-2673 v4，40 核 / 80 线程 | 64GB DDR4 | 3.84TB | CU9929 + CMIN2，50Mbps 不限流量 | 116（/27 × 4） |
| Multi-IP Dedicated B | 双路 E5-2673 v4，40 核 / 80 线程 | 64GB DDR4 | 3.84TB | CU9929 + CMIN2，100Mbps 不限流量 | 232（/27 × 8） |

多 IP 物理机适合需要在单台独立服务器上管理较大 IPv4 地址池的业务。部署前要核实地址段是否连续、是否可反向解析、是否支持路由到指定接口，以及地址使用政策。IP 数量本身不能说明地址的信誉或地理属性。

## Dotdot Networks 的线路应该怎样区分 {#network-differences}

Dotdot Networks 的美国 VPS 主要围绕国际 BGP、CU4837、CN2 GIA、CU9929 + CMIN2 几种网络方案展开。名称相近的系列，实际回程路径并不相同。

- **Global 国际 BGP**：官方产品介绍列出 Arelion、NTT 等国际上游，更适合海外访问和跨区域业务。大陆访问表现应以本地运营商测试为准。
- **CU4837**：以联通 AS4837 为核心方向，历史测试记录显示三网回程均走 4837。实际线路仍可能受运营商调度影响。
- **CN2 GIA**：重点面向电信精品网络，历史样本中电信去回程为 CN2，移动为 CMIN2，联通回程为 CN2。
- **CU9929 + CMIN2**：联通 CU9929 与移动 CMIN2 是主要优化方向，电信去程可能走 CN2，但不能简单理解成三网 CN2 GIA。
- **高防系列**：线路组合之外增加 DDoS 缓解能力，防护容量与业务带宽需要分别评估。

线路名称只表示网络设计方向，不保证任何地区、任何时段的延迟或速度。建议使用目标运营商网络进行 MTR 测试，并分别记录去程、回程和晚高峰表现。

## IP 地址与使用限制 {#ip-notes}

Dotdot Networks 的产品页面明确说明部分 VPS 提供数据中心 IPv4，不承诺流媒体解锁，也不承诺因 IP 在中国大陆被屏蔽而免费更换。对于需要固定 IP 的网站、远程服务或企业应用，应把 IP 可用性作为单独的验收项目。

多 IP VPS 与多 IP 物理机提供更多地址资源，但不能直接等同于住宅 IP、原生 ISP IP 或高信誉地址。IP 地理库可能存在注册地、机房所在地和平台识别地不一致的情况。若业务依赖特定国家识别、第三方平台登录或广告账户稳定性，建议在正式迁移前先验证实际地址。

## 资源与流量配置的实际差异 {#resource-notes}

选择 VPS 时，不应只按核心数排序。Dotdot Networks 的产品规格中，存储容量会随型号变化，带宽与流量也有不同组合。比如同样是 8 核配置，Global、CU4837、CN2 GIA 和 CU9929 + CMIN2 的内存、硬盘、流量和端口并不完全相同。

按量计费型号通常将上传和下载合并统计，超出配额后的限速或停机规则需要在服务条款中确认；不限流量型号则以端口速率作为主要限制。若业务需要持续上传备份或分发文件，建议根据峰值并发和每日传输量估算端口需求，不要仅凭“不限流量”作决定。

所有列出的 VPS 产品规格标注 KVM，部分大规格多 IP VPS 使用 Hyper-V。CPU 型号目前只明确到 AMD EPYC 家族，未明确到具体 EPYC 型号的 VPS 产品不应自行推断代际。物理服务器系列则已列出具体 E5-2673 v4 或 EPYC 7002 平台。

## 按业务需求选择 Dotdot Networks 产品 {#selection}

**面向海外用户的网站或应用**：可以优先比较 Global 系列。重点测试目标国家的访问延迟、国际上游质量和实际下载速度，不需要为了线路标签额外选择回国优化系列。

**面向中国联通用户的业务**：可以将 CU4837 纳入候选。除了查看线路名称，还要确认本地联通网络的晚高峰丢包和回程路由。

**电信用户较多的网站或接口**：可以重点比较 CN2 GIA 系列，尤其是电信去回程路径与端口带宽。若移动和联通用户占比也很高，建议同步测试另外两家运营商。

**联通、移动用户占比较高的业务**：可以比较 CU9929 + CMIN2 系列。该组合的定位与 CN2 GIA 不同，选择时应以真实访客运营商分布为依据。

**需要多个 IPv4 地址的应用**：可以查看多 IP VPS 或多 IP 独立服务器。部署前确认地址数量、路由方式、反向解析和地址使用规则。

**有攻击缓解需求的业务**：可以评估 Anti-DDoS VPS，但应先明确攻击类型、目标端口、业务正常带宽和可接受的清洗策略。不能仅凭防护数字判断服务一定能够抵御所有攻击。

## 部署前需要确认的事项 {#checklist}

1. 核对机房具体位置是否为美国洛杉矶，当前公开产品以美国资源为主，不应把其他地区的产品信息混入本档案。
2. 核对 CPU、内存、NVMe 容量、IPv4 数量和虚拟化方式，特别注意多 IP 大规格实例可能采用 Hyper-V。
3. 确认流量是否双向统计、每月重置时间，以及达到额度后的处理规则。
4. 区分不限流量和按量流量产品，不限流量仍然受到端口速率限制。
5. 对大陆访问业务，使用电信、联通、移动三种网络分别测试去程和回程。
6. 对多 IP 业务，确认地址段分配、反向解析、路由方式和更换政策。
7. 对高防业务，确认防护容量、清洗触发条件、清洗后可用带宽、黑洞策略和支持范围。
8. 了解服务商的使用限制。公开规则禁止扫描、DDoS、恶意软件、钓鱼、垃圾邮件、地址欺骗等行为，并对邮件相关端口有明确限制。
9. 正式上线前先部署测试环境，验证重装系统、控制面板、电源管理、磁盘 I/O 和网络稳定性。

## 常见问题 {#faq}

### Dotdot Networks 有哪些美国 VPS 线路？

公开产品包括 Global 国际网络、CU4837、CN2 GIA 和 CU9929 + CMIN2。不同系列面向的运营商方向不同，不能只看美国机房或 AMD EPYC 配置判断线路表现。

### CU4837 和 CU9929 + CMIN2 有什么区别？

CU4837 系列以 AS4837 为主要回程方向；CU9929 + CMIN2 则主要面向联通 CU9929 与移动 CMIN2 的组合优化。两者适合的运营商分布不同，建议按实际访客来源测试。

### CN2 GIA 系列是不是三网都走 CN2？

不能这样理解。历史测试样本显示电信去回程为 CN2，移动去回程为 CMIN2，联通去程为 4837、回程为 CN2。不同时间与地区的路由可能变化。

### Dotdot Networks 的 VPS 是原生 IP 吗？

公开产品资料明确提醒其部分 VPS 地址属于数据中心 IP，并不承诺流媒体解锁。具体 IP 的地理库、ASN 和平台识别需要逐个地址检测，不能将某个历史测试样本套用到所有产品。

### 多 IP VPS 和普通 VPS 有什么区别？

多 IP VPS 在一个实例中提供更多 IPv4 地址，适合需要多个服务地址的应用。部分高规格多 IP 产品采用 Hyper-V，普通 VPS 主要使用 KVM。购买前还应核实地址段、反向解析和使用政策。

### 高防 VPS 的 50G、100G 或 200G 代表什么？

这是产品页面标注的 DDoS 缓解容量，不是服务器的日常网络端口带宽。正常业务带宽仍以规格表中的 Mbps 为准，防护效果还取决于攻击类型、清洗策略和实际网络条件。

### Dotdot Networks 是否提供独立服务器？

公开资料列有美国 VPS 宿主机型、通用型物理服务器和多 IP 物理服务器。不同型号在 CPU、内存、磁盘、IP 数量和网络选项方面差异明显，应按整机用途分别核对。
