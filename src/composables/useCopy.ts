import { toast } from 'vue-sonner'

export async function copyText(text: string, message = `Copiado: ${text}`) {
  try {
    await navigator.clipboard.writeText(text)
    toast(message)
  } catch {
    toast.error('El navegador no ha permitido copiar')
  }
}
