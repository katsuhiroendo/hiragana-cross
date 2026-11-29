let context;
const tunes = {
  tile: [[510, 0, .08]],
  erase: [[315, 0, .09]],
  word: [[523, 0, .15], [659, .07, .17], [784, .14, .2]],
  cracker: [[523, .30, .22], [659, .40, .23], [784, .50, .27], [1047, .62, .39]],
  kusudama: [[659, .35, .26], [880, .48, .29], [1047, .62, .40]],
  applause: [[523, .35, .30], [784, .49, .31], [1047, .63, .45]]
};

export function effect(name, volume) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext || volume <= 0) return;
  context ??= new AudioContext();
  if (context.state === 'suspended') void context.resume().catch(() => {});
  const now = context.currentTime;
  if (name === 'cracker') burst(now + .34, .18, .24 * volume);
  if (name === 'applause') {
    for (let i = 0; i < 19; i++) {
      burst(now + .33 + i * .061 + Math.random() * .03, .10, (.055 + Math.random() * .06) * volume);
    }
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
