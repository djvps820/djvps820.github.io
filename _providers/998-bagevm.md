---
layout: "provider"
name: "BageVM（巴哥）"
provider_id: "bagevm"
title: "BageVM（巴哥）VPS 机房档案：高频 AMD、国际带宽与 HiNet 家宽"
description: "BageVM（巴哥）VPS 产品档案，整理香港 Standard/Lite、日本、新加坡、洛杉矶、盐湖城、英国、德国及台湾 HiNet VDS，涵盖 AMD 高频 CPU、NVMe、大带宽、动态家宽 IP、历史网络记录与退款限制。"
permalink: "/idc/bagevm.html"
updated: "2027-01-02"
last_modified_at: "2027-01-02"
regions: ["香港","台湾","日本","新加坡","美国","英国","德国","马来西亚"]
categories: ["VPS","云服务器","海外云服务器","大带宽","高性能 CPU","VDS","住宅 IP","动态 IP","物理服务器","服务器托管","IP Transit"]
keywords: ["BageVM","巴哥 VPS","BageVM 香港 VPS","BageVM 德国 VPS","BageVM 日本 VPS","BageVM 新加坡 VPS","BageVM 台湾 HiNet","AMD 9950X VPS","BageVM 洛杉矶服务器"]
plans: [{"name":"Hong Kong Standard - TINY"},{"name":"Hong Kong Standard - STARTER"},{"name":"Hong Kong Standard - MEDIUM"},{"name":"Hong Kong Standard - LARGE"},{"name":"Hong Kong Standard - Custom"},{"name":"Hong Kong Lite - TINY"},{"name":"Hong Kong Lite - STARTER"},{"name":"Hong Kong Lite - MEDIUM"},{"name":"Hong Kong Lite - LARGE"},{"name":"Hong Kong Lite - Custom"},{"name":"Hinet Dynamic 600M"},{"name":"Japan Standard - SMALL"},{"name":"Japan Standard - TINY"},{"name":"Japan Standard - STARTER"},{"name":"Japan Standard - MEDIUM"},{"name":"Japan Standard - LARGE"},{"name":"Japan Standard - Custom"},{"name":"Japan - SMALL"},{"name":"Japan - TINY"},{"name":"Japan - STARTER"},{"name":"Japan - MEDIUM"},{"name":"Japan - LARGE"},{"name":"Singapore - SMALL"},{"name":"Singapore - TINY"},{"name":"Singapore - STARTER"},{"name":"Singapore - MEDIUM"},{"name":"Singapore - LARGE"},{"name":"Singapore Standard - SMALL"},{"name":"Singapore Standard - TINY"},{"name":"Singapore Standard - STARTER"},{"name":"Singapore Standard - MEDIUM"},{"name":"Singapore Standard - LARGE"},{"name":"Singapore Standard - Custom"},{"name":"Los Angeles - TINY"},{"name":"Los Angeles - STARTER"},{"name":"Los Angeles - MEDIUM"},{"name":"Los Angeles - LARGE"},{"name":"Los Angeles2 - TINY"},{"name":"Los Angeles2 - STARTER"},{"name":"Los Angeles2 - MEDIUM"},{"name":"Los Angeles2 - LARGE"},{"name":"Salt Lake City - TINY"},{"name":"Salt Lake City - STARTER"},{"name":"Salt Lake City - MEDIUM"},{"name":"Salt Lake City - LARGE"},{"name":"United Kingdom - TINY"},{"name":"United Kingdom - STARTER"},{"name":"United Kingdom - MEDIUM"},{"name":"United Kingdom - LARGE"},{"name":"Germany - TINY"},{"name":"Germany - STARTER"},{"name":"Germany - MEDIUM"},{"name":"Germany - LARGE"}]
tests: [{"name":"Hong Kong - STARTER","date":"2025-02-16"},{"name":"Hong Kong Lite - TINY","date":"2026-11-12"},{"name":"Japan Standard - SMALL","date":"2025-05-11"},{"name":"Los Angeles - STARTER","date":"2025-09-10"},{"name":"Salt Lake City - STARTER","date":"2026-04-06"},{"name":"United Kingdom - TINY","date":"2026-10-10"},{"name":"Germany - TINY","date":"2026-12-08"}]
bagevm_nav: [{"id":"overview","title":"BageVM 品牌与产品特点"},{"id":"hk-standard","title":"香港 Standard：EPYC 多上游 VPS"},{"id":"hk-lite","title":"香港 Lite：大流量国际网络"},{"id":"tw-hinet","title":"台湾 HiNet Dynamic 600M VDS"},{"id":"jp-standard","title":"日本 Standard：EPYC 国际互联"},{"id":"jp-ryzen","title":"日本 Ryzen 7950X：5–10 Gbps 系列"},{"id":"sg-ryzen","title":"新加坡 Ryzen 7950X：国际大带宽"},{"id":"sg-standard","title":"新加坡 Standard：EPYC 常规网络"},{"id":"us-la","title":"美国洛杉矶 Los Angeles：Ryzen VPS"},{"id":"us-la2","title":"美国洛杉矶 2：Ryzen 9950X VPS"},{"id":"us-slc","title":"美国盐湖城：Ryzen 9950X VPS"},{"id":"uk-coventry","title":"英国考文垂：AMD VPS"},{"id":"de-frankfurt","title":"德国法兰克福：Ryzen 高频 VPS"},{"id":"malaysia","title":"马来西亚机房覆盖"},{"id":"dedicated","title":"独立服务器 Dedicated Servers"},{"id":"baremetal","title":"裸金属 BareMetal Instance"},{"id":"colocation","title":"Colocation 服务器托管"},{"id":"transit","title":"IP Transit 网络接入"},{"id":"network-ip","title":"国际线路、原生 IP 和 HiNet 家宽区别"},{"id":"resources","title":"AMD 平台、NVMe、带宽与流量说明"},{"id":"port-rules","title":"端口限制、运维和退款规则"},{"id":"selection","title":"BageVM VPS 选型与部署建议"},{"id":"faq","title":"常见问题"}]
---

