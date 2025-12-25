<template>
  <div class="admin-activity">
    <div class="container">
      <h1 class="page-title">活动管理</h1>
      <div class="admin-card">
        <h2>添加新活动</h2>
        <el-form :model="newActivity" label-width="120px" class="activity-form">
          <el-form-item label="活动标题">
            <el-input v-model="newActivity.title" placeholder="请输入活动标题" />
          </el-form-item>
          <el-form-item label="活动日期">
            <el-input v-model="newActivity.date" placeholder="请输入活动日期 (YYYY-MM-DD)" />
          </el-form-item>
          <el-form-item label="活动地点">
            <el-input v-model="newActivity.location" placeholder="请输入活动地点" />
          </el-form-item>
          <el-form-item label="活动图片">
            <el-input v-model="newActivity.image" placeholder="请输入图片URL或表情符号" />
          </el-form-item>
          <el-form-item label="活动描述">
            <el-input
              v-model="newActivity.description"
              type="textarea"
              :rows="4"
              placeholder="请输入活动描述"
            />
          </el-form-item>
          <el-form-item label="组织部门">
            <el-input v-model="newActivity.organizer" placeholder="请输入组织部门" />
          </el-form-item>
          <el-form-item label="负责人">
            <el-input v-model="newActivity.personInCharge" placeholder="请输入负责人姓名" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="addActivity">添加活动</el-button>
            <el-button @click="resetForm">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="admin-card mt-4">
        <h2>现有活动列表</h2>
        <el-table :data="activities" style="width: 100%">
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="title" label="标题" width="200" />
          <el-table-column prop="date" label="日期" />
          <el-table-column prop="organizer" label="部门" />
          <el-table-column prop="personInCharge" label="负责人" />
          <el-table-column label="操作" width="150">
            <template #default="scope">
              <el-button type="primary" size="small" @click="editActivity(scope.row)">编辑</el-button>
              <el-button type="danger" size="small" @click="deleteActivity(scope.row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';

export default {
  name: 'AdminActivity',
  setup() {
    const activities = ref([]);
    const newActivity = reactive({
      title: '',
      date: '',
      location: '',
      image: '',
      description: '',
      organizer: '',
      personInCharge: ''
    });

    // 获取现有活动
    const fetchActivities = async () => {
      try {
        const response = await fetch('/data/activities.json');
        const data = await response.json();
        activities.value = data;
      } catch (error) {
        console.error('Error fetching activities:', error);
      }
    };

    // 添加活动
    const addActivity = async () => {
      // 验证表单
      if (!newActivity.title || !newActivity.date || !newActivity.location) {
        ElMessage.warning('请填写必填字段');
        return;
      }

      // 创建新活动对象
      const newId = activities.value.length > 0 ? Math.max(...activities.value.map(a => a.id)) + 1 : 1;
      const activityToAdd = {
        id: newId,
        ...newActivity
      };

      // 更新本地数据
      activities.value.push(activityToAdd);

      // 保存到JSON文件（前端模拟，实际项目需要后端接口）
      try {
        // 这里仅在前端更新，实际项目需要后端API
        ElMessage.success('活动添加成功');
        resetForm();
      } catch (error) {
        console.error('Error adding activity:', error);
        ElMessage.error('活动添加失败');
      }
    };

    // 重置表单
    const resetForm = () => {
      Object.assign(newActivity, {
        title: '',
        date: '',
        location: '',
        image: '',
        description: '',
        organizer: '',
        personInCharge: ''
      });
    };

    // 编辑活动
    const editActivity = (activity) => {
      // 这里可以实现编辑功能，例如弹窗编辑
      ElMessage.info('编辑功能开发中');
    };

    // 删除活动
    const deleteActivity = (id) => {
      // 更新本地数据
      activities.value = activities.value.filter(a => a.id !== id);
      ElMessage.success('活动删除成功');
    };

    // 初始化数据
    fetchActivities();

    return {
      activities,
      newActivity,
      addActivity,
      resetForm,
      editActivity,
      deleteActivity
    };
  }
};
</script>

<style scoped>
.admin-activity {
  padding: 20px 0;
  background-color: #f5f7fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.page-title {
  color: #C42021;
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 30px;
  text-align: center;
}

.admin-card {
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.admin-card h2 {
  color: #333333;
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 20px;
  border-bottom: 2px solid #C42021;
  padding-bottom: 10px;
}

.activity-form {
  max-width: 800px;
}

.mt-4 {
  margin-top: 20px;
}
</style>