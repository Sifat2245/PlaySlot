// Keep the native modal and its focus trap active until the exit finishes.
export async function dismissDialog(
  dialog: HTMLDialogElement | null,
  onDismiss?: () => void,
) {
  if (!dialog?.open || dialog.dataset.closing) return;

  dialog.dataset.closing = "true";
  const animations = dialog.getAnimations();
  await Promise.allSettled(animations.map((animation) => animation.finished));

  delete dialog.dataset.closing;
  if (!dialog.open) return;
  dialog.close();
  onDismiss?.();
}
