export function shower(room) {
  return (on) => room.ownerDocument.body.classList.toggle('drizzle', on);
}
