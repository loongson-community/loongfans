<template>
  <sup v-if="footnote" class="footnote-ref chip-footnote">
    <a :href="footnote.href">[{{ footnote.number }}]</a>
    <a :id="footnote.anchorId" class="footnote-anchor"></a>
  </sup>
</template>

<script setup lang="ts">
import { computed } from "vue"

const props = defineProps<{
  path: string
  footnotes?: (string | string[])[]
}>()

type FootnoteRef = {
  number: number
  href: string
  anchorId: string
}

// 字段路径按 footnotes 数组顺序对应片段文件中的脚注条目，
// 同一项内的字段路径数组共用同一个脚注
const footnote = computed<FootnoteRef | null>(() => {
  const footnotes = props.footnotes
  if (!footnotes) return null
  const index = footnotes.findIndex((entry) =>
    Array.isArray(entry) ? entry.includes(props.path) : entry === props.path,
  )
  if (index < 0) return null

  const entry = footnotes[index]
  const subId = Array.isArray(entry) ? entry.indexOf(props.path) : 0
  const number = index + 1
  const subIdSuffix = subId > 0 ? `:${subId}` : ""
  return {
    number,
    href: `#footnote${number}`,
    anchorId: `footnote-ref${number}${subIdSuffix}`,
  }
})
</script>

<style lang="css" scoped>
.chip-footnote {
  margin-left: 2px;
  font-size: 0.75em;
  line-height: 1;
  vertical-align: super;
}

.chip-footnote a {
  color: #e60013;
  font-weight: 600;
  text-decoration: none;
}

.chip-footnote a:hover {
  text-decoration: underline;
}
</style>
