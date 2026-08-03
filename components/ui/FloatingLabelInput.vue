<template>
  <div class="relative">
    <textarea
      v-if="as === 'textarea'"
      :id="id"
      v-model="modelValue"
      rows="4"
      placeholder=" "
      class="peer w-full rounded-lg border border-ink/15 bg-transparent px-4 pb-2 pt-6 font-grotesk text-sm text-ink outline-none transition-colors focus:border-clinical"
      :required="required"
    />
    <input
      v-else
      :id="id"
      :type="type"
      v-model="modelValue"
      placeholder=" "
      class="peer w-full rounded-lg border border-ink/15 bg-transparent px-4 pb-2 pt-6 font-grotesk text-sm text-ink outline-none transition-colors focus:border-clinical"
      :required="required"
    />
    <label
      :for="id"
      class="absolute left-4 top-4 origin-left font-grotesk text-sm text-ink/50 transition-all duration-200 ease-out peer-focus:top-2 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-wide peer-focus:text-clinical-500 peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-[11px]"
    >
      {{ label }}<span v-if="required" class="text-oxide-500"> *</span>
    </label>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  id: string
  label: string
  type?: string
  as?: 'input' | 'textarea'
  required?: boolean
}>()
const modelValue = defineModel<string>()
</script>
