# 教务管理系统数据库结构文档

**数据库名称**: jwgl

**生成时间**: 2026/5/28 10:29:50

## 📊 数据表清单 (22个表)

### `DM_BM`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `dwdm` | varchar | 30 | ✓ | - |
| 2 | `dwmc` | varchar | 100 | ✓ | - |
| 3 | `dwjc` | varchar | 100 | ✓ | - |

### `DM_JFFS`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `JFFSM` | varchar | 10 | ✓ | - |
| 2 | `JFFSMC` | varchar | 30 | ✓ | - |

### `DM_JXCD`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `JSBH` | varchar | 255 | ✗ | - |
| 2 | `JSMC` | varchar | 255 | ✓ | - |
| 3 | `JSLBDM` | varchar | 255 | ✓ | - |
| 4 | `JSLBMC` | varchar | 255 | ✓ | - |
| 5 | `JSYT` | varchar | 255 | ✓ | - |
| 6 | `LH` | varchar | 255 | ✓ | - |
| 7 | `SZLC` | varchar | 255 | ✓ | - |
| 8 | `XQDM` | varchar | 255 | ✓ | - |
| 9 | `XQMC` | varchar | 255 | ✓ | - |
| 10 | `ZWS` | varchar | 255 | ✓ | - |
| 11 | `YXZWS` | varchar | 255 | ✓ | - |
| 12 | `KSZWS` | varchar | 255 | ✓ | - |
| 13 | `SFKY` | varchar | 255 | ✓ | - |
| 14 | `SFKPK` | varchar | 255 | ✓ | - |
| 15 | `SSYXDM` | varchar | 255 | ✓ | - |
| 16 | `JSGLBM` | varchar | 255 | ✓ | - |
| 17 | `JSMS` | varchar | 255 | ✓ | - |
| 18 | `cdid` | bigint | - | ✗ | - |

### `DM_JXL`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `JZWID` | varchar | 255 | ✗ | - |
| 2 | `JZWMC` | varchar | 255 | ✓ | - |

### `DM_KCDL`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `KCDL` | varchar | 50 | ✓ | - |
| 2 | `KCDLID` | int | - | ✗ | - |

### `DM_KCLB`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `KCLB` | varchar | 50 | ✓ | - |
| 2 | `KCLBID` | int | - | ✗ | - |

### `DM_KCSX`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `KCSX` | varchar | 50 | ✓ | - |
| 2 | `KCSXID` | int | - | ✗ | - |

### `DM_KCXZ`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `KCXZ` | varchar | 100 | ✓ | - |
| 2 | `KCXZID` | bigint | - | ✗ | - |

### `DM_KNDJ`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `DJM` | varchar | 10 | ✓ | - |
| 2 | `DJMC` | varchar | 50 | ✓ | - |

### `DM_PXLB`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `PXLBDM` | varchar | 10 | ✓ | - |
| 2 | `PXLBMC` | varchar | 50 | ✓ | - |

### `DM_PYCC`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `CCDM` | varchar | 8 | ✓ | - |
| 2 | `CCMC` | varchar | 50 | ✓ | - |

### `DM_SFXM`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `XMM` | varchar | 10 | ✗ | - |
| 2 | `SFXMMC` | varchar | 30 | ✓ | - |

### `DM_XJZT`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `XJZTDM` | varchar | 10 | ✗ | - |
| 2 | `XJZTMC` | varchar | 30 | ✓ | - |
| 3 | `sid` | int | - | ✗ | - |

### `DM_XKML`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `XKMLDM` | varchar | 20 | ✗ | - |
| 2 | `XKML` | varchar | 50 | ✓ | - |

### `DM_XQ`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `XQDM` | varchar | 10 | ✗ | - |
| 2 | `XQMC` | varchar | 50 | ✓ | - |

### `DM_ZZLB`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `ZZLBDM` | varchar | 10 | ✓ | - |
| 2 | `ZZLBMC` | varchar | 50 | ✓ | - |
| 3 | `sid` | int | - | ✗ | - |

### `JW_BJXX`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `BJDM` | varchar | 20 | ✗ | - |
| 2 | `BJMC` | varchar | 120 | ✓ | - |
| 3 | `BJJC` | varchar | 120 | ✓ | - |
| 4 | `JBNY` | varchar | 10 | ✓ | - |
| 5 | `BZRJGH` | varchar | 20 | ✓ | - |
| 6 | `BZXH` | varchar | 20 | ✓ | - |
| 7 | `FDYH` | varchar | 20 | ✓ | - |
| 8 | `BJRS` | int | - | ✓ | - |
| 9 | `DWDM` | varchar | 10 | ✓ | - |
| 10 | `ZYDM` | varchar | 20 | ✓ | - |
| 11 | `NJ` | int | - | ✓ | - |
| 12 | `XZ` | int | - | ✓ | - |
| 13 | `BYNF` | int | - | ✓ | - |
| 14 | `XQDM` | varchar | 10 | ✓ | - |
| 15 | `XQMC` | varchar | 20 | ✓ | - |
| 16 | `bjid` | bigint | - | ✗ | - |

