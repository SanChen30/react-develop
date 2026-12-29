# 关于 element prop

```js
// 隐式传入
<Box>
    <movieList movies={movies} />
</Box>

function Box({children}) {
    return(
        <div className="box">
            {children}
        </div>
    )
}

等价于

// 显式传入，明确的说明我们有一个 element prop
<Box element={
    <>
        <WatchedSumary watched={watched} />
        <WatchedMoviesList watched={watched} />
    </>
  }
/>

function Box({element}) {
    return(
        <div className="box">
            {element}
        </div>
    )
}
```

# 关于 prop types (react 15.5 ~ react 18.x 才有效)

当组件传入的prop类型不符合条件时会报错

```js
import PropTypes from 'prop-types'

组件名.propTypes = {
  prop1: PropTypes.number.isRequired,
  prop2: PropTypes.string,
  prop3: PropTypes.array,
  prop4: PropTypes.func,
  prop5: PropTypes.bool,
  prop6: PropTypes.object
}
```

# 关于一些小api

array.at(index)

取数组元素，但最大的特点是支持负数索引，arr.at(-1)，-1即是最后一个元素，比 arr[arr.length - 1] 更简洁，数组越界则返回 undefined，不报错

# 关于渲染

组件：function App (){}
组件实例：<App />
react element：App 函数中返回的JSX

1. console.log(<App />)：返回的是 react element，内部调用 App 函数返回 react element
   $$
   typeof: Symbol(react.element)
     -$$typeof：是 React 已实现的安全特性，为了保护我们免受跨站脚本攻击
     -symbol 是 JavaScript 原始类型之一，它不能通过 JSON 传输，换句话说，像这样的 symbol 不可能来自 API 调用，如果某个黑客试图从哪个 API 发送给我们一个假的 react element，那么 React 就不会把这个 typeof 看作一个 symbol，再次，因为 symbol 不能通过 JSON 传输，因此 React 就不会把那个假的 react element 包含进 DOM，从而保护我们免受攻击。
   $$

正常使用组件实例：<TabContent item={content.at(0)} />

2. console.log(App())：返回 react element，但是 React 不再把它看作一个组件实例，它只看到原始的 React 元素，无法管理自己的 state，而在一个组件中调用组件函数 `{ TabContent({ item: content.at(0) }) }`，会被视为该组件的hooks。

# 关于渲染总结

1. 组件就像是最终将存在于屏幕上的某块 UI 的蓝图（设计图）。当我们“使用”一个组件时，React 会创建一个组件实例，它就像是组件的实际物理体现，包含了 props、state 以及其他信息。当组件实例被渲染时，它会返回一个 React 元素（react element 是组件函数返回的jsx，最后会产出一个js对象）。
2. “渲染”仅仅意味着调用组件函数，并计算出需要插入、删除或更新哪些 DOM 元素。它与写入（真正操作）DOM 毫无关系。因此，每次组件实例被渲染和重新渲染时，该组件函数都会被再次调用。
3. 只有应用的初次渲染和状态更新（state updates）才会引起渲染；而且渲染是针对整个应用发生的，而不仅仅是单个组件。
4. 当一个组件实例被重新渲染时，它的所有子组件也会被重新渲染。这并不意味着所有子组件都会在真实的 DOM 中被更新，这多亏了协调算法（Reconciliation/Diffing），它会检查两次渲染之间到底哪些元素真正发生了变化。但是，所有这些重新渲染仍然会对性能产生影响（课程后面会详细讲解 💪）。
5. Diffing（差分算法）是 React 决定哪些 DOM 元素需要被添加或修改的方式。如果在两次渲染之间，某个 React 元素在元素树中保持在相同的位置，那么对应的真实 DOM 元素和组件 state 将保持不变。如果该元素改变了位置，或者它是不同的元素类型，那么该 DOM 元素和 state 将会被销毁。
6. 为元素提供一个 key 属性，允许 React 区分多个组件实例。如果在两次渲染之间 key 保持不变，该元素就会保留在 DOM 中（不会被销毁）。这就是为什么我们在列表中必须使用 key。如果在两次渲染之间改变 key，该 DOM 元素就会被销毁并重新构建。我们经常利用这个技巧来重置（reset）组件的 state。
7. 绝对不要在一个组件内部声明新的组件！ 这样做会导致每次父组件重新渲染时，都会重新创建这个嵌套的组件。React 会始终将这个嵌套组件视为一个全新的组件，因此，每次父组件的 state 更新时，该嵌套组件的 state 都会被重置。
8. 为组件实例产生 JSX 输出的逻辑（即“渲染逻辑”），不允许产生任何副作用（side effects）：不能进行 API 调用，不能设置定时器，不能修改对象或变量，不能更新 state。**副作用**只允许写在**事件处理函数**（比如 onClick）和 **useEffect** 中。
9. DOM 是在提交阶段（commit phase）被更新的，但不是由 React 更新的，而是由一个叫做 ReactDOM 的“渲染器（renderer）”完成的。这就是为什么我们在 React Web 项目中总是需要同时引入这两个库（react 和 react-dom）。我们可以使用其他的渲染器，让 React 运行在不同的平台上，例如构建移动端或原生应用（比如使用 React Native）。
10. 事件处理函数内部的多个状态更新会被批处理（batched），所以它们会一次性全部执行，从而导致只发生一次重新渲染。这意味着我们在更新状态后无法立即访问该状态变量：状态更新是异步的。从 React 18 开始，批处理也同样发生在定时器（timeouts）、Promise 以及原生事件处理函数中。
11. 当在事件处理函数中使用事件时，我们访问到的是一个合成事件对象（synthetic event object），而不是浏览器的原生对象，这是为了让事件在所有浏览器中的表现保持一致。区别在于，大多数合成事件都会冒泡，包括 focus、blur 和 change，而它们作为原生浏览器事件时是不冒泡的。只有 scroll 事件不会冒泡。
12. React 是一个库（library），而不是一个框架（framework）。 这意味着你可以使用你最喜欢的第三方库来组装你的应用。缺点是你需要自己去寻找并学习所有这些额外的库。没关系，你将在本课程中学到最常用的那些库。

