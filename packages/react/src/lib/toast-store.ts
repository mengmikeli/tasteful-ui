export type ToastVariant = "default" | "error" | "success"

export type ToastAction = {
  label: string
  onClick: () => void
}

export type ToastOptions = {
  variant?: ToastVariant
  duration?: number
  action?: ToastAction
  id?: string
}

export type ToastRecord = {
  id: string
  message: string
  variant: ToastVariant
  duration: number
  action?: ToastAction
  createdAt: number
}

type Listener = () => void

const DEFAULT_DURATION = 4000
const ERROR_EXTRA = 1600

let toasts: ToastRecord[] = []
const listeners = new Set<Listener>()
let seq = 0

function emit() {
  for (const listener of listeners) listener()
}

export function subscribeToasts(listener: Listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getToasts() {
  return toasts
}

export function dismissToast(id: string) {
  toasts = toasts.filter((item) => item.id !== id)
  emit()
}

export function clearToasts() {
  toasts = []
  emit()
}

export function toast(message: string, options: ToastOptions = {}) {
  const variant = options.variant ?? "default"
  const duration =
    options.duration ??
    DEFAULT_DURATION + (variant === "error" ? ERROR_EXTRA : 0)
  const id = options.id ?? `tasteful-toast-${++seq}`
  const record: ToastRecord = {
    id,
    message,
    variant,
    duration,
    action: options.action,
    createdAt: Date.now(),
  }
  toasts = [...toasts.filter((item) => item.id !== id), record]
  emit()
  return id
}

toast.dismiss = dismissToast
toast.clear = clearToasts
