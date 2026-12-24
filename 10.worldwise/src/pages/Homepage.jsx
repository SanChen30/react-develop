// import { Link } from "react-router-dom"

function Homepage() {
  return (
    <div>
      <h1>WorldWise</h1>

      {/* 不能实现单页应用的页面跳转不重新加载页面 */}
      {/* 我们想要无缝的从一个页面移动到另一个页面，仅仅通过替换我们页面的DOM内容 */}
      {/* <a href='/pricing'>Pricing</a> */}

      {/* <Link to='/pricing'>Pricing</Link> */}

      
    </div>
  )
}

export default Homepage
