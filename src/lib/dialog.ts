/** <dialog> helpers with a fallback for environments that lack the modal API (old browsers, jsdom). */
export function showDialog(d: HTMLDialogElement) {
  if (d.open) return;
  if (typeof d.showModal === 'function') d.showModal();
  else d.setAttribute('open', '');
}

export function closeDialog(d: HTMLDialogElement | null | undefined) {
  if (!d || !d.open) return;
  if (typeof d.close === 'function') d.close();
  else {
    d.removeAttribute('open');
    d.dispatchEvent(new Event('close'));
  }
}