## BageVM 品牌与产品特点 {#overview}

BageVM（巴哥）由 BAGE CLOUD LLC 运营，2023 年成立，主要经营多个国家和地区的大带宽云服务器。产品采用 AMD EPYC 或 Ryzen 等平台，配合 NVMe 存储、较大的流量配额及国际互联。香港、日本、新加坡、台湾、美国、英国、德国均有独立产品组，品牌介绍另列马来西亚数据中心，其具体型号还未公开核实。

核对 BageVM VPS 时不能只看 CPU、内存和带宽。香港 Standard 和 Lite、日本与新加坡的普通系列和 Standard、美国两个洛杉矶系列，虽然型号命名接近，网络接入和宿主机平台却有区别。以下按照官网目录可见配置梳理，并保留旧规格差异及各独立产品的历史测试。库存信息属于本次目录快照，并不表示实时供应；标称端口不等于独享持续速度。

## 香港 Standard：EPYC 多上游 VPS {#hk-standard}

香港 Standard 公开硬件标示 EPYC 7663、DDR4、NVMe SSD，接入 PCCWG、Telstra、NTT、Lumen、RETN、Cogent、HE、HKIX、EIE。网络接入较丰富，但大陆方向优化不作保证。Custom 是定制基准配置，不能当作固定的额外资源。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| Hong Kong Standard - TINY | 1核 | 1 GB | 20 GB SSD | 2 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存；明确不退款 |
| Hong Kong Standard - STARTER | 1核 | 2 GB | 30 GB SSD | 4 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |
| Hong Kong Standard - MEDIUM | 2核 | 4 GB | 40 GB SSD | 6 TB（双向） | 3 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |
| Hong Kong Standard - LARGE | 4核 | 4 GB | 50 GB SSD | 10 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |
| Hong Kong Standard - Custom | 4核 | 4 GB | 50 GB SSD | 10 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；展示基准配置；定制项待核实 |