# 关于 useEffect

在渲染逻辑中改变state，会导致组件再次重新渲染自身，导致无限循环set state -> 组件重新渲染

useEffect 回调函数必须是同步的，以防竞态条件，所以想要写异步函数，需要外面再套一个函数，在里面定义异步函数并调用

依赖数组为空，只在组件挂载后运行

## 关于清理函数的闭包

return function () {
document.title = 'usePopcorn'
// 函数闭包捕获了title变量的值，组件卸载后打印的是最后一次的title值
console.log(`Clean up effect for movie ${title}`)
}

## 关于严格模式

# 关于 react hooks

React 通过 Hook 的“调用顺序”来唯一识别每个 Hook（存在 Fiber 节点的链表中）因为 Fiber 节点在更新时不会重新创建，而是被复用/更新，它上面保存着上一次渲染的 Hook 链表。如果允许在条件语句中调用 Hook，就会导致前后两次渲染的 Hook 调用顺序（或数量）不一致。React 再次按编号去旧链表里读取状态时，就会发生错位匹配，导致状态张冠李戴，或者直接抛出错误。

也不允许在提前返回的逻辑后写 hooks，这样后续的 hooks 不会被加载，调用顺序同样会被影响

初始值只在首次渲染时生效，后续重渲染不会重新计算初始值，也可以在 useEffect 里更新状态，添加依赖数组；或直接使用派生状态，每次渲染都会重新计算

惰性求值：useState的初始值可以是一个函数，函数只在组件首次渲染时执行一次，返回值作为初始值，后续更新不会重新计算初始值 - 这个函数必须是纯函数，没有副作用 - 这个函数应当不需要任何参数就能工作

# 关于 ref

document.activeElement 是浏览器原生 DOM API 中的一个只读属性。它的作用是：返回当前页面上拥有焦点的那个 DOM 元素。

注意：

- 它是只读的，你不能写 document.activeElement = someElement 来改变焦点（那会报错）。要改变焦点，必须调用元素的 .focus() 或 .blur() 方法。

- 在 React 里读取 document.activeElement 一般放在事件处理函数或 useEffect 里，不要放在渲染逻辑里。

# 关于 useReducer

STATE WITH useReducer（使用 useReducer 管理状态）
👉 这是一种设置状态的替代方式，非常适合复杂的状态以及彼此关联的状态片段。

👉 将相关联的状态片段存储在一个 state 对象中。

👉 useReducer 需要一个 reducer 函数，它包含更新状态的所有逻辑。这将状态逻辑与组件解耦。

👉 reducer：一个纯函数（无副作用！），接收当前 state 和 action，并返回下一个 state。

