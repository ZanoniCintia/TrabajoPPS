import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'PruebaApp',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: '#CFEFFC',  // celeste claro
      androidScaleType: 'CENTER_CROP',
      showSpinner: false
    }
  }

};

export default config;