历史测试（2025-02-16）：Hong Kong - STARTER，评级 E4尚可。IPv4（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837；IPv6（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837。

2025 年 1 月样本硬件、IP 表现尚可，移动单线程下载表现有波动；2 月补测 IPv6，移动方向仍有直连记录。

## 香港 Lite：大流量国际网络 {#hk-lite}

Lite 同样列示 EPYC 7663、DDR4 和 NVMe SSD，上游涉及 PCCWG、Telstra、NTT、Cogent、HE、HKIX、EIE。相比 Standard，同级流量额度较大，适合海外后端和数据同步。LARGE 旧配置为 8 核，官网目录标为 4 核，需按订单核实。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| Hong Kong Lite - TINY | 1核 | 1 GB | 20 GB SSD | 4 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；明确不退款 |
| Hong Kong Lite - STARTER | 2核 | 2 GB | 30 GB SSD | 8 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |
| Hong Kong Lite - MEDIUM | 4核 | 4 GB | 40 GB SSD | 12 TB（双向） | 3 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |
| Hong Kong Lite - LARGE | 4核 | 8 GB | 50 GB SSD | 20 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；旧配置：8核 |
| Hong Kong Lite - Custom | 4核 | 8 GB | 50 GB SSD | 20 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；展示基准配置；定制项待核实 |

历史测试（2026-11-12）：Hong Kong Lite - TINY，评级 E4+尚可。IPv4（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837；IPv6（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837。

2024 年 12 月 TINY 样本为香港原生地址，部分数据库标记双 ISP，移动单线程下载约 708 Mbps，也有 Xeon 6133 宿主机记录。2026 年 11 月复测硬件和稳定性尚可，但部分应用区域识别并非香港，原因尚不能确定。

## 台湾 HiNet Dynamic 600M VDS {#tw-hinet}

HiNet 独立动态 IPv4 由运营商分配，6 vCPU、6 GB 内存、60 GB SSD、200 TB 双向流量及 600 Mbps 端口。不能以 VDS 名称推定物理核心独享；城市、IPv6 与具体宿主机待核实。快照显示无库存。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| Hinet Dynamic 600M | 6核 | 6 GB | 60 GB SSD | 200 TB（双向） | 600 Mbps | 1（HiNet 动态） / 待核实 | 目录快照无库存 |

该系列暂无独立实测资料，不引用其他机房的历史测速代替。

## 日本 Standard：EPYC 国际互联 {#jp-standard}

标示 EPYC 7663、DDR4、NVMe SSD，接入 PCCWG、Telstra、NTT、Lumen、Cogent、EIE。适合亚洲及国际互联访问，不保证大陆优化；Small 仅 10 GB 存储，部署有日志的服务需提前留余量。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| Japan Standard - SMALL | 1核 | 1 GB | 10 GB SSD | 2 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；明确不退款 |
| Japan Standard - TINY | 1核 | 1 GB | 20 GB SSD | 5 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；明确不退款 |
| Japan Standard - STARTER | 1核 | 2 GB | 30 GB SSD | 8 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；旧配置：硬盘 20G |
| Japan Standard - MEDIUM | 2核 | 4 GB | 40 GB SSD | 12 TB（双向） | 3 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；旧配置：硬盘 30G |
| Japan Standard - LARGE | 4核 | 4 GB | 50 GB SSD | 15 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；旧配置：硬盘 40G |
| Japan Standard - Custom | 4核 | 4 GB | 50 GB SSD | 15 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；展示基准配置；定制项待核实；旧配置：硬盘 40G |

历史测试（2025-05-11）：Japan Standard - SMALL，评级 E4+尚可。IPv4（电信、移动、联通去/回程）：IIJ/SoftBank CMI/SoftBank IIJ/SoftBank；IPv6（电信、移动、联通去/回程）：NTT/163 CMI/SoftBank NTT/SoftBank。

2025 年 5 月 SMALL 样本为广播 IP，地址和硬件表现尚可，电信联通 IPv4 去程 IIJ、回程 SoftBank，IPv6 路径与 IPv4 不同。

