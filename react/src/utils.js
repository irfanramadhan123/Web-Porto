// Pengunjung yang mematikan animasi di perangkatnya
export const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Batasi pemanggilan fungsi menjadi sekali per frame
export function onFrame(callback) {
  let id = 0;
  const queue = () => {
    if (id) return;
    id = requestAnimationFrame(() => {
      id = 0;
      callback();
    });
  };
  queue.cancel = () => {
    cancelAnimationFrame(id);
    id = 0;
  };
  return queue;
}