👉 action：描述“如何更新状态”的对象。

👉 dispatch：用来触发状态更新的函数，通过从事件处理函数向 reducer “发送” actions。

# 关于 vite

## ESLint 在 CRA（create-react-app） 与 Vite 中的差异

CRA 的妙处在于它预装了核心开发工具，其中很重要的一项是 ESLint——在 `npm start` 时就能实时报错，阻止 Bug 发生（终端输出 + 浏览器 Error Overlay）。

**在 Vite 项目中配置 ESLint：**

- 现代 Vite 的 React 模板已自带 `.eslintrc.cjs`，直接沿用模板配置即可。
- 该文件由模板按 Vite 生态生成，规则集适配当前项目。
- VS Code 安装 ESLint 扩展后会自动读取 `.eslintrc.cjs`，写代码时有实时波浪线提示。
- Vite 默认不把 ESLint 接入开发服务器，`npm run dev` 时终端不会主动报 lint 错误。
- 需要全量检查时手动运行 `npm run lint`，扫描项目并把问题打印到终端，适合提交前自查或 CI 门禁。

关于 ESLint 配置文件：![ESLint配置文件](ppt/ESLint配置文件.png)

下面是一份可以直接放进你笔记的整理版。我把内容重新编排成“场景 → 做法 → 注意点”的结构，保留全部关键命令和配置，同时补上了前后衔接，适合以后回看。


## Vite 项目中 ESLint 的检查方式

现代 Vite React 模板自带 `.eslintrc.cjs`，VS Code 的 ESLint 扩展会自动读取它，写代码时实时显示波浪线。

Vite 默认不把 ESLint 接进开发服务器，`npm run dev` 时终端不会主动报 lint 错误。因此实际项目中通常把 ESLint 检查放在三个环节：**提交前**、**开发时**、**CI 兜底**。

### 一、手动检查：`npm run lint`

项目自带的 `lint` 脚本，手动扫描项目并把问题打印到终端。适合提交前自查或 CI 门禁。

```bash
npm run lint
```

只靠手动跑的问题：容易忘。于是有了下面的自动化方案。


### 二、提交前自动拦截：Husky + lint-staged

核心思路：执行 `git commit` 时，自动对**暂存区文件**跑 ESLint，不通过就阻止提交。

**为什么需要 lint-staged**：全量跑 `npm run lint` 在大项目里很慢；`lint-staged` 只检查本次暂存的文件，速度快很多。

**配置步骤（Husky v9+）：**

```bash
# 1. 安装
npm install --save-dev husky lint-staged

# 2. 初始化 Husky（创建 .husky/ 目录）
npx husky init

# 3. 配置 pre-commit 钩子
echo "npx lint-staged" > .husky/pre-commit
```

在 `package.json` 里配置 `lint-staged`：

```json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": "eslint --fix"
  }
}
```

或单独写 .lintstagedrc 文件

.lintstagedrc
```js
{
  "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"]
}
```


**执行效果**：每次 `git commit` 时，Husky 触发 `lint-staged`，对暂存的 JS/TS 文件跑 ESLint 并尝试 `--fix`。仍有无法自动修复的错误时，提交被阻止。

**注意点**：
- Husky 钩子脚本会提交到版本库，团队共享同一套检查规则。
- 紧急情况可用 `git commit --no-verify` 跳过，但应谨慎。


### 三、开发时实时检查：vite-plugin-checker

如果想要 CRA 那种“写代码时终端/浏览器就报错”的体验，用 `vite-plugin-checker`。它在**独立 worker 线程**里跑 ESLint 和 TypeScript 检查，不阻塞 Vite 热更新。

> 注意：旧的 `vite-plugin-eslint` 已停止维护，新项目用 `vite-plugin-checker` 替代。

**安装：**

```bash
npm install vite-plugin-checker --save-dev
```

**配置 `vite.config.js`：**

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import checker from 'vite-plugin-checker'