## 日本 Ryzen 7950X：5–10 Gbps 系列 {#jp-ryzen}

不同于 Japan Standard，目录介绍为 Ryzen 9 7950X、DDR5、NVMe SSD，上游 NTT、Cogent、Lumen、HE，侧重国际访问。端口 5–10 Gbps 属标称值，五档均显示无库存；不能将 Standard 的 IIJ/SoftBank 历史路径套用。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| Japan - SMALL | 1核 | 1 GB | 10 GB SSD | 2 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存；明确不退款 |
| Japan - TINY | 1核 | 1 GB | 10 GB SSD | 5 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存；明确不退款 |
| Japan - STARTER | 1核 | 2 GB | 20 GB SSD | 8 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |
| Japan - MEDIUM | 2核 | 4 GB | 30 GB SSD | 12 TB（双向） | 10 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |
| Japan - LARGE | 4核 | 4 GB | 40 GB SSD | 20 TB（双向） | 10 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |

该系列暂无独立实测资料，不引用其他机房的历史测速代替。

## 新加坡 Ryzen 7950X：国际大带宽 {#sg-ryzen}

新加坡 Ryzen 系列硬件说明为 7950X、DDR5、NVMe SSD，网络涉及 NTT、Cogent、Lumen、HE。小档磁盘仅 10 GB，文件转存和缓存需要估算容量。5–10 Gbps 为端口规格，持续独享待核实；五档快照无库存。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| Singapore - SMALL | 1核 | 1 GB | 10 GB SSD | 2 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |
| Singapore - TINY | 1核 | 1 GB | 10 GB SSD | 5 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |
| Singapore - STARTER | 1核 | 2 GB | 20 GB SSD | 8 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |
| Singapore - MEDIUM | 2核 | 4 GB | 30 GB SSD | 12 TB（双向） | 10 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |
| Singapore - LARGE | 4核 | 4 GB | 40 GB SSD | 20 TB（双向） | 10 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |

该系列暂无独立实测资料，不引用其他机房的历史测速代替。

## 新加坡 Standard：EPYC 常规网络 {#sg-standard}

Standard 标示 EPYC 7663、DDR4、NVMe SSD，上游 PCCWG、Telstra、NTT、Lumen、Cogent、EIE。与 Singapore Ryzen 不同，端口为 1–5 Gbps，磁盘分档也不同，可以结合东南亚访客路径选择。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| Singapore Standard - SMALL | 1核 | 1 GB | 10 GB SSD | 2 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；明确不退款 |
| Singapore Standard - TINY | 1核 | 1 GB | 20 GB SSD | 5 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |
| Singapore Standard - STARTER | 1核 | 2 GB | 30 GB SSD | 8 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |
| Singapore Standard - MEDIUM | 2核 | 4 GB | 40 GB SSD | 12 TB（双向） | 3 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |
| Singapore Standard - LARGE | 4核 | 4 GB | 50 GB SSD | 15 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |
| Singapore Standard - Custom | 4核 | 4 GB | 50 GB SSD | 15 TB（双向） | 5 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；展示基准配置；定制项待核实 |

该系列暂无独立实测资料，不引用其他机房的历史测速代替。

## 美国洛杉矶 Los Angeles：Ryzen VPS {#us-la}

洛杉矶普通系列标示 Ryzen 9 7900、DDR5、NVMe SSD，接入 TATA、GTT、Comcast。官网中高档端口 2–3 Gbps，历史表均为 1 Gbps；LARGE 的核数、流量也不同。具体宿主机应在开通后核对。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| Los Angeles - TINY | 1核 | 1 GB | 20 GB SSD | 4 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存；明确不退款 |
| Los Angeles - STARTER | 1核 | 2 GB | 30 GB SSD | 8 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；旧配置：带宽 1Gbps |
| Los Angeles - MEDIUM | 2核 | 2 GB | 40 GB SSD | 12 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；旧配置：带宽 1Gbps |
| Los Angeles - LARGE | 3核 | 4 GB | 50 GB SSD | 15 TB（双向） | 3 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；旧配置：4核、流量 20 TB（双向）、带宽 1Gbps |

