import chips from "./fr/chips"
import help from "./fr/help"
import news from "./fr/news"
import os from "./fr/os"

function formatFrOrdinal(n: number, gender?: string): string {
  // French ordinals: 1er/1re for n=1 (m/f), otherwise n + "e"
  if (n === 1) {
    return gender === "m" ? "1er" : "1re"
  }
  return n + "e"
}

export default {
  comma: ", ",
  // Index.vue
  beginnerResources: "Ressources pour débutants",
  introToLoongson: "Découvrez Loongson",
  usageGuides: "Foire aux questions et guides",
  devGuides: "Guide du développeur",
  supportMaterials: "Documents d'accompagnement",
  contact: "Contact",
  chipsData: "Base de données des puces",
  documentation: "Documents",
  operatingSystems: "Systèmes d'exploitation",
  productSpecs: "Base de données des produits",
  prodectSpecsHint: "Micrologiciel",
  compatibilityDb: "Base de données de compatibilité",
  communityResources: "Ressources communautaires",
  biweeklyMeeting: "LoongArch Biweekly", // deliberately in English for consistent branding in non-ZH locales
  jobsAndBounties: "Stages et bourses",
  devBoardProgram: "Programme pour développeurs",
  communityForum: "Community BBS",
  areWeLoongYet: "Are We Loong Yet?",
  loongsonOfficial: "Sites officiels",
  loongsonTech: "Loongson Home",
  loongsonEco: "LoongEco",
  loongApps: "LoongApps",

  // ChildFooter.vue
  language: "Langue",
  siteSource: "Code source",
  reportIssue: "Commentaires",
  aboutCommunity: "À propos",
  copyright: "Droits d'auteur",
  communityName: "Communauté des amateurs de Loongson",

  // ChildHeader.vue
  goBack: "Retour",

  // CardGroup.vue (about page)
  // Please keep the list sorted alphabetically by key for easier maintenance
  aboutBilibiliName: "Bilibili",
  aboutBilibiliDescription:
    "Abonnez-vous pour des vidéos d'événements et plus encore",
  aboutDiscordName: "Serveur Discord",
  aboutDiscordDescription: "Discutez de la GGWP de LoongArch !",
  aboutGithubName: "GitHub",
  aboutGithubDescription: "Projets communautaires et discussions",
  aboutMatrixName: "Matrix",
  aboutMatrixDescription: "Venez discuter avec nous !",
  aboutQQName: "QQ",
  aboutQQDescription: "Discutez avec nous !",
  aboutTelegramName: "Telegram",
  aboutTelegramDescription: ".-.. .- -.... ....-", // "LA64" in Morse code
  aboutVKName: "VK",
  aboutVKDescription: "На связи!", // deliberately in Russian for all locales
  aboutWechatName: "WeChat",
  aboutWechatDescription: "Discutez avec nous !",
  aboutYoutubeName: "YouTube",
  aboutYoutubeDescription: "Miroir international de notre contenu Bilibili ?",

  // Device/Detail.vue
  deviceTabSpec: "Caractéristiques techniques",
  deviceTabKnownIssues: "Problèmes connus",
  deviceTabImage: "Images",
  deviceTabDownload: "Téléchargements",
  deviceDownloadVersion: "Version: {version}",
  deviceDownloadChangelog: "Journal des modifications",
  deviceDownloadDebugVersion: " (débogage)",
  deviceDownloadPreview: "Aperçu",
  deviceDownloadButton: "Télécharger",
  resourceVisitWebsite: "Visiter",
  resourceDescription: "Description",
  downloadTypeUefiFirmware: "Micrologiciel UEFI",
  downloadTypeDatasheet: "Fiche technique",
  downloadTypeReferenceManual: "Manuel de référence",
  downloadTypeUserManual: "Manuel d'utilisation",
  downloadTypeBoardManual: "Manuel de la carte",
  downloadTypeSchematicDiagram: "Schéma",
  downloadTypeSdk: "Kit de développement logiciel (SDK)",

  // documents/DocumentsIndex.vue
  documentationUnofficialReferenceManual:
    "Manuel de référence non officiel de LoongArch",
  documentationUnofficialMipsReferenceManual:
    "Manuel de référence non officiel de MIPS",
  documentationSystemArchitecture:
    "Spécification de l’architecture système unifiée des processeurs Loongson",
  documentationReferenceManual: "Manuel de référence de LoongArch",
  documentationSoftwareSpecifications:
    "Spécifications logicielles de LoongArch",
  documentationChipUserManuals: "Manuels d’utilisation des puces Loongson",
  documentationChipDatasheets: "Fiches techniques des puces Loongson",

  // events/EventAnnouncement*.vue
  // zhBiweekly names the Chinese session; intlBiweekly names the international session.
  zhBiweeklyEventTitle: ({
    named,
  }: {
    named: (name: string) => unknown
  }): string => {
    const n = named("n") as number
    return `LoongArch Biweekly (session chinoise) #${n}`
  },
  intlBiweeklyEventTitle: ({
    named,
  }: {
    named: (name: string) => unknown
  }): string => {
    const n = named("n") as number
    return `LoongArch Biweekly (session internationale) #${n}`
  },
  zhBiweeklyAnnouncementHeader: ({
    named,
  }: {
    named: (name: string) => unknown
  }): string => {
    const n = named("n") as number
    return `Annonce de la ${formatFrOrdinal(n, "f")} réunion « LoongArch Biweekly (session chinoise) »`
  },
  zhBiweeklyArchiveHeader: ({
    named,
  }: {
    named: (name: string) => unknown
  }): string => {
    const n = named("n") as number
    return `Archives de la ${formatFrOrdinal(n, "f")} réunion « LoongArch Biweekly (session chinoise) »`
  },
  intlBiweeklyAnnouncementHeader: ({
    named,
  }: {
    named: (name: string) => unknown
  }): string => {
    const n = named("n") as number
    return `Annonce de la ${formatFrOrdinal(n, "f")} réunion « LoongArch Biweekly (session internationale) »`
  },
  intlBiweeklyArchiveHeader: ({
    named,
  }: {
    named: (name: string) => unknown
  }): string => {
    const n = named("n") as number
    return `Archives de la ${formatFrOrdinal(n, "f")} réunion « LoongArch Biweekly (session internationale) »`
  },
  biweeklyTime: "Horaire : ",
  zhBiweeklyExpectedDurationNotice: " (la réunion devrait durer une heure)",
  intlBiweeklyExpectedDurationNotice: " (la réunion devrait durer une heure)",
  zhBiweeklyWemeetLink: "Lien de la réunion",
  wemeetNumber: "ID de réunion : {number}",
  biweeklySlideLink: "Diapositives du Biweekly",
  biweeklySlideLinkTBU: "Diapositives du Biweekly (à téléverser)",
  biweeklyLiveLink: "Lien du direct",
  intlBiweeklyParticipationNotice:
    "Participez à la réunion ou suivez-la avec les documents partagés :",
  zhBiweeklyNotice:
    "Les diapositives du Biweekly peuvent être modifiées {cutoff-notice}. Les personnes qui souhaitent intervenir ou poser des questions pendant le Biweekly doivent terminer leurs modifications avant cette échéance (si vous avez besoin de droits de modification, veuillez les demander via Kingsoft Docs).",
  zhBiweeklyCutoffNotice: "jusqu'au début de la réunion",
  biweeklyArchivalNotice:
    "La réunion est terminée, mais vous pouvez toujours consulter les ressources de l'événement :",
  bilibiliLiveArchiveLink: "Rediffusion Bilibili",
  googleSlidesLink: "Google Slides",
  zoomMeetingLink: "Réunion Zoom",
  zoomChatLink: "Discussion Zoom",
  zoomChatArchiveLink: "Archive de la discussion Zoom",
  youtubeArchiveLink: "Rediffusion YouTube",
  vkVideoArchiveLink: "Rediffusion VK Video",
  eventResourceUnavailable: "{label} (à annoncer)",
  eventResourceWip: "{label} (en cours)",

  // events/EventCalendar.vue
  today: "Aujourd'hui",

  // events/TZAwareDateTimeList.vue
  yourTimezone: "Votre fuseau horaire",

  // sdk/Detail.vue
  gnuInstall: "Chaîne d'outils GNU",
  llvmInstall: "Chaîne d'outils LLVM",
  rustInstall: "Rust",
  nodejsInstall: "Node.js",
  golangInstall: "Go",
  pythonInstall: "Python",
  dotnetInstall: ".NET",
  javaInstall: "Java",
  kernelInstall: "Noyau Linux",
  dockerInstall: "Docker",
  cirunnerInstall: "Exécuteurs CI",

  // Utilities
  ordinalNumber: ({ named }: { named: (name: string) => unknown }): string => {
    const n = named("n") as number
    if (n === undefined || n === null) return ""
    return formatFrOrdinal(n)
  },

  chips,
  help,
  news,
  os,
}
