import {
  createMarkdownRenderer,
  disposeMdItInstance,
  defineLoader,
  mergeMarkdownLocales,
  type MarkdownRenderer,
} from "vitepress"

import deHelp from "../../common/locales/de/help.ts"
import enHelp from "../../common/locales/en/help.ts"
import frHelp from "../../common/locales/fr/help.ts"
import ruHelp from "../../common/locales/ru/help.ts"
import zhHelp from "../../common/locales/zh/help.ts"
import type { SupportedLanguage } from "../../types/language.ts"

type HelpMessages = typeof zhHelp

type HelpKeyPaths<T, Prefix extends string = ""> = {
  [K in keyof T & string]: T[K] extends string
    ? `${Prefix}${K}`
    : HelpKeyPaths<T[K], `${Prefix}${K}.`>
}[keyof T & string]

export type HelpKey = HelpKeyPaths<HelpMessages>

export type ChipDescriptionsData = Record<
  SupportedLanguage,
  Record<HelpKey, string>
>

const helpMessages = {
  de: deHelp,
  en: enHelp,
  fr: frHelp,
  ru: ruHelp,
  zh: zhHelp,
} satisfies Record<SupportedLanguage, HelpMessages>

interface VitePressConfig {
  srcDir: string
  markdown?: Parameters<typeof mergeMarkdownLocales>[0]
  site: {
    base: string
    locales?: Parameters<typeof mergeMarkdownLocales>[1]
  }
  logger?: Parameters<typeof createMarkdownRenderer>[3]
  publicDir?: Parameters<typeof createMarkdownRenderer>[4]
}

async function renderHelpEntries(
  md: MarkdownRenderer,
  value: unknown,
  prefix = "",
): Promise<[string, string][]> {
  if (typeof value === "string") {
    return [[prefix, await md.renderAsync(value)]]
  }
  if (typeof value !== "object" || value === null) {
    return []
  }

  const entries: [string, string][] = []
  for (const [key, child] of Object.entries(value)) {
    entries.push(
      ...(await renderHelpEntries(
        md,
        child,
        prefix ? `${prefix}.${key}` : key,
      )),
    )
  }
  return entries
}

export default defineLoader({
  async load() {
    const config = (
      globalThis as unknown as { VITEPRESS_CONFIG?: VitePressConfig }
    ).VITEPRESS_CONFIG
    if (!config) {
      throw new Error(
        "VitePress config is unavailable while loading chip descriptions.",
      )
    }

    const md = await createMarkdownRenderer(
      config.srcDir,
      mergeMarkdownLocales(config.markdown, config.site.locales),
      config.site.base,
      config.logger,
      config.publicDir,
    )

    const data = {} as ChipDescriptionsData
    try {
      for (const [locale, messages] of Object.entries(helpMessages) as [
        SupportedLanguage,
        HelpMessages,
      ][]) {
        data[locale] = Object.fromEntries(
          await renderHelpEntries(md, messages),
        ) as Record<HelpKey, string>
      }
    } finally {
      disposeMdItInstance()
    }
    return data
  },
})