历史测试（2025-09-10）：Los Angeles - STARTER，评级 E4尚可。IPv4（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837；IPv6（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837。

2024 年 6 月样本硬件性能较好。2025 年 9 月历史记录涉及 DDoS 后上游停止 BGP 宣告及服务迁移，当时有补偿、退款或迁移选择，迁移样本保留数据，但 CPU 由 Ryzen 7950X 变为 Xeon Gold 6140，磁盘性能下降。这是特定事件，不代表现在的全部实例和退款承诺。

## 美国洛杉矶 2：Ryzen 9950X VPS {#us-la2}

另一个洛杉矶产品组，标示 Ryzen 9 9950X、DDR5、NVMe SSD，上游 TATA、GTT、PCCW。和 Los Angeles 部分资源相同，却不是同一产品网络；应分别验收单核性能及地址属性。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| Los Angeles2 - TINY | 1核 | 1 GB | 20 GB SSD | 4 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存；明确不退款 |
| Los Angeles2 - STARTER | 1核 | 2 GB | 30 GB SSD | 8 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |
| Los Angeles2 - MEDIUM | 2核 | 2 GB | 40 GB SSD | 12 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |
| Los Angeles2 - LARGE | 3核 | 4 GB | 50 GB SSD | 15 TB（双向） | 3 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |

该系列暂无独立实测资料，不引用其他机房的历史测速代替。

## 美国盐湖城：Ryzen 9950X VPS {#us-slc}

盐湖城标示 Ryzen 9 9950X、DDR5、NVMe SSD，接入 Cogent、GTT、HE、Lumen、PCCWG。地理位置和上游与洛杉矶不同，适合美国为主的业务按实测选择。LARGE 官网列示 3 核，历史为 2 核。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| Salt Lake City - TINY | 1核 | 1 GB | 20 GB SSD | 4 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；明确不退款 |
| Salt Lake City - STARTER | 1核 | 2 GB | 30 GB SSD | 8 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |
| Salt Lake City - MEDIUM | 2核 | 2 GB | 40 GB SSD | 12 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实 |
| Salt Lake City - LARGE | 3核 | 4 GB | 50 GB SSD | 20 TB（双向） | 3 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；旧配置：2核 |

历史测试（2026-04-06）：Salt Lake City - STARTER，评级 E4+尚可。IPv4（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837；IPv6（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837。

2025 年 1 月 STARTER 历史样本为美国原生 IP、硬件表现较好；2026 年 4 月更新反映硬件仍有优势，但 IP 信誉下降。历史异常流量可能是影响因素，当前实际分配地址应独立验收。

## 英国考文垂：AMD VPS {#uk-coventry}

英国机房明确为 Coventry，标示 Ryzen 9 7900、DDR5、NVMe SSD，接入 NTT、GTT、PCCW。所有档位为 1 Gbps，差异侧重 CPU、磁盘、流量。快照四档均无库存。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| United Kingdom - TINY | 1核 | 1 GB | 10 GB SSD | 4 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存；明确不退款 |
| United Kingdom - STARTER | 1核 | 2 GB | 15 GB SSD | 8 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |
| United Kingdom - MEDIUM | 2核 | 2 GB | 20 GB SSD | 12 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |
| United Kingdom - LARGE | 3核 | 4 GB | 25 GB SSD | 20 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录快照无库存 |

历史测试（2026-10-10）：United Kingdom - TINY，评级 E4尚可。IPv4（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837；IPv6（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837。

2026 年 10 月 TINY 样本记录 9950X，单核表现仍优于老 E5 平台，磁盘 I/O 和其他指标较常规。具体开通平台不能仅凭目录判定。

## 德国法兰克福：Ryzen 高频 VPS {#de-frankfurt}

