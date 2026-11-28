# 数据形态与通用件

声明 (`items(ctx)`) 要做的事只有两件: 找到名册, 给每件填字段。`ctx` 上的通用件
按数据的写法选, 不要为了统一而硬套。

## 一、对象初始化字面量表

源码形态:

```csharp
["stamina"] = new Def { Name = "体力增强剂", Value = 1500L, W = 4, H = 1, Types = new string[1] { "MEDICAL" } }
```

特征: 键是字符串下标, 值是 `new 类型 { 字段 = 字面量 }`。

读法: 按 `["键"] = new 类型 { ... }` 切块, 取字段名与字面量。键通常只是 id 的
后缀, id 的前缀由注册那一层拼 (常是 `"<前缀>_" + 键`), 到注册函数里确认前缀,
不要凭经验补。

字面量要认得的写法: `1500L`、`1.5f`、`new string[1] { "A" }`、`Array.Empty<string>()`
(空数组, 不是 null)、`"a" + "b"` 这种纯字面量拼接。含变量的表达式求不出就写 null。

## 二、平行数组 (笛卡尔积)

源码形态:

```csharp
private static readonly string[] Ids = { "a", "b" };
private static readonly string[] Names = { "甲", "乙" };
// 注册时 for (i...) 把 Ids[i] 与 Names[i] 拼成一件
```

特征: 几个等长数组按下标配对, 外面套一层循环或 `Select`。

读法: 用 `constTable` 取数组, 在声明里按下标展开。**先确认几个数组等长**, 不等长
就直接报中文错误 (少一件或多一件比猜错更糟)。循环里如果有三元式
(`(i < 2) ? 20 : 12`), 在声明里复刻那一条表达式并注明出处行。

## 三、位置参数构造表

源码形态:

```csharp
new Recipe("id", "名称", "简介", "风味", 2, 3, 200L, "FOOD")
```

特征: `new 类型(参1, 参2, ...)`, 参数顺序由构造函数的形参决定。

读法: 用 `ctorTable(文件, 构造器名)`, 位置 0 起按形参逐项取。**打开构造函数确认
顺序与默认值**; C# 省略的位置参数用默认值, 省略的是末尾几个通常没有歧义, 中间
省略的要回源码核对 (命名参数也能省略中间项)。表里出现引用
(`FruitIntros[0]`) 或三元式时, `ctorTable` 会把它们报成"求不出", 这不是缺陷 —
在声明里用数组补上, 并让件数断言兜底。

## 四、命令式逐字段赋值

源码形态:

```csharp
GameItem item = ItemDirectory.CreateEmptyItem("corp_thing");
item.name = "名称";
item.SetValue(10L);
item.SetShape(RectShape(1, 2));
```

特征: 没有表, 一个工厂函数从头到尾给一件物品赋值。

读法: 按工厂函数切块, 同一个接收者 (`val` / `obj` / `item`) 的赋值归到一件。
`CreateEmptyItem(拼接表达式)` 不产生静态 id — 那是运行时实例, 跳过, 别把其中
某个字符串当 id。机器类物品的描述常在 `Desc` 之后由运行时追加, 只能取到 `Desc`,
把"追加段未收录"写进说明, 不要自己拼。

## 五、嵌入资源 (贴图与文本)

源码形态: dll 里嵌 `Assets/...` 或 csproj 的 `<EmbeddedResource Inclusion=... />`,
反编译输出了 `*.png` / `*.csv` 平铺在输出目录。

读法: `ctx.embedded` 是 Map (逻辑名 → 落盘绝对路径), 值用逻辑名。图标写
`embedded:<完整逻辑名>`; 文本用 `csvTable` 或读到的那份 csv。名册里没有同名
逻辑名时, 按运行时回退逻辑找 `Fallback` / 原版图集 key, 写 `vanilla:<key>`。

**落盘只取逻辑名的最后一段**: 两家公司各自的 `crate.png` 在数据里是两个图标,
落盘会撞成同一个文件名, 导出会在撞名守卫处停下。遇到这种情况先停, 问清命名
规则, 不要自己改管道。

## 已接入的七个声明 (按主要形态)

只写 mod 名与文件名, 具体写法读原文件。

| mod | 文件 | 主要形态 |
|---|---|---|
| 可能是成人用品 | `probably_adult_goods.js` | 命令式工厂 + 嵌入贴图 |
| 枪匠拓展 | `GunsmithExpansion.js` | 构造函数表 + 数组 + 嵌入贴图 |
| 奶茶拓展 | `probably_snow_king.js` | 构造函数表派生成对物品 + 嵌入贴图 |
| 落魄千金-埃莉诺 | `probably_eleanor_followup.js` | 手写名册 + 嵌入 csv 文本 + 借别家贴图 |
| 红灯区 | `red_light_district.js` | 五张构造表 + 单件工厂 + 原版图集 |
| 起飞攻速装 | `DailyWearWorkshop.js` | 构造表 + 兼容矩阵 + 共用雪碧图 |
| 农业拓展 | `agri_expansion.js` | 四种形态各一段 (字面量表、平行数组、构造表、就地字面量) |

几种写法各有取舍, 不要把一个 mod 的做法套到另一个上。要看运行时到底给了什么,
读 `tools/extract/declared/run.js` 的文件头, 那是 `ctx` 的真实签名。