export default defineConfig({
  plugins: [
    react(),
    checker({
      eslint: {
        lintCommand: 'eslint "./src/**/*.{js,jsx,ts,tsx}"'
      }
    })
  ]
})
```

**效果**：开发服务器启动时自动跑 ESLint，文件改动时重新检查，错误同时显示在终端和浏览器 Overlay 上。

**可选**：只想开发时检查、构建时跳过，加 `enableBuild: false`。


### 四、CI 流水线兜底

很多项目还会在 CI（如 GitHub Actions）里跑 `npm run lint`，作为合并前的强制门禁。

在项目根目录创建 .github/workflows/lint.yml，在 .github/workflows/ 里加一个 npm run lint 的 workflow，再在 GitHub 分支保护里把它的 check 设为必过，lint 失败就无法合并 PR。

Husky 可以被 `--no-verify` 绕过；CI 检查是不可绕过的最后保障。


### 五、两种自动化方案对比

| | Husky + lint-staged | vite-plugin-checker |
|---|---|---|
| **触发时机** | `git commit` 时 | `npm run dev` 期间持续检查 |
| **检查范围** | 仅暂存文件（快） | 项目源码（可配置） |
| **反馈位置** | 终端 | 终端 + 浏览器 Overlay |
| **核心作用** | 阻止有问题的代码进入仓库 | 开发时即时发现错误 |
| **适合场景** | 团队协作、CI 门禁 | 个人开发体验、快速反馈 |

两者互不冲突，可以同时用：`vite-plugin-checker` 负责开发时实时提醒，Husky 负责提交前最后一道防线，CI 负责不可绕过的兜底。


### 一句话总结

> 手动 `npm run lint` 是基础；**Husky + lint-staged** 解决“提交时自动拦截”；**vite-plugin-checker** 解决“开发时实时报错”；CI 里的 `npm run lint` 做最后兜底。四者构成完整的 ESLint 检查体系。

# 关于 react router

用户点击 <Link>
  ↓
History API 改 URL（不请求 HTML，只改地址栏，不触发浏览器向服务器请求新页面，所以页面不会刷新）。
  ↓
React Router 匹配组件，局部渲染
  ↓
组件用 fetch 请求 JSON API（只拿数据）
  ↓
拿到数据，setState，局部更新 DOM
  ↓
用户感觉就像原生 App 切换页面一样顺滑

一句话区分：
传统多页：改 URL → 找服务器要新 HTML → 整页重载。

SPA：改 URL（History API）→ JS 换组件 → 用 fetch 只拿数据 → 局部更新 DOM，从不重载页面。


## `<Outlet />`：子路由的显示位置

嵌套路由匹配后，父组件中的 `<Outlet />` 会被对应的子路由组件替换。它本身不是一条路由。

## `<Route index element={...} />`：父路径的默认子路由

index 路由表示父路由路径下没有子路径时的默认渲染，相当于"该路径的首页"。

在 `App.jsx` 中，它对应 `/app`——当 URL 正好是父路由 `/app` 时，显示 `CityList`。它没有自己的 `path`，不能和同级路由同时匹配。

## `<Route path="*" element={...} />`：兜底路由

`*` 匹配前面没有路由匹配到的路径。你这里的 `PageNotFound` 用来显示 404 页面，例如访问 `/something-unknown` 时显示它。

简单记：`index` 是默认子路由，`*` 是未匹配时的兜底，`Outlet` 是嵌套路由内容的插槽。

# 关于为 react 设置样式 

  Link 组件对于选中的链接不会加class类名，NavLink 组件会给选中的链接加class="active"类名，这里的 active 是 React Router 提供的普通全局类名，不会随着 CSS Modules 一起变成 _active_abc12。所以在使用 CSS Modules 时，由于直接在.module.css文件里写 .active 类名会加上随机ID，导致匹配不上 NavLink 生成的全局 active 类名，所以需要在外面套一个 :global(.active) 告诉编译器保留 .active 原始名称。如果不使用 CSS Modules，直接写全局 CSS index.css ，就不需要 :global()。

最优解：CSS modules

react 不关心你如何为应用程序设置样式，CSS 不应该是全局的，CSS 应该限定于单个组件的作用域

![alt text](ppt/设置CSS的几种方法.png)

CSS Modules 开箱即用，不需要安装任何东西，只需为每个组件创建一个外部CSS文件，文件名为 组件名.module.css

CSS Modules 编译后会给元素加上类名，类名格式为 外部文件定义的类名+随机ID

![alt text](image.png)

所以即使在全局组件中，拥有多个相同类名都不会重复，这两个类实际上都是独特的，使它们拥有不同的样式

## vite pblic目录和src/assets目录的区别

public：原样复制到最终输出目录，不经过打包、哈希、压缩，用绝对路径直接访问。

assets：经过 Vite 的构建处理（哈希、压缩、小文件内联），通过 import 引入，路径由打包器重写。