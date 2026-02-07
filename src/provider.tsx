import { VerbaProvider as ReactVerbaProvider, type VerbaProviderProps as ReactVerbaProviderProps } from '@verbadev/react'
import { detectNativeLocale } from './locale-detector'

export type VerbaProviderProps = Omit<ReactVerbaProviderProps, 'localeDetector'>

export function VerbaProvider(props: VerbaProviderProps) {
  return <ReactVerbaProvider {...props} localeDetector={detectNativeLocale} />
}
