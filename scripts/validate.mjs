export function validate(data) {
  if (!data || !Number.isInteger(data.fps) || data.fps <= 0 || !Number.isInteger(data.durationInFrames) || data.durationInFrames <= 0 || typeof data.audio !== 'string' || !data.audio || !Array.isArray(data.shots) || !data.shots.length) throw new Error('Invalid project timing or audio.');
  let cursor = 0;
  const ids = new Set();
  for (const shot of data.shots) {
    if (!shot || typeof shot.id !== 'string' || !shot.id || ids.has(shot.id) || !Number.isInteger(shot.start) || !Number.isInteger(shot.end) || shot.start !== cursor || shot.end <= shot.start || typeof shot.title !== 'string' || typeof shot.image !== 'string' || !shot.image || typeof shot.background !== 'string') throw new Error('Shots need unique IDs, local images, titles, and contiguous positive frame ranges.');
    ids.add(shot.id); cursor = shot.end;
  }
  if (cursor !== data.durationInFrames) throw new Error('Shots must cover the full duration.');
}