### `JW_KB`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `kkdm` | varchar | 30 | ✗ | - |
| 2 | `kcdm` | varchar | 30 | ✓ | - |
| 3 | `kcmc` | varchar | 120 | ✓ | - |
| 4 | `skjsdm` | varchar | 250 | ✓ | - |
| 5 | `skjsxm` | varchar | 250 | ✓ | - |
| 6 | `sjdd` | varchar | 800 | ✓ | - |
| 7 | `xn` | int | - | ✓ | - |
| 8 | `xq` | int | - | ✓ | - |
| 9 | `xf` | decimal | - | ✓ | - |
| 10 | `kcxzmc` | varchar | 30 | ✓ | - |
| 11 | `kkdwdm` | varchar | 30 | ✓ | - |
| 12 | `kkdwmc` | varchar | 100 | ✓ | - |
| 13 | `kbid` | bigint | - | ✗ | - |

### `JW_KCXX`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `KCDM` | varchar | 20 | ✗ | - |
| 2 | `KCMC` | varchar | 120 | ✓ | - |
| 3 | `KCYWMC` | varchar | 150 | ✓ | - |
| 4 | `KKDWMC` | varchar | 300 | ✓ | - |
| 5 | `XF` | varchar | 5 | ✓ | - |
| 6 | `ZXS` | varchar | 5 | ✓ | - |
| 7 | `ZHOUXS` | varchar | 5 | ✓ | - |
| 8 | `KCXZ` | varchar | 30 | ✓ | - |
| 9 | `KCLB` | varchar | 30 | ✓ | - |
| 10 | `KCSX` | varchar | 30 | ✓ | - |
| 11 | `QYZT` | varchar | 30 | ✓ | - |
| 12 | `KCDL` | varchar | 30 | ✓ | - |
| 13 | `SZKCFL` | varchar | 50 | ✓ | - |
| 14 | `SFFXKC` | varchar | 6 | ✓ | - |
| 15 | `SFTYKC` | varchar | 6 | ✓ | - |
| 16 | `SFXWKC` | varchar | 6 | ✓ | - |
| 17 | `SFSXWKC` | varchar | 6 | ✓ | - |
| 18 | `SKFS` | varchar | 20 | ✓ | - |
| 19 | `LLXS` | varchar | 20 | ✓ | - |
| 20 | `SYXS` | varchar | 20 | ✓ | - |
| 21 | `SJXS` | varchar | 20 | ✓ | - |
| 22 | `KCFZR` | varchar | 20 | ✓ | - |
| 23 | `FZRDW` | varchar | 20 | ✓ | - |

### `JW_XSKB`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `xh` | varchar | 30 | ✓ | - |
| 2 | `xm` | varchar | 30 | ✓ | - |
| 3 | `kkdm` | varchar | 30 | ✓ | - |
| 4 | `xn` | int | - | ✓ | - |
| 5 | `xq` | int | - | ✓ | - |
| 6 | `sid` | bigint | - | ✗ | - |

### `JW_XSXX`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `xh` | varchar | 30 | ✗ | - |
| 2 | `xm` | varchar | 30 | ✓ | - |
| 3 | `pwd` | varchar | 50 | ✓ | - |
| 4 | `bjdm` | varchar | 30 | ✓ | - |

### `JW_ZYXX`

| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |
|------|--------|----------|------|------|--------|
| 1 | `ZYDM` | varchar | 255 | ✗ | - |
| 2 | `ZYMC` | varchar | 255 | ✓ | - |
| 3 | `ZYJC` | varchar | 255 | ✓ | - |
| 4 | `ENG_ZYMC` | varchar | 255 | ✓ | - |
| 5 | `XYDM` | varchar | 255 | ✓ | - |
| 6 | `XYMC` | varchar | 255 | ✓ | - |
| 7 | `XZ` | varchar | 255 | ✓ | - |
| 8 | `CCDM` | varchar | 255 | ✓ | - |
| 9 | `CCMC` | varchar | 255 | ✓ | - |
| 10 | `XKMLM` | varchar | 255 | ✓ | - |
| 11 | `XKMLMC` | varchar | 255 | ✓ | - |
| 12 | `BZKZYM` | varchar | 255 | ✓ | - |
| 13 | `YJSZYM` | varchar | 255 | ✓ | - |
| 14 | `JLNY` | varchar | 255 | ✓ | - |
| 15 | `QSXQ` | varchar | 255 | ✓ | - |
| 16 | `SFKY` | varchar | 255 | ✓ | - |
| 17 | `ZYLX` | varchar | 255 | ✓ | - |
| 18 | `id` | bigint | - | ✗ | - |

## 🔍 视图清单 (1个视图)

### `V_JW_XSKB`

| 字段名 | 数据类型 | 长度 |
|--------|----------|------|
| `xh` | varchar | 30 |
| `xm` | varchar | 30 |
| `kkdm` | varchar | 30 |
| `xn` | int | - |
| `xq` | int | - |
| `sid` | bigint | - |
| `kcdm` | varchar | 30 |
| `kcmc` | varchar | 120 |
| `skjsdm` | varchar | 250 |
| `skjsxm` | varchar | 250 |
| `sjdd` | varchar | 800 |
| `xf` | decimal | - |
| `kcxzmc` | varchar | 30 |
| `kkdwdm` | varchar | 30 |
| `kkdwmc` | varchar | 100 |
| `kbid` | bigint | - |

