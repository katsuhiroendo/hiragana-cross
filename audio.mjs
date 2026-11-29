let context;
const tunes = {
  tile: [[510, 0, .08]],
  retry: [[98, 0, .21], [73, .1, .28], [235, .34, .32], [185, .53, .34], [147, .72, .41], [110, .93, .32]],
  erase: [[315, 0, .09]],
  word: [[523, 0, .15], [659, .07, .17], [784, .14, .2]],
  sparkle: [
    [523.25, 0, .44], [783.99, .07, .34], [1046.50, .14, .36],
    [1318.51, .23, .35], [1567.98, .32, .40], [2093, .43, .58],
    [1567.98, .63, .42], [2637.02, .74, .55]
  ]
};

export function effect(name, volume) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext || volume <= 0) return;
  context ??= new AudioContext();
  if (context.state === 'suspended') void context.resume().catch(() => {});
  const now = context.currentTime;
  for (const [pitch, offset, length] of tunes[name]) {
    const tone = context.createOscillator();
    const envelope = context.createGain();
    const start = now + offset;
    tone.frequency.value = pitch;
    envelope.gain.setValueAtTime(.0001, start);
    envelope.gain.exponentialRampToValueAtTime(.09 * volume + .0001, start + .012);
    envelope.gain.exponentialRampToValueAtTime(.0001, start + length);
    tone.connect(envelope).connect(context.destination);
    tone.start(start);
    tone.stop(start + length);
  }
}
