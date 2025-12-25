<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage, ElDialog } from 'element-plus';

// 服务中心数据
const services = [
  {
    id: 1,
    title: '学生权益维护',
    icon: '🛡️',
    description: '倾听学生诉求，维护学生合法权益，推动校园民主建设，营造和谐校园环境。',
    color: '#E8F4F8',
    items: [
      { name: '权益投诉渠道', description: '提供线上线下多种投诉方式' },
      { name: '权益问题解答', description: '解答学生常见权益问题' },
      { name: '权益保护宣传', description: '开展权益保护知识宣传活动' }
    ]
  },
  {
    id: 2,
    title: '校园文化活动',
    icon: '🎭',
    description: '组织丰富多彩的校园文化活动，提升学生综合素质，丰富校园文化生活。',
    color: '#F0F8F0',
    items: [
      { name: '文艺演出', description: '举办各类文艺晚会和演出活动' },
      { name: '体育竞赛', description: '组织各类体育比赛和健身活动' },
      { name: '学术交流', description: '开展学术讲座和交流活动' }
    ]
  },
  {
    id: 3,
    title: '师生桥梁沟通',
    icon: '📞',
    description: '搭建师生沟通平台，促进师生交流，推动教学相长，构建良好师生关系。',
    color: '#E8F4F8',
    items: [
      { name: '校长信箱', description: '向校长反映问题和建议' },
      { name: '师生座谈会', description: '定期举办师生交流座谈会' },
      { name: '教学反馈', description: '收集学生对教学的意见和建议' }
    ]
  },
  {
    id: 4,
    title: '志愿服务组织',
    icon: '🤲',
    description: '开展各类志愿服务活动，培养学生社会责任感，服务社会发展需求。',
    color: '#F0F8F0',
    items: [
      { name: '校园志愿服务', description: '校内各类志愿服务活动' },
      { name: '社区志愿服务', description: '走进社区开展服务活动' },
      { name: '公益活动', description: '参与各类公益项目和活动' }
    ]
  }
];

// 服务详情弹窗
const dialogVisible = ref(false);
const currentService = ref(null);

// 打开服务详情
const openServiceDetail = (service) => {
  currentService.value = service;
  dialogVisible.value = true;
};

// 关闭服务详情
const closeServiceDetail = () => {
  dialogVisible.value = false;
  setTimeout(() => {
    currentService.value = null;
  }, 300);
};

// 路由处理
const route = useRoute();
const router = useRouter();

// 组件挂载时检查是否有服务参数
onMounted(() => {
  if (route.query.service) {
    const serviceName = route.query.service;
    const service = services.find(s => s.title === serviceName);
    if (service) {
      // 延迟打开，确保页面加载完成
      setTimeout(() => {
        openServiceDetail(service);
      }, 500);
    } else {
      ElMessage.info('未找到对应的服务');
    }
  }
});
</script>

<template>
  <div class="service-center">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">服务中心</h1>
      <p class="page-subtitle">全心全意为学生服务，打造和谐校园生活</p>
    </div>

    <!-- 服务模块 -->
    <div class="services-container">
      <div 
        v-for="service in services" 
        :key="service.id" 
        class="service-card"
        :style="{ backgroundColor: service.color }"
      >
        <div class="service-header">
          <div class="service-icon">{{ service.icon }}</div>
          <h2 class="service-title">{{ service.title }}</h2>
        </div>
        <p class="service-description">{{ service.description }}</p>
        <div class="service-items">
          <div 
            v-for="(item, index) in service.items" 
            :key="index" 
            class="service-item"
          >
            <h3 class="service-item-title">{{ item.name }}</h3>
            <p class="service-item-description">{{ item.description }}</p>
          </div>
        </div>
        <el-button type="primary" plain class="service-button" @click="openServiceDetail(service)">了解更多</el-button>
      </div>
    </div>

    <!-- 联系我们 -->
    <div class="contact-section">
      <div class="contact-header">
        <h2 class="contact-title">联系我们</h2>
      </div>
      <div class="contact-content">
        <div class="contact-info">
          <p class="contact-text">如果您有任何问题或建议，欢迎随时联系我们</p>
          <p class="contact-detail">📧 邮箱：studentunion@hubu.edu.cn</p>
          <p class="contact-detail">📞 电话：027-88661111</p>
          <p class="contact-detail">📍 地址：湖北大学学生活动中心201室</p>
        </div>
        <div class="contact-image">
          <img src="/img/主席团.jpg" alt="学生会成员" class="contact-photo">
        </div>
      </div>
    </div>
    
    <!-- 服务详情弹窗 -->
    <ElDialog
      v-model="dialogVisible"
      :title="currentService ? currentService.title : ''"
      width="70%"
      :before-close="closeServiceDetail"
      custom-class="service-detail-dialog"
    >
      <div class="service-detail" v-if="currentService">
        <div class="service-detail-header">
          <div class="service-detail-icon">{{ currentService.icon }}</div>
          <h3 class="service-detail-title">{{ currentService.title }}</h3>
        </div>
        <p class="service-detail-description">{{ currentService.description }}</p>
        <div class="service-detail-items">
          <h4 class="service-detail-subtitle">服务内容</h4>
          <div 
            v-for="(item, index) in currentService.items" 
            :key="index" 
            class="service-detail-item"
          >
            <div class="service-detail-item-name">{{ item.name }}</div>
            <div class="service-detail-item-desc">{{ item.description }}</div>
          </div>
        </div>
      </div>
    </ElDialog>
  </div>
