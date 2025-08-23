import { defaultConfig } from "@tamagui/config/v4";
import { createTamagui } from "tamagui";


//fill gray coilor from 0 (darkest) to 11 (lightest) 11 is fff (white)
const colors = {
  gray11: 'hsl(0, 0%, 8.5%)',
  gray10: 'hsl(0, 0%, 11.0%)',
  gray9: 'hsl(0, 0%, 13.6%)',
  gray8: 'hsl(0, 0%, 15.8%)',
  gray7: 'hsl(0, 0%, 17.9%)',
  gray6: 'hsl(0, 0%, 20.5%)',
  gray5: 'hsl(0, 0%, 24.3%)',
  gray4: 'hsl(0, 0%, 31.2%)',
  gray3: 'hsl(0, 0%, 43.9%)',
  gray2: 'hsl(0, 0%, 49.4%)',
  gray1: 'hsl(0, 0%, 62.8%)',
  gray0: 'hsl(0, 0%, 93.0%)',
};

export const config = createTamagui({
  ...defaultConfig,
  themes: {
    ...defaultConfig.themes,
    light: {
      ...defaultConfig.themes.light,
      ...colors,
    },
    dark: {
      ...defaultConfig.themes.dark,
      ...colors,
    },
  },
  settings: {
    onlyAllowShorthands: false,
  },
});

export default config;

export type Conf = typeof config;

declare module "tamagui" {
  interface TamaguiCustomConfig extends Conf {}
}
