<script setup>
</script>

<template>
  <div id="app">
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="nav-container">
        <!-- 左侧logo -->
        <div class="nav-logo-left">
          <img src="/img/湖北大学.png" alt="湖北大学" class="nav-logo">
        </div>
        
        <!-- 中间导航链接 -->
        <ul class="nav-menu">
          <li class="nav-item">
            <router-link to="/" class="nav-link">首页</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/departments" class="nav-link">部门介绍</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/activities" class="nav-link">活动展示</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/service-center" class="nav-link">服务中心</router-link>
          </li>
        </ul>
        
        <!-- 右侧logo -->
        <div class="nav-logo-right">
          <img src="/img/湖北大学学生会.png" alt="湖北大学学生会" class="nav-logo">
        </div>
      </div>
    </nav>
    
    <!-- 路由出口 -->
    <main class="main-content">
      <router-view />
    </main>
    
    <!-- 页脚 -->
    <footer class="footer">
      <p>湖北大学校学生会 • 服务他人、锻炼自我、努力成才</p>
    </footer>
    
    <!-- 回到顶部按钮 -->
    <el-backtop :visibility-height="300" :right="40" :bottom="40">
      <div style="width: 100%; height: 100%; border-radius: 50%; background-color: #1a5276; color: white; display: flex; align-items: center; justify-content: center;">
        <el-icon><ArrowUp /></el-icon>
      </div>
    </el-backtop>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  color: #333;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.navbar {
  background-color: #006633;
  color: white;
  padding: 0.8rem 0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-container {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-logo-left,
.nav-logo-right {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 0 1rem;
}

.nav-logo-right {
  justify-content: flex-end;
}

.nav-logo {
  height: 60px;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.nav-logo:hover {
  transform: scale(1.05);
}

.nav-menu {
  flex: 2;
  display: flex;
  list-style: none;
  justify-content: center;
  margin: 0;
  padding: 0;
  gap: 2.5rem;
}

.nav-item {
  position: relative;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-size: 1.15rem;
  font-weight: 500;
  padding: 0.5rem 0;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #fff;
  transition: width 0.3s ease;
}

.nav-link:hover {
  color: #fff;
}

.nav-link:hover::after {
  width: 100%;
}

.main-content {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  width: 100%;
}

.footer {
  background-color: #f8f9fa;
  text-align: center;
  padding: 1rem 0;
  margin-top: auto;
  border-top: 1px solid #e9ecef;
}
</style>
