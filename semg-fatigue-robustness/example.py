"""Simulated sEMG degradation. Educational example prepared with AI assistance for the portfolio. All inputs are synthetic. This illustration is separate from the experimental software, recordings and trained models. Its outputs have no clinical meaning."""
import numpy as np


def rms(x):
    return np.sqrt((x ** 2).mean(axis=-1))


def tilt(x, cutoff, fs=2000):
    freq = np.fft.rfftfreq(x.shape[-1], 1 / fs)
    gain = 1 / (1 + (freq / cutoff) ** 2)
    return np.fft.irfft(np.fft.rfft(x) * gain, n=x.shape[-1])


rng = np.random.default_rng(32)
labels = np.repeat(np.arange(4), 10)
levels = rng.uniform(.25, 1, (4, 6, 1))[labels]
t = np.arange(500) / 2000
wave = np.sin(2*np.pi*55*t) + .6*np.sin(2*np.pi*180*t)
trials = abs(levels * wave + .13 * rng.normal(size=(4, 40, 6, 500)))
train = rms(trials[:3])
centroids = np.array([train[:, labels == c].mean(axis=(0, 1)) for c in range(4)])


def evaluate(x):
    distances = np.linalg.norm(rms(x)[:, None, :] - centroids, axis=-1)
    return (distances.argmin(axis=1) == labels).mean()


test = trials[-1]
print("Clean", evaluate(test))
for drop in [.1, .2, .5, .8]:
    changed = (1 - drop)*test + rng.normal(0, drop*.15, test.shape)
    print("Amplitude reduction", drop, evaluate(changed))
for hz in [220, 170, 120, 70]:
    changed = tilt(test, hz)
    assert changed.shape == test.shape
    assert np.all(rms(changed) <= rms(test) + 1e-12)
    print("Cutoff in Hz", hz, evaluate(changed))
assert np.allclose(tilt(np.ones(500), 70), 1)
