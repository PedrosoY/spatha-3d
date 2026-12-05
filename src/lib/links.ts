import { contato } from '../data/contato'

export function linkWhatsApp(mensagem?: string): string {
  const base = `https://wa.me/${contato.whatsapp}`
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base
}

export const linkInstagram = `https://www.instagram.com/${contato.instagram}/`

export function urlModelo(arquivo: string): string {
  return `${import.meta.env.BASE_URL}models/${arquivo}`
}

export function formatarPreco(preco?: number): string {
  if (preco == null) return 'Sob consulta'
  return preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
