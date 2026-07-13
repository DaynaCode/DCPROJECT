import * as en from '../data/en';
import * as fa from '../data/fa';

const DATASETS = { en, fa } as const;

export function useSiteData() {
  const { locale } = useI18n();
  const dataset = computed(() => DATASETS[locale.value as keyof typeof DATASETS] ?? DATASETS.en);

  return {
    services: computed(() => dataset.value.SERVICES),
    process: computed(() => dataset.value.PROCESS),
    team: computed(() => dataset.value.TEAM),
    timeline: computed(() => dataset.value.TIMELINE),
    projects: computed(() => dataset.value.PROJECTS),
  };
}