法兰克福标示 Ryzen 9 7950X、DDR5、NVMe SSD，上游 Cogent、NTT、GTT、Lumen，不保证大陆优化。历史已有 9950X 与德国原生 IP 样本；老表 5–10 Gbps 与官网 1–3 Gbps 有较大差异。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| Germany - TINY | 1核 | 1 GB | 20 GB SSD | 4 TB（双向） | 1 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；明确不退款；旧配置：带宽 5Gbps |
| Germany - STARTER | 1核 | 2 GB | 30 GB SSD | 8 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；旧配置：带宽 5Gbps |
| Germany - MEDIUM | 2核 | 2 GB | 40 GB SSD | 12 TB（双向） | 2 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；旧配置：带宽 10Gbps |
| Germany - LARGE | 3核 | 4 GB | 50 GB SSD | 20 TB（双向） | 3 Gbps | 1 / 1（原生及 ISP 属性待核实） | 目录列示；库存待核实；旧配置：2核、带宽 10Gbps |

历史测试（2026-12-08）：Germany - TINY，评级 E4+尚可。IPv4（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837；IPv6（电信、移动、联通去/回程）：163/163 CMI/CMI 4837/4837。

2024 年 8 月样本为广播地址，跨境延迟较高但相对平稳，并有数据误删反馈。11 月样本记录德国原生 IP、部分数据库双 ISP、9950X 单核分数 6635，4K 随机写读分别超过 100、200 MB/s（测试工具和其他条件待核实）。2025 年 1 月有新开实例采用 9950X 和德国原生 IP 的历史说明；2026 年 12 月复测硬件表现稳定。数据仅属于当时样本。

## 马来西亚机房覆盖 {#malaysia}

品牌首页列有马来西亚机房，但公开商店尚未找到相应产品组。仅作为地区覆盖信息保留，不将其他地区配置套用于马来西亚。

## 独立服务器 Dedicated Servers {#dedicated}

公开业务介绍中的独立服务器连接能力覆盖 50 Mbps 至 10 Gbps；尚无具体可核实的型号、硬件或地区。以下是业务范围，不是可下单配置。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| 型号待核实 | 待核实 | 待核实 | 待核实 | 待核实 | 50 Mbps–10 Gbps（业务范围） | 待核实 | 机房、硬件、独享性质待核实 |

## 裸金属 BareMetal Instance {#baremetal}

服务导航另列裸金属实例，但暂时未找到独立的详细配置页，不能将普通云服务器的虚拟核心数量视作物理 CPU 规格。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| 型号待核实 | 待核实 | 待核实 | 待核实 | 待核实 | 待核实 | 待核实 | 实际硬件、地区、交付待核实 |

## Colocation 服务器托管 {#colocation}

托管服务涉及自有硬件的机位、电力及网络接入，未公布机柜规格或具体带宽档位，远程支持及电力条件需单独核对。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| 托管档位待核实 | 客户设备 | 客户设备 | 客户设备 | 待核实 | 待核实 | 待核实 | 机位、电力和机房待核实 |

## IP Transit 网络接入 {#transit}

品牌列有网络接入业务，尚未公布具体承诺速率、BGP 对接型号与服务等级。需要独立核对接入地点、上游和路由条件。

| 产品型号 | vCPU | 内存 | 硬盘 | 月流量 | 标称带宽 | IPv4 / IPv6 | 状态与备注 |
|---|---|---|---|---|---|---|---|
| 接入档位待核实 | 不适用 | 不适用 | 不适用 | 待核实 | 待核实 | IP 与 BGP 条件待核实 | 接入地点、上游、SLA 待核实 |

## 国际线路、原生 IP 和 HiNet 家宽区别 {#network-ip}

BageVM 普通 VPS 不保证中国大陆优化。尽管某些历史样本经电信 163、移动 CMI 和联通 4837 回国，不能直接当作 CN2 GIA、9929 或精品回程。日本 Standard 曾出现 IIJ 和 SoftBank 混合路径，IPv4 与 IPv6 网络也可能不同。

