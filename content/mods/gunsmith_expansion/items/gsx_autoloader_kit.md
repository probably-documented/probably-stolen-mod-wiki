---
item_id: 'gsx_autoloader_kit'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '拖到 3D 打印机上安装：目标必须带 PRINTER_TAG、已拥有且还没装过套件；装完套件销毁，它的 300 价值加到打印机身上，打印机从此带 GSX_AUTOLOADER_BOOL。'
    source: '据 Autoloader.cs:84-99、Autoloader.cs:101-119'
  - type: 'use'
    text: '装上后每次打印前自动补料：只要机器是待机、有电、芯片槽里放着一张芯片，它就从店里前后柜和库存里取出这张芯片缺的材料；料不齐就不动，不会半途撤料。芯片槽的配方栏也会把店里现有的芯片列出来。'
    source: '据 Autoloader.cs:114-117、Autoloader.cs:280-302、Autoloader.cs:304-351'
  - type: 'use'
    text: '打印机面板多出一栏“补给”：一个“取出”按钮立刻照当前芯片补一次料，另一个按钮在“自动”和“关闭”之间切换，关掉后只保留手动取出。'
    source: '据 Autoloader.cs:160-212、Autoloader.cs:248-262、Autoloader.cs:264-278'
  - type: 'limit'
    text: '它不在任何附件芯片表里，也不在四种箱子的掉落表里，开箱和打印都拿不到，只能从军械库买。'
    source: '据 Production.cs:42-107、Crates.cs:18-94'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2，要合同 II 与对应资格，标价 420（据 NightShop.cs:123、NightShop.cs:580-586）。'
related:
  - 'gsx_chip_pouch'
  - 'gsx_chip_printed_part'
  - 'gsx_module_ammo_batch'
  - 'gsx_refurb_bench'
notes: '单价 300、占 2×2；TOOL，金属材质音效；装到打印机后价值累加到机器上（据 Autoloader.cs:64-82、Autoloader.cs:106）。'
---
