import { BUTTON_VARIANT } from './ui.constants'

export type ButtonVariant = (typeof BUTTON_VARIANT)[keyof typeof BUTTON_VARIANT]
