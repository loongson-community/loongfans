<template>
  <!-- This "component" is never used directly -->
  <div></div>
</template>

<script lang="ts">
import { defineComponent, h } from "vue"
import { useData } from "vitepress"
import type {
  ChipDescriptionsData,
  HelpKey,
} from "@src/node/data-loaders/chipDescriptions.data"
// @ts-expect-error 'data' export is handled by VitePress
import { data as helpData } from "@src/node/data-loaders/chipDescriptions.data"
import type { SupportedLanguage } from "@src/types/language"

// The components are dynamically referenced by ChipTables, hence the apparent
// multi-component architecture. Without re-architecturing of the ChipTables
// component, the lint simply cannot be fixed.
/* eslint-disable vue/one-component-per-file */

// silence build error complaining about not exporting "default"
export default defineComponent({})

const descriptions = helpData as ChipDescriptionsData

const createHelpComponent = (key: HelpKey) =>
  defineComponent({
    setup() {
      const { localeIndex } = useData()
      return () => {
        const messages =
          descriptions[localeIndex.value as SupportedLanguage] ??
          descriptions.zh
        return h("div", {
          class: "chip-help",
          innerHTML: messages[key] ?? "",
        })
      }
    },
  })

// Basic
export const basic_series = createHelpComponent("basic.series")
export const basic_market = createHelpComponent("basic.market")

// CPU
export const cpu_voltage = createHelpComponent("cpu.voltage")
export const cpu_tpc = createHelpComponent("cpu.tpc")
export const cpu_tdp = createHelpComponent("cpu.tdp")

// Memory
export const memory_ecc = createHelpComponent("memory.ecc")

// Expansion
export const exp_io_name = createHelpComponent("exp.io_name")
export const exp_io_rev = createHelpComponent("exp.io_rev")
export const exp_d2d_name = createHelpComponent("exp.d2d_name")

// Package
export const package_temperature = createHelpComponent("package.temperature")
export const package_t_case = createHelpComponent("package.t_case")
export const package_t_junction = createHelpComponent("package.t_junction")

// Power
export const power_clock_gating = createHelpComponent("power.clock_gating")
export const power_frequency_scaling = createHelpComponent(
  "power.frequency_scaling",
)
export const power_voltage_scaling = createHelpComponent(
  "power.voltage_scaling",
)

// Technologies
export const tech_isa = createHelpComponent("tech.isa.info")
export const tech_isa_extensions = createHelpComponent("tech.isa.extensions")
export const tech_isa_LBT = createHelpComponent("tech.isa.LBT")
export const tech_isa_LVZ = createHelpComponent("tech.isa.LVZ")
export const tech_isa_LSX = createHelpComponent("tech.isa.LSX")
export const tech_isa_LASX = createHelpComponent("tech.isa.LASX")
</script>

<style>
.chip-help {
  line-height: 1.6;
}

.chip-help > :first-child {
  margin-top: 0;
}

.chip-help > :last-child {
  margin-bottom: 0;
}

.chip-help p {
  margin: 0.75em 0;
}

.chip-help a {
  color: #e60013;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.chip-help a:hover {
  opacity: 0.8;
}
</style>