原生 IP、双 ISP、住宅 IP 不是一个概念。历史香港 Lite、德国样本在部分数据库有双 ISP 标记，但不代表全部实例都属于住宅宽带。台湾 HiNet VDS 明确提供运营商分配的动态 IPv4，固定入口服务需要考虑地址变化和实际端口可达性。普通云服务器的 1 IPv4 和 1 IPv6 是公开配置数量，具体地址归属、安全信誉及数据库识别要等分配后核实。DNS 解锁不表示 IP 地址一定会被第三方平台识别为当地住宅地址。

## AMD 平台、NVMe、带宽与流量说明 {#resources}

EPYC 7663 侧重服务器多任务承载，Ryzen 7900、7950X、9950X 是常见高频桌面平台，适合关注单核响应的业务。虚拟核心的实际性能仍跟宿主机负载和调度有关；应核对实际 CPU 并验证磁盘性能，不能从品牌标称推断每台实例均为独占硬件。

月流量按入站和出站相加计算，例如拉取 100 GB 数据、随后分发同样大小的文件，可能合计消耗约 200 GB。端口标称 10 Gbps 并非承诺持续独享速度，跨网拥塞、磁盘吞吐和共享端口均会影响表现。流量耗尽后的处理方式未见统一的可核实细则，应检查各节点具体规则。磁盘容量对于日志、数据库和备份的影响也不可忽略。

## 端口限制、运维和退款规则 {#port-rules}

普通 VPS 目录提示默认限制出站 TCP 22 及 25 端口。出站 SSH 连接外部服务器与正常入站 SSH 登录并非同一回事，远端运维、Git 拉取或 SMTP 部署前要核对实际限制。台湾 HiNet 的产品页没有列出相同规则，不能直接套用。服务通常由用户自行运维，应将系统配置和业务数据备份在实例之外。

退款政策标注更新于 2026 年 8 月 1 日。通常只有首次符合资格的新购 VPS 或云服务器订单，开通后 24 小时内、合计双向流量不超过 10 GB，才符合申请的基本条件；还需审核，不保证全额退款。明确不退款型号、续费、资源变更、独立服务器及定制网络通常不适用。获准的原支付途径退款可能扣除已产生的渠道费用；USDT 获准退款通常只转入不可提现、不可转让的账户余额。操作退款前应先迁出数据。

## BageVM VPS 选型与部署建议 {#selection}

香港 Standard 与 Lite 优先比较流量、内存和互联路径，日本、新加坡需区分 7663 和 7950X 系列。美国业务可分别测试两个洛杉矶节点与盐湖城；欧洲用户较多则关注德国法兰克福和英国考文垂。应用依赖住宅属性时，普通 VPS 的原生 IP 并不是当然替代，HiNet 动态地址也不适合所有固定入口场景。

小型站点和轻量 API 先估算最低内存及存储，留出系统日志、备份、缓存及监控空间；文件分发再核对流量口径与端口。网络验收分电信、移动、联通记录晚高峰丢包、双向路由及持续下载速度。同名型号若资源发生调整，以实际订单和开通后的资源核对为准。

## 常见问题 {#faq}

**BageVM 香港 VPS 有大陆优化吗？**

产品目录明确不作大陆优化保证。香港两条产品线有不同上游，应按用户接入运营商验收。

**香港 Lite 与 Standard 有何区别？**

Lite 同级流量普遍较大，例如 TINY 为 4 TB，Standard TINY 为 2 TB，也要比较磁盘、CPU 和线路。

**BageVM 德国 VPS 是 7950X 还是 9950X？**

目录标示 7950X，历史样本记录 9950X。旧表有 5–10 Gbps，现有目录为 1–3 Gbps，应区分历史和新订单。

**台湾 HiNet 是静态家宽吗？**

公开型号 Hinet Dynamic 600M 提供 HiNet 动态 IPv4，未确认静态地址或 IPv6。

**洛杉矶两个系列能共用网络测试记录吗？**

不能。Los Angeles 和 Los Angeles2 的标称平台、上游接入结构不同。

**BageVM VPS 都能退款吗？**

不能。部分型号明确不退款，普通新购产品也需满足退款时限、流量及审核等条件。
