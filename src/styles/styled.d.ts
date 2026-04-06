import 'styled-components';

declare module 'styled-components' {
    export interface DefaultTheme {
        colors: {
            primary: string;
            secondary: string;
            accent: string;
            background: string;
            white: string;
            text: string;
            gray: string;
            success: string;
            border: string;
            light: string;
            card?: string;
            input?: string;
        };
        fonts: {
            body: string;
        };
        radius: string;
        shadow: string;
        isDark: boolean;
    }
}
