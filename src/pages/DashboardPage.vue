<script setup lang="ts">
  import { computed, onMounted } from 'vue'
  import { useProjects } from '@/composables/useProjects'
  import { useTasks } from '@/composables/useTasks'
  import { useAuthStore } from '@/stores/auth.store'
  import StatCard from '@/components/dashboard/StatCard.vue'
  import ActivityFeed from '@/components/dashboard/ActivityFeed.vue'
  import ChartWidget from '@/components/dashboard/ChartWidget.vue'
  import BaseSpinner from '@/components/ui/BaseSpinner.vue'
  import { MOCK_ACTIVITIES } from '@/utils/mock-data'

  const authStore = useAuthStore()
  const { stats: projectStats, isLoading: projectsLoading, fetchProjects } = useProjects()
  const { stats: taskStats, isLoading: tasksLoading, fetchTasks } = useTasks()

  const isLoading = computed(() => projectsLoading.value || tasksLoading.value)

  const taskChartData = computed(() => [
    { label: 'To Do', value: taskStats.value.todo, color: '#94a3b8' },
    { label: 'In Progress', value: taskStats.value.inProgress, color: '#6366f1' },
    { label: 'In Review', value: taskStats.value.inReview, color: '#f59e0b' },
    { label: 'Done', value: taskStats.value.done, color: '#10b981' },
  ])

  onMounted(async () => {
    await Promise.all([fetchProjects(), fetchTasks()])
  })
</script>

<template>
  <div>
    <div class="mb-6">
      <h1 class="page-title">
        Good {{ new Date().getHours() < 12 ? 'morning' : 'afternoon' }},
        {{ authStore.user?.name.split(' ')[0] }} 👋
      </h1>
      <p class="text-sm text-slate-500 mt-1">Here's what's happening with your projects today.</p>
    </div>

    <div v-if="isLoading" class="flex justify-center py-20">
      <BaseSpinner size="lg" />
    </div>

    <template v-else>
      <!-- Stats -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Projects" :value="projectStats.total" color="#6366f1" />
        <StatCard
          label="Active Projects"
          :value="projectStats.active"
          color="#10b981"
          subtext="Currently running"
        />
        <StatCard label="Total Tasks" :value="taskStats.total" color="#f59e0b" />
        <StatCard
          label="Overdue Tasks"
          :value="taskStats.overdue"
          color="#ef4444"
          subtext="Need attention"
        />
      </div>

      <!-- Secondary stats -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="In Progress" :value="taskStats.inProgress" color="#8b5cf6" />
        <StatCard label="In Review" :value="taskStats.inReview" color="#f59e0b" />
        <StatCard label="Completed" :value="taskStats.done" color="#10b981" />
        <StatCard
          label="Est. Hours"
          :value="taskStats.totalEstimatedHours"
          color="#06b6d4"
          subtext="Total estimated"
        />
      </div>

      <!-- Charts + Activity -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-1">
          <ChartWidget title="Tasks by Status" :data="taskChartData" />
        </div>
        <div class="lg:col-span-2">
          <ActivityFeed :activities="MOCK_ACTIVITIES" />
        </div>
      </div>
    </template>
  </div>
</template>
