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
  $$typeof: Symbol(react.element)
    -$$typeof：是 React 已实现的安全特性，为了保护我们免受跨站脚本攻击
    -symbol 是 JavaScript 原始类型之一，它不能通过 JSON 传输，换句话说，像这样的 symbol 不可能来自 API 调用，如果某个黑客试图从哪个 API 发送给我们一个假的 react element，那么 React 就不会把这个 typeof 看作一个 symbol，再次，因为 symbol 不能通过 JSON 传输，因此 React 就不会把那个假的 react element 包含进 DOM，从而保护我们免受攻击。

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

惰性求值：useState的初始值可以是一个函数，函数只在组件首次渲染时执行一次，返回值作为初始值，后续更新不会重新计算初始值
    - 这个函数必须是纯函数，没有副作用
    - 这个函数应当不需要任何参数就能工作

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