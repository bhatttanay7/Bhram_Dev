import Swal from 'sweetalert2'
import { toast } from 'sonner'

export { toast }

const baseSwal = Swal.mixin({
  customClass: {
    popup: 'bhram-swal-popup',
    title: 'bhram-swal-title',
    htmlContainer: 'bhram-swal-text',
    confirmButton: 'bhram-swal-confirm',
    cancelButton: 'bhram-swal-cancel',
    denyButton: 'bhram-swal-deny',
    actions: 'bhram-swal-actions',
  },
  buttonsStyling: false,
  reverseButtons: false,
  backdrop: 'rgba(4, 6, 11, 0.72)',
})

export async function confirmSignOut() {
  const result = await baseSwal.fire({
    icon: 'question',
    title: 'Sign out?',
    text: 'Are you sure you want to sign out of Bhram Dev?',
    showCancelButton: true,
    confirmButtonText: 'Yes, sign out',
    cancelButtonText: 'Stay signed in',
  })
  return result.isConfirmed
}

export async function confirmDeleteNotification() {
  const result = await baseSwal.fire({
    icon: 'warning',
    title: 'Delete notification?',
    text: 'This notification will be removed permanently.',
    showCancelButton: true,
    confirmButtonText: 'Delete',
    cancelButtonText: 'Cancel',
    customClass: {
      popup: 'bhram-swal-popup',
      title: 'bhram-swal-title',
      htmlContainer: 'bhram-swal-text',
      confirmButton: 'bhram-swal-danger',
      cancelButton: 'bhram-swal-cancel',
      actions: 'bhram-swal-actions',
    },
  })
  return result.isConfirmed
}

export async function confirmClearNotifications(scopeLabel) {
  const result = await baseSwal.fire({
    icon: 'warning',
    title: `Clear ${scopeLabel}?`,
    text: 'All notifications in this view will be permanently removed.',
    showCancelButton: true,
    confirmButtonText: 'Clear all',
    cancelButtonText: 'Cancel',
    customClass: {
      popup: 'bhram-swal-popup',
      title: 'bhram-swal-title',
      htmlContainer: 'bhram-swal-text',
      confirmButton: 'bhram-swal-danger',
      cancelButton: 'bhram-swal-cancel',
      actions: 'bhram-swal-actions',
    },
  })
  return result.isConfirmed
}

/**
 * Prompts users who tick the T&C checkbox and submit without viewing the terms.
 * Returns 'send' | 'view' | 'dismiss'.
 */
export async function confirmOrderTerms() {
  const result = await baseSwal.fire({
    icon: 'info',
    title: 'Before you send your request',
    text: 'We value your time, but understanding our Terms & Conditions is equally important. We strongly encourage you to review them carefully before proceeding.',
    showCancelButton: true,
    confirmButtonText: 'Send Request',
    cancelButtonText: 'View Terms & Conditions',
    allowOutsideClick: true,
  })
  if (result.isConfirmed) return 'send'
  if (result.dismiss === Swal.DismissReason.cancel) return 'view'
  return 'dismiss'
}

/**
 * Displays the live-site loading notice with a single Visit Website action.
 */
export async function confirmVisitWebsite(projectTitle, liveUrl) {
  const result = await baseSwal.fire({
    icon: 'info',
    title: `Opening ${projectTitle}`,
    text: 'If you experience any issues while loading or accessing the website, please try refreshing the page a few times. This may help resolve temporary loading issues.',
    showCancelButton: false,
    showCloseButton: true,
    confirmButtonText: 'Visit Website',
  })
  if (result.isConfirmed && liveUrl) {
    window.open(liveUrl, '_blank', 'noopener,noreferrer')
  }
}

export async function confirmDeleteSocialLink(platform) {
  const result = await baseSwal.fire({
    icon: 'warning',
    title: `Remove ${platform}?`,
    text: 'This social account link will be removed from the database and footer.',
    showCancelButton: true,
    confirmButtonText: 'Delete',
    cancelButtonText: 'Cancel',
    customClass: {
      popup: 'bhram-swal-popup',
      title: 'bhram-swal-title',
      htmlContainer: 'bhram-swal-text',
      confirmButton: 'bhram-swal-danger',
      cancelButton: 'bhram-swal-cancel',
      actions: 'bhram-swal-actions',
    },
  })
  return result.isConfirmed
}

export async function confirmDeleteMessage() {
  const result = await baseSwal.fire({
    icon: 'warning',
    title: 'Delete contact message?',
    text: 'This message will be permanently deleted from the inbox.',
    showCancelButton: true,
    confirmButtonText: 'Delete',
    cancelButtonText: 'Cancel',
    customClass: {
      popup: 'bhram-swal-popup',
      title: 'bhram-swal-title',
      htmlContainer: 'bhram-swal-text',
      confirmButton: 'bhram-swal-danger',
      cancelButton: 'bhram-swal-cancel',
      actions: 'bhram-swal-actions',
    },
  })
  return result.isConfirmed
}

export async function confirmClearMessages() {
  const result = await baseSwal.fire({
    icon: 'warning',
    title: 'Clear all contact messages?',
    text: 'Every message in the Contact Messages inbox will be permanently deleted.',
    showCancelButton: true,
    confirmButtonText: 'Clear all',
    cancelButtonText: 'Cancel',
    customClass: {
      popup: 'bhram-swal-popup',
      title: 'bhram-swal-title',
      htmlContainer: 'bhram-swal-text',
      confirmButton: 'bhram-swal-danger',
      cancelButton: 'bhram-swal-cancel',
      actions: 'bhram-swal-actions',
    },
  })
  return result.isConfirmed
}

export async function confirmMarkOrderCompleted(title) {
  const result = await baseSwal.fire({
    icon: 'question',
    title: 'Mark order as completed?',
    text: `"${title}" will move to Completed Orders and the client's conversation will be removed from active Client Chat.`,
    showCancelButton: true,
    confirmButtonText: 'Mark as Completed',
    cancelButtonText: 'Cancel',
  })
  return result.isConfirmed
}

export async function confirmClearOrderChat(clientName) {
  const result = await baseSwal.fire({
    icon: 'warning',
    title: 'Clear chat history?',
    text: `All chat messages with ${clientName} will be permanently deleted.`,
    showCancelButton: true,
    confirmButtonText: 'Clear chat',
    cancelButtonText: 'Cancel',
    customClass: {
      popup: 'bhram-swal-popup',
      title: 'bhram-swal-title',
      htmlContainer: 'bhram-swal-text',
      confirmButton: 'bhram-swal-danger',
      cancelButton: 'bhram-swal-cancel',
      actions: 'bhram-swal-actions',
    },
  })
  return result.isConfirmed
}

export async function confirmOrderDecision(status, title) {
  const approving = status === 'approved'
  const result = await baseSwal.fire({
    icon: approving ? 'question' : 'warning',
    title: approving ? 'Approve this order?' : 'Reject this order?',
    text: approving
      ? `"${title}" will be approved and Chat with Bhram will unlock for this user.`
      : `"${title}" will be marked as rejected and the user will be notified.`,
    showCancelButton: true,
    confirmButtonText: approving ? 'Yes, approve' : 'Yes, reject',
    cancelButtonText: 'Cancel',
    customClass: {
      popup: 'bhram-swal-popup',
      title: 'bhram-swal-title',
      htmlContainer: 'bhram-swal-text',
      confirmButton: approving ? 'bhram-swal-confirm' : 'bhram-swal-danger',
      cancelButton: 'bhram-swal-cancel',
      actions: 'bhram-swal-actions',
    },
  })
  return result.isConfirmed
}

