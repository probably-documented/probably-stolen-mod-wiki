---
item_id: 'vce_sep_funnel'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '本身是容量 5 升的液体容器, 能像普通容器一样接液体、灌液体, 也能当导流管的源或目标; 液面高度会改变玻璃里的液柱外观。'
    source: '据 SepFunnel.cs:75,232,485-488'
  - type: 'use'
    text: '双击打开面板, 上面列出油相(油脂、甲苯、乙酸乙酯、辣酯)和水相(水、酒精、甲醇、乙酸)各有多少毫升、溶质怎么分; 接液槽放容器, 选「分液界面前」或「分液界面后」再按「放液」。界面前放掉 95% 水相, 留下全部油相和 5% 水相; 界面后放掉全部油相和 5% 水相, 留下 95% 水相; 颗粒随第一次放液全部流出, 溶质按油水比例分摊。'
    source: '据 SepFunnel.cs:105-107,339-413;zh.csv:505-517'
  - type: 'limit'
    text: '必须同时有油相和水相才能放液; 接液容器剩余容量不够时只放出装得下的部分; 另一个分液漏斗不能当接液容器。'
    source: '据 SepFunnel.cs:237,343-351,381-406'
sources:
  - source: '卡特尔小贩'
    detail: '售价 200; 每次来访有两轮独立的 50% 各带一个分液漏斗。(据 CartelVendor.cs:18-26,134-140)'
related:
  - 'vce_hplc'
  - 'vce_hose'
  - 'vce_dynamite'
  - 'vce_electrolyzer'
notes: '价格 200, CHEMICAL_SUPPLIES 与 TOOL 品类, 占地 2x4; 容量 5000 毫升; 液体温度随容器保存, 放液时会传给接液容器。(据 SepFunnel.cs:75,232,387-396)'
---
