<script setup lang="ts"></script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-primary-950 to-slate-900 flex items-center justify-center p-4"
  >
    <!-- Background grid pattern -->
    <div
      class="absolute inset-0 opacity-10"
      style="
        background-image: radial-gradient(
          circle at 1px 1px,
          rgba(255, 255, 255, 0.15) 1px,
          transparent 0
        );
        background-size: 32px 32px;
      "
    />

    <!-- Card -->
    <div class="relative w-full max-w-md z-10">
      <!-- Brand mark -->
      <div class="flex items-center gap-3 justify-center mb-8">
        <div
          class="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center shadow-lg shadow-primary-500/30"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 5h14M3 10h9M3 15h6"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
            />
            <circle cx="16" cy="13" r="3" fill="white" />
            <path
              d="M14.8 13l.8.8 1.6-1.6"
              stroke="#4f46e5"
              stroke-width="1.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <span class="text-xl font-semibold text-white tracking-tight">TaskFlow</span>
      </div>

      <slot />
    </div>
  </div>
</template>