</template>

<style scoped>
.service-center {
  font-family: 'Microsoft YaHei', 'Source Han Sans SC', sans-serif;
}

/* 页面标题 */
.page-header {
  text-align: center;
  margin-bottom: 3rem;
  padding: 2rem 0;
  background-color: #fff;
  border-radius: 8px;
}

.page-title {
  font-size: 24px;
  font-weight: bold;
  color: #C42021;
  margin-bottom: 0.5rem;
}

.page-subtitle {
  font-size: 16px;
  color: #666666;
}

/* 服务模块容器 */
.services-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

/* 服务卡片 */
.service-card {
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.12);
}

/* 服务卡片头部 */
.service-header {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
}

.service-icon {
  font-size: 32px;
  margin-right: 1rem;
}

.service-title {
  font-size: 20px;
  font-weight: bold;
  color: #333333;
}

/* 服务描述 */
.service-description {
  font-size: 14px;
  color: #666666;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

/* 服务项目列表 */
.service-items {
  margin-bottom: 1.5rem;
}

.service-item {
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.service-item:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.service-item-title {
  font-size: 16px;
  font-weight: bold;
  color: #333333;
  margin-bottom: 0.3rem;
}

.service-item-description {
  font-size: 14px;
  color: #666666;
}

/* 服务按钮 */
.service-button {
  background-color: #C42021;
  border-color: #C42021;
  color: white;
  transition: all 0.3s ease;
}

.service-button:hover {
  background-color: #E8F4F8;
  border-color: #C42021;
  color: #C42021;
}

/* 联系我们部分 */
.contact-section {
  background-color: #fff;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.contact-header {
  text-align: center;
  margin-bottom: 2rem;
}

.contact-title {
  font-size: 20px;
  font-weight: bold;
  color: #333333;
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: center;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-text {
  font-size: 16px;
  color: #666666;
  margin-bottom: 1rem;
}

.contact-detail {
  font-size: 14px;
  color: #333333;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.contact-image {
  text-align: center;
}

.contact-photo {
  width: 100%;
  max-width: 400px;
  border-radius: 8px;
  object-fit: cover;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

/* 服务详情弹窗样式 */
.service-detail-dialog .el-dialog__body {
  padding: 2rem;
}

.service-detail {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.service-detail-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.service-detail-icon {
  font-size: 48px;
}

.service-detail-title {
  font-size: 28px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.service-detail-description {
  font-size: 16px;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.service-detail-subtitle {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  margin: 0 0 1rem 0;
}

.service-detail-items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.service-detail-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.5rem;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.service-detail-item-name {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.service-detail-item-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .services-container {
    grid-template-columns: 1fr;
  }
  
  .contact-content {
    grid-template-columns: 1fr;
  }
  
  .contact-image {
    order: -1;
  }
  
  .service-detail-dialog {
    width: 90% !important;
  }
  
  .service-detail-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>