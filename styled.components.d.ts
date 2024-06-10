import 'styled-components';
import { type ThemeType } from './src/styles/theme';

declare module 'styled-components' {
  export interface IDefaultTheme extends ThemeType {}
}
