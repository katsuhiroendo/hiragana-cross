let context;
const tunes = {
  tile: [[510, 0, .08]],
  mistake: [[220, 0, .11], [165, .06, .13]],
  erase: [[315, 0, .09]],
  word: [[523, 0, .15], [659, .07, .17], [784, .14, .2]],
  dragon: [[98, 0, .57], [147, .14, .5], [196, .29, .58], [294, .55, .44],
    [392, .72, .50], [587, .87, .65], [784, 1.13, .64]]
};

export function effect(name, volume) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext || volume <= 0) return;
  context ??= new AudioContext();
  if (context.state === 'suspended') void context.resume().catch(() => {});
  const now = context.currentTime;
  if (name === 'dragon') {
    burst(now + .12, .38, .24 * volume);
    burst(now + .63, .30, .21 * volume);
    burst(now + 1.13, .23, .17 * volume);
  }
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

function burst(start, length, volume) {
  const buffer = context.createBuffer(1, Math.round(context.sampleRate * length), context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const noise = context.createBufferSource();
  const band = context.createBiquadFilter();
  const envelope = context.createGain();
  noise.buffer = buffer;
  band.type = 'bandpass';
  band.frequency.value = 1300;
  band.Q.value = .65;
  envelope.gain.setValueAtTime(.0001, start);
  envelope.gain.exponentialRampToValueAtTime(volume + .0001, start + .006);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + length);
  noise.connect(band).connect(envelope).connect(context.destination);
  noise.start(start);
}
