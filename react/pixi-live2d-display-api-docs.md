# pixi-live2d-display API 文档 (v0.4.0)

> 基于官方 API 文档整理：<https://guansss.github.io/pixi-live2d-display/api/index.html>

---

## 目录

- [模块概览](#模块概览)
- [模块 `index`](#模块-index)
  - [命名空间 `config`](#命名空间-config)
  - [枚举](#枚举)
  - [核心类](#核心类)
  - [工具类](#工具类)
  - [接口](#接口)
  - [类型别名](#类型别名)
  - [变量](#变量)
  - [函数](#函数)
- [模块 `CubismWebFramework`](#模块-cubismwebframework)
  - [命名空间](#命名空间)
  - [枚举](#枚举-1)
  - [类](#类)
  - [接口](#接口-1)
  - [类型别名](#类型别名-1)
  - [变量](#变量-1)
  - [函数](#函数-1)

---

## 模块概览

| 模块名 | 说明 |
|--------|------|
| `index` | 库的主入口，重新导出 `CubismWebFramework` 所有内容 |
| `CubismWebFramework` | Cubism 4 核心框架的 TypeScript 类型定义 |

---

## 模块 `index`

### 命名空间 `config`

全局配置项，定义在 `src/config.ts`。

```typescript
import { config } from 'pixi-live2d-display';
```

| 变量 | 类型 | 说明 |
|------|------|------|
| `cubism4` | - | - |
| `logLevel` | - | 日志级别 |
| `LOG_LEVEL_NONE` | - | 不输出日志 |
| `LOG_LEVEL_ERROR` | - | 仅错误 |
| `LOG_LEVEL_WARNING` | - | 警告及以上 |
| `LOG_LEVEL_VERBOSE` | - | 详细日志 |
| `motionFadingDuration` | - | 动作淡入淡出时长 |
| `idleMotionFadingDuration` | - | 空闲动作淡入淡出时长 |
| `expressionFadingDuration` | - | 表情淡入淡出时长 |
| `preserveExpressionOnMotion` | - | 播放动作时是否保留表情 |
| `motionSync` | - | 动作同步 |
| `sound` | - | 音效相关 |

---

### 枚举

#### `MotionPriority` — 动作优先级

```typescript
enum MotionPriority {
  NONE  = 0,  // 未播放任何动作（不可用于播放）
  IDLE  = 1,  // 低优先级，用于自动播放空闲动作
  NORMAL = 2, // 中优先级
  FORCE = 3   // 高优先级，总是强制播放
}
```

#### `MotionPreloadStrategy` — 动作预加载策略

```typescript
enum MotionPreloadStrategy {
  NONE = "NONE", // 不预加载
  IDLE = "IDLE", // 仅预加载空闲动作
  ALL  = "ALL"   // 预加载所有动作
}
```

---

### 核心类

#### `Live2DModel<InternalModel>`

继承自 `Container` + `InteractionMixin`。

> 注：PixiJS 的容器类，用于在舞台上显示 Live2D 模型。

- **`static from(source, options?)`** — 从 URL、JSON 或 ModelSettings 创建模型，返回 `Promise<Live2DModel>`
- **`internalModel`** — 关联的 `InternalModel` 实例
- **`autoUpdate`** — 是否自动由 `PIXI.Ticker.shared` 更新
- 事件见 `Live2DModelEvents`

#### `InternalModel` (abstract)

包装 Live2D 核心模型状态的抽象类。继承自 `EventEmitter`。

| 属性 | 类型 | 说明 |
|------|------|------|
| `coreModel` | `object` | 管理的 Live2D 核心模型 (abstract, readonly) |
| `settings` | `ModelSettings` | 模型设置 (abstract, readonly) |
| `motionManager` | `MotionManager` | 动作管理器 (abstract) |
| `focusController` | `FocusController` | 焦点控制器 |
| `width` | `number` | 画布宽度（按 layout 缩放）|
| `height` | `number` | 画布高度 |
| `originalWidth` | `number` | 原始画布宽度 |
| `originalHeight` | `number` | 原始画布高度 |
| `localTransform` | `Matrix` | 局部变换矩阵 |
| `drawingMatrix` | `Matrix` | 最终绘制矩阵 |
| `hitAreas` | `Record<string, CommonHitArea>` | 点击区域定义 |
| `textureFlipY` | `boolean` | 是否启用 `gl.UNPACK_FLIP_Y_WEBGL` |
| `viewport` | `[number, number, number, number]` | WebGL 视口 `[x, y, width, height]` |
| `physics?` | - | 物理引擎实例 |
| `pose?` | - | 姿态实例 |
| `destroyed` | `boolean` | 是否已销毁 |

| 方法 | 说明 |
|------|------|
| `init()` | 在派生类构造函数中调用 |
| `setupLayout()` | 根据 layout 设置大小和变换 |
| `setupHitAreas()` | 根据设置建立点击区域 |
| `hitTest(x, y): string[]` | 点击测试，返回命中的区域名 |
| `isHit(hitAreaName, x, y): boolean` | 单区域点击测试 |
| `getDrawableBounds(index, bounds?)` | 获取 drawable 边界 |
| `getDrawableIDs(): string[]` | 获取所有 drawable 的 ID |
| `getDrawableIndex(id): number` | 通过 ID 查找 drawable 索引 |
| `getDrawableVertices(index): Float32Array` | 获取 drawable 顶点 |
| `updateTransform(transform)` | 更新模型变换 |
| `update(dt, now)` | 更新模型参数 |
| `destroy()` | 销毁模型及资源 |
| `bindTexture(index, texture)` | 绑定纹理 (abstract) |
| `draw(gl)` | 绘制模型 (abstract) |
| `updateWebGLContext(gl, glContextID)` | 更新 WebGL 上下文 (abstract) |

**子类：** `Cubism2InternalModel`、`Cubism4InternalModel`

#### `ModelSettings` (abstract)

解析并提供模型设置 JSON 的抽象类。

| 属性 | 类型 | 说明 |
|------|------|------|
| `json` | `object` | 原始 JSON 数据 |
| `url` | `string` | 模型设置文件 URL，用于解析资源路径 |
| `name` | `string` | 模型名称 |
| `moc` | `string` | MOC 文件路径 (abstract) |
| `textures` | `string[]` | 纹理图片路径 (abstract) |
| `physics?` | `string` | 物理文件路径 |
| `pose?` | `string` | 姿态文件路径 |

| 方法 | 说明 |
|------|------|
| `resolveURL(path): string` | 解析相对路径 |
| `replaceFiles(replacer)` | 批量替换资源路径 |
| `getDefinedFiles(): string[]` | 获取所有定义的资源文件 |
| `validateFiles(files): string[]` | 验证文件存在性 |

**子类：** `Cubism2ModelSettings`、`Cubism4ModelSettings`

#### `MotionManager<Motion, MotionSpec>` (abstract)

动作播放管理器。继承自 `EventEmitter`。

| 属性 | 说明 |
|------|------|
| `definitions` | 动作定义，从 ModelSettings 复制 (abstract, readonly) |
| `groups` | 动作组，含 `idle` 字段指定空闲动作组名 (abstract, readonly) |
| `motionDataType` | 动作文件内容类型 `"arraybuffer" | "json"` (abstract, readonly) |
| `expressionManager?` | 表情管理器 (abstract) |
| `settings` | ModelSettings 引用 |
| `motionGroups` | Motion 实例，按组组织 |
| `state` | MotionState |
| `playing` | 是否有动作在播放 |
| `currentAudio?` | 当前动作的音效元素 |
| `tag` | 日志标签 |
| `destroyed` | 是否已销毁 |

| 方法 | 说明 |
|------|------|
| `init(options?)` | 在派生类构造函数中调用 |
| `setupMotions(options?)` | 按预加载策略设置动作 |
| `loadMotion(group, index): Promise<Motion>` | 加载指定动作 |
| `startMotion(group, index, priority?): Promise<boolean>` | 以指定优先级播放动作 |
| `startRandomMotion(group, priority?): Promise<boolean>` | 随机播放动作 |
| `stopAllMotions()` | 停止所有动作及音效 |
| `isFinished(): boolean` | 检查动作播放是否完成 (abstract) |
| `update(model, now): boolean` | 更新核心模型参数 |
| `destroy()` | 销毁实例 |
| `createMotion(data, group, definition): Motion` | 从数据创建 Motion (abstract) |

**子类：** `Cubism2MotionManager`、`Cubism4MotionManager`

#### `ExpressionManager<Expression, ExpressionSpec>` (abstract)

表情管理器。继承自 `EventEmitter`。

| 属性 | 说明 |
|------|------|
| `definitions` | 表情定义 (abstract, readonly) |
| `expressions` | Expression 实例数组 |
| `currentExpression` | 当前表情 |
| `defaultExpression` | 空表情（用于重置） |
| `reserveExpressionIndex` | 待定表情索引 |
| `settings` | ModelSettings 引用 |
| `tag` | 日志标签 |
| `destroyed` | 是否已销毁 |

| 方法 | 说明 |
|------|------|
| `init()` | 在派生类构造函数中调用 |
| `loadExpression(index): Promise<Expression>` | 加载表情 |
| `setExpression(index): Promise<boolean>` | 设置表情 |
| `setRandomExpression(): Promise<boolean>` | 随机设置表情 |
| `resetExpression()` | 重置为默认表情 |
| `restoreExpression()` | 恢复为当前表情 |
| `isFinished(): boolean` | 检查表情播放是否完成 (abstract) |
| `update(model, now): boolean` | 更新核心模型参数 |
| `destroy()` | 销毁实例 |
| `createExpression(data, definition): Expression` | 从数据创建 Expression (abstract) |

**子类：** `Cubism2ExpressionManager`、`Cubism4ExpressionManager`

#### `Live2DFactory`

处理所有网络加载任务。包含模型创建、动作和表情加载。

| 静态属性 | 说明 |
|----------|------|
| `runtimes` | 所有注册的运行时，按版本降序排列 |
| `live2DModelMiddlewares` | 模型创建中间件 |
| `motionTasksMap` | 动作加载任务映射 |
| `expressionTasksMap` | 表情加载任务映射 |
| `urlToJSON` | URL 转 JSON 中间件 |
| `jsonToSettings` | JSON 转 Settings 中间件 |
| `waitUntilReady` | 等待就绪中间件 |
| `setupOptionals` | 可选资源设置中间件 |
| `setupEssentials` | 核心资源设置中间件 |
| `createInternalModel` | 内部模型创建中间件 |

| 静态方法 | 说明 |
|----------|------|
| `registerRuntime(runtime)` | 注册运行时 |
| `findRuntime(source): Live2DRuntime` | 匹配源查找运行时 |
| `setupLive2DModel(model, source, options?)` | 设置 Live2DModel，加载所有资源 |
| `loadMotion(motionManager, group, index): Promise<Motion>` | 加载动作 |
| `loadExpression(expressionManager, index): Promise<Expression>` | 加载表情 |
| `releaseTasks()` | 释放加载任务 |

---

### 工具类

#### `InteractionMixin`

交互控制混入，仅用于 `Live2DModel`。

| 属性/方法 | 说明 |
|-----------|------|
| `autoInteract` | 启用/禁用自动交互 |
| `interactionManager?` | InteractionManager 本地引用 |
| `registerInteraction(manager?)` | 注册交互事件 |
| `unregisterInteraction()` | 取消注册 |

#### `Live2DExpression`

Cubism 2 表情，继承自 `AMotion`。

| 属性 | 说明 |
|------|------|
| `params` | 表情参数数组（含 `id`, `val`, `calc?`, `def?`） |

#### `Live2DEyeBlink`

Cubism 2 眨眼控制器。

| 属性 | 默认值 | 说明 |
|------|--------|------|
| `blinkInterval` | 4000 | 眨眼间隔 (ms) |
| `closingDuration` | 100 | 闭眼时长 |
| `closedDuration` | 50 | 闭眼保持时长 |
| `openingDuration` | 150 | 睁眼时长 |

#### `Live2DPhysics`

Cubism 2 物理引擎。

| 属性/方法 | 说明 |
|-----------|------|
| `coreModel` | 核心模型引用 |
| `physicsHairs` | 物理头发数组 |
| `update(elapsed)` | 更新物理计算 |

#### `Live2DPose`

Cubism 2 姿态控制器。

| 属性/方法 | 说明 |
|-----------|------|
| `coreModel` | 核心模型引用 |
| `opacityAnimDuration` | 500 — 透明度动画时长 |
| `partsGroups` | 部件组数组 |
| `update(dt)` | 更新姿态 |

#### `Live2DTransform`

继承自 PixiJS `Transform`。当前无实际用途。

#### `FileLoader`

文件加载器。

| 属性 | 说明 |
|------|------|
| `middlewares` | 静态中间件数组 |

#### `Live2DLoader`

资源加载器。

| 方法 | 说明 |
|------|------|
| `static load(context): Promise<T>` | 加载资源 |
| `static middlewares` | 中间件数组 |

#### `FocusController`

焦点控制器。

#### `MotionState`

动作状态维护。

#### `SoundManager`

音效管理器。

#### `XHRLoader`

XHR 资源加载器。

#### `ZipLoader`

ZIP 文件加载器。

---

### 接口

#### `Bounds`

```typescript
interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}
```

#### `CommonHitArea`

```typescript
interface CommonHitArea {
  id: string;
  name: string;
  index: number;
}
```

#### `CommonLayout`

```typescript
interface CommonLayout {
  x?: number;
  y?: number;
  centerX?: number;
  centerY?: number;
  width?: number;
  height?: number;
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
}
```

#### `Live2DModelEvents`

| 事件 | 参数 | 说明 |
|------|------|------|
| `hit` | `string[]` | 点击区域被命中 |
| `settingsJSONLoaded` | `object` | 设置 JSON 加载完成 |
| `settingsLoaded` | `ModelSettings` | ModelSettings 加载完成 |
| `modelLoaded` | `InternalModel` | InternalModel 加载完成 |
| `textureLoaded` | `Texture[]` | 纹理全部加载完成 |
| `poseLoaded` | `unknown` | 姿态加载完成 |
| `physicsLoaded` | `unknown` | 物理加载完成 |
| `ready` | - | 核心资源全部加载完成 |
| `load` | - | 所有资源加载完成 |

#### `InternalModelEvents`

| 事件 | 说明 |
|------|------|
| `beforeMotionUpdate` | 动作更新参数前触发 |
| `afterMotionUpdate` | 动作更新参数后触发 |
| `beforeModelUpdate` | 应用参数更新模型前触发 |
| `destroy` | 销毁前触发 |

#### `MotionManagerEvents<Motion>`

| 事件 | 参数 | 说明 |
|------|------|------|
| `motionLoaded` | `Motion` | 动作加载完成 |
| `motionLoadError` | `unknown` | 动作加载出错 |
| `destroy` | - | 销毁前触发 |

#### `ExpressionManagerEvents<Expression>`

| 事件 | 参数 | 说明 |
|------|------|------|
| `expressionLoaded` | `Expression` | 表情加载完成 |
| `expressionLoadError` | `unknown` | 表情加载出错 |
| `destroy` | - | 销毁前触发 |

#### `MotionManagerOptions`

```typescript
interface MotionManagerOptions {
  motionPreload?: MotionPreloadStrategy; // 默认 NONE
  idleMotionGroup?: string;              // Cubism 2: "idle", Cubism 4: "Idle"
}
```

#### `InternalModelOptions`

继承自 `MotionManagerOptions`。

#### `Live2DModelOptions`

继承自 `MotionManagerOptions`。

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `autoUpdate` | `boolean` | `true` | 是否由 Ticker.shared 自动更新 |
| `autoInteract` | `boolean` | `true` | 是否自动响应交互事件 |

#### `Live2DFactoryOptions`

继承自 `Live2DModelOptions`。

| 属性/方法 | 类型 | 说明 |
|-----------|------|------|
| `crossOrigin?` | `string` | 纹理加载的 crossorigin 属性 |
| `onLoad?` | `() => void` | 加载完成回调 |
| `onError?` | `(e: Error) => void` | 加载出错回调 |

#### `Live2DFactoryContext`

```typescript
interface Live2DFactoryContext {
  source: any;
  options: Live2DFactoryOptions;
  live2dModel: Live2DModel<InternalModel>;
  internalModel?: InternalModel;
  settings?: ModelSettings;
}
```

#### `Live2DLoaderContext`

```typescript
interface Live2DLoaderContext {
  type: XMLHttpRequestResponseType;
  url: string;
  settings?: ModelSettings;
  target?: Live2DLoaderTarget;
  result?: any;
}
```

#### `Live2DRuntime`

```typescript
interface Live2DRuntime {
  version: number;
  test(source: any): boolean;
  ready(): Promise<void>;
  isValidMoc(modelData: ArrayBuffer): boolean;
  createModelSettings(json: object): ModelSettings;
  createCoreModel(data: ArrayBuffer): any;
  createInternalModel(coreModel, settings, options?): InternalModel;
  createPose(coreModel, data): any;
  createPhysics(coreModel, data): any;
}
```

---

### 类型别名

| 类型 | 定义 |
|------|------|
| `ExtendedFileList` | `File[] & { settings?: ModelSettings }` |
| `JSONObject` | `object` |
| `Live2DConstructor` | `{}` (构造器类型) |
| `Live2DLoaderTarget` | `Live2DModel | InternalModel | MotionManager | ExpressionManager` |
| `Mutable<T>` | `{ -readonly [P in keyof T]: T[P] }` |

---

### 变量

| 变量 | 值 | 说明 |
|------|----|------|
| `LOGICAL_WIDTH` | `2` | 逻辑画布宽度 |
| `LOGICAL_HEIGHT` | `2` | 逻辑画布高度 |
| `VERSION` | `__VERSION__` | 库版本号 |
| `logger` | `{ log, warn, error }` | 标签日志工具，可替换 |

---

### 函数

| 函数 | 签名 | 说明 |
|------|------|------|
| `clamp` | `(num, lower, upper): number` | 数值限定 |
| `rand` | `(min, max): number` | 随机数 |
| `remove` | `<T>(array: T[], item: T): void` | 从数组移除元素 |
| `folderName` | `(url: string): string` | 从 URL 提取父文件夹名 |
| `copyProperty` | `(type, from, to, fromKey, toKey): void` | 按类型复制属性 |
| `copyArray` | `(type, from, to, fromKey, toKey): void` | 按类型复制数组 |
| `applyMixins` | - | 应用混入 |
| `cubism4Ready` | `(): Promise<void>` | 等待 Cubism 4 框架就绪 |
| `startUpCubism4` | `(options?): void` | 启动 Cubism 4 框架 |

---

## 模块 `CubismWebFramework`

Cubism 4 原生框架的 TypeScript 声明。

### 命名空间

#### `CubismConfig`

| 变量 | 说明 |
|------|------|
| `setOpacityFromMotion` | 是否从动作设置不透明度 |
| `supportMoreMaskDivisions` | 是否支持更多遮罩分区 |

#### `CubismSpec`

Cubism 规范类型定义。

| 接口 | 说明 |
|------|------|
| `Curve` | 动作曲线 |
| `Expression` | 表情定义 |
| `ExpressionJSON` | 表情 JSON 结构 |
| `Group` | 部件组 |
| `HitArea` | 点击区域 |
| `ModelJSON` | 模型 JSON 结构 |
| `Motion` | 动作定义 |
| `MotionJSON` | 动作 JSON 结构 |
| `PhysicsJSON` | 物理 JSON 结构 |
| `PoseJSON` | 姿态 JSON 结构 |
| `UserData` | 用户数据 |
| `UserDataJSON` | 用户数据 JSON 结构 |
| `Vertex` | 顶点 |

---

### 枚举

| 枚举 | 说明 |
|------|------|
| `CubismBlendMode` | 混合模式 |
| `CubismMotionCurveTarget` | 动作曲线目标 |
| `CubismMotionSegmentType` | 动作线段类型 |
| `CubismPhysicsSource` | 物理来源 |
| `CubismPhysicsTargetType` | 物理目标类型 |
| `EvaluationOptionFlag` | 评估选项标志 |
| `ExpressionBlendType` | 表情混合类型 |
| `EyeState` | 眼睛状态 |
| `LogLevel` | 日志级别 |
| `ShaderNames` | 着色器名称 |

---

### 类

| 类名 | 说明 |
|------|------|
| `ACubismMotion` | 抽象动作基类 |
| `BreathParameterData` | 呼吸参数数据 |
| `CubismBreath` | 呼吸效果 |
| `CubismClippingContext` | 裁剪上下文 |
| `CubismClippingManager_WebGL` | WebGL 裁剪管理器 |
| `CubismDebug` | 调试工具 |
| `CubismExpressionMotion` | 表情动作 |
| `CubismEyeBlink` | 眨眼 |
| `CubismFramework` | Cubism 框架入口 |
| `CubismMath` | 数学工具 |
| `CubismMatrix44` | 4x4 矩阵 |
| `CubismMoc` | MOC 数据管理 |
| `CubismModel` | 核心模型类 |
| `CubismModelSettingsJson` | 模型设置 JSON 解析 |
| `CubismModelUserData` | 模型用户数据 |
| `CubismModelUserDataJson` | 用户数据 JSON 解析 |
| `CubismMotion` | 动作 |
| `CubismMotionCurve` | 动作曲线 |
| `CubismMotionData` | 动作数据 |
| `CubismMotionEvent` | 动作事件 |
| `CubismMotionJson` | 动作 JSON 解析 |
| `CubismMotionManager` | 动作管理器 |
| `CubismMotionPoint` | 动作关键点 |
| `CubismMotionQueueEntry` | 动作队列条目 |
| `CubismMotionQueueManager` | 动作队列管理器 |
| `CubismMotionSegment` | 动作线段 |
| `CubismPhysics` | 物理引擎 |
| `CubismPhysicsInput` | 物理输入 |
| `CubismPhysicsJson` | 物理 JSON 解析 |
| `CubismPhysicsOutput` | 物理输出 |
| `CubismPhysicsParticle` | 物理粒子 |
| `CubismPhysicsRig` | 物理骨架 |
| `CubismPhysicsSubRig` | 子物理骨架 |
| `CubismPose` | 姿态 |
| `CubismRenderTextureResource` | 渲染纹理资源 |
| `CubismRenderer` | 渲染器 |
| `CubismRenderer_WebGL` | WebGL 渲染器 |
| `CubismShader_WebGL` | WebGL 着色器 |
| `CubismTextureColor` | 纹理颜色 |
| `CubismVector2` | 二维向量 |
| `Options` | 启动选项 |
| `PartData` | 部件数据 |
| `PhysicsJsonEffectiveForces` | 物理有效力 |
| `csmRect` | 矩形 |

---

### 接口

| 接口 | 说明 |
|------|------|
| `CubismModelUserDataNode` | 用户数据节点 |
| `CubismMotionEventFunction` | 动作事件回调函数类型 |
| `CubismPhysicsNormalization` | 物理归一化 |
| `CubismPhysicsParameter` | 物理参数 |
| `CubismShaderSet` | 着色器集合 |
| `CubismStartupOption` | 启动选项 |
| `ExpressionParameter` | 表情参数 |
| `csmMotionSegmentEvaluationFunction` | 动作线段评估函数 |
| `normalizedPhysicsParameterValueGetter` | 归一化物理参数获取器 |
| `physicsScaleGetter` | 物理缩放获取器 |
| `physicsValueGetter` | 物理值获取器 |

---

### 类型别名

| 类型 | 定义 |
|------|------|
| `CubismMotionQueueEntryHandle` | 动作队列条目句柄 |

---

### 变量（常用）

#### 参数常量

| 变量 | 说明 |
|------|------|
| `ParamAngleX/Y/Z` | 角度参数 |
| `ParamBodyAngleX/Y/Z` | 身体角度参数 |
| `ParamBrowLAngle/Rangle` | 眉毛角度参数 |
| `ParamBrowLForm/RForm` | 眉毛形状参数 |
| `ParamBrowLX/LY/RX/RY` | 眉毛位置参数 |
| `ParamEyeLOpen/ROpen` | 眼睛开合参数 |
| `ParamEyeLSmile/RSmile` | 眼睛微笑参数 |
| `ParamEyeBallX/Y` | 眼球旋转参数 |
| `ParamMouthOpenY` | 嘴巴张开参数 |
| `ParamMouthForm` | 嘴巴形状参数 |
| `ParamBreath` | 呼吸参数 |
| `ParamBustX/Y` | 胸部摆动参数 |
| `ParamArmLA/LB/RA/RB` | 手臂参数 |
| `ParamHandL/R` | 手势参数 |
| `ParamHairFront/Back/Side/Fluffy` | 头发参数 |
| `ParamCheek` | 脸颊参数 |
| `ParamBaseX/Y` | 基础参数 |
| `ParamShoulderY` | 肩膀参数 |
| `ParamNONE` | 空参数 |

#### 部件常量

| 变量 | 说明 |
|------|------|
| `PartsIdCore` | 核心部件 ID |
| `PartsArmPrefix` | 手臂部件前缀 |
| `PartsArmLPrefix` | 左手臂部件前缀 |
| `PartsArmRPrefix` | 右手臂部件前缀 |

#### 点击区域常量

| 变量 | 说明 |
|------|------|
| `HitAreaBody` | 身体点击区域 |
| `HitAreaHead` | 头部点击区域 |
| `HitAreaPrefix` | 点击区域前缀 |

#### 其他

| 变量 | 说明 |
|------|------|
| `Constant` | 框架常量 |
| `InvalidMotionQueueEntryHandleValue` | 无效队列条目句柄值 |
| `vertexShaderSrc` | 顶点着色器源码 |
| `vertexShaderSrcMasked` | 带遮罩的顶点着色器 |
| `vertexShaderSrcSetupMask` | 遮罩设置顶点着色器 |
| `fragmentShaderSrcPremultipliedAlpha` | 预乘 Alpha 片元着色器 |
| `fragmentShaderSrcMaskPremultipliedAlpha` | 遮罩预乘 Alpha 片元着色器 |
| `fragmentShaderSrcMaskInvertedPremultipliedAlpha` | 反转遮罩预乘 Alpha 片元着色器 |
| `fragmentShaderSrcsetupMask` | 遮罩设置片元着色器 |

---

### 函数

| 函数 | 说明 |
|------|------|
| `CSM_ASSERT` | 断言 |
| `CubismLogDebug` | 调试日志 |
| `CubismLogError` | 错误日志 |
| `CubismLogInfo` | 信息日志 |
| `CubismLogVerbose` | 详细日志 |
| `CubismLogWarning` | 警告日志 |

---

> 本文档基于官方 TypeDoc 生成，源码仓库：<https://github.com/guansss/pixi-live2d-display>
