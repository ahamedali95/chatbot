interface ImportMetaEnv {
    readonly VITE_API_URL: string;
    readonly VITE_API_KEY: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
    'process.env': {
        APP_VERSION: string;
        APP_ENV: string;
    };
}

declare module '*.module.css' {
    const classes: {
        [key: string]: string;
    };
    export default classes;
}