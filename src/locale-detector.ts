/**
 * Detect the device locale using available React Native localization libraries.
 *
 * Detection chain:
 * 1. expo-localization (Expo projects)
 * 2. react-native-localize (bare RN projects)
 * 3. React Native NativeModules fallback
 * 4. null (JS SDK falls back to 'en')
 */
export function detectNativeLocale(): string | null {
  // 1. Try expo-localization
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const expoLocalization = require('expo-localization')
    const locales = expoLocalization.getLocales?.()
    if (locales?.[0]?.languageTag) {
      return locales[0].languageTag
    }
  } catch {
    // expo-localization not available
  }

  // 2. Try react-native-localize
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const rnLocalize = require('react-native-localize')
    const locales = rnLocalize.getLocales?.()
    if (locales?.[0]?.languageTag) {
      return locales[0].languageTag
    }
  } catch {
    // react-native-localize not available
  }

  // 3. Try React Native NativeModules
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { NativeModules, Platform } = require('react-native')

    if (Platform.OS === 'ios') {
      const settings = NativeModules.SettingsManager?.settings
      const languages = settings?.AppleLanguages
      if (languages?.[0]) {
        return languages[0]
      }
    }

    if (Platform.OS === 'android') {
      const locale = NativeModules.I18nManager?.localeIdentifier
      if (locale) {
        // Android returns 'en_US', convert to 'en-US'
        return locale.replace('_', '-')
      }
    }
  } catch {
    // NativeModules not available
  }

  // 4. Fallback
  return null
}
