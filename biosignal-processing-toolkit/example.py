"""Signal synchronization and feature extraction. Educational example prepared with AI assistance for the portfolio. All inputs are synthetic. This illustration is separate from the experimental software, recordings and trained models. Its outputs have no clinical meaning."""
import numpy as np


def bandpass(y, fs, low, high):
    f = np.fft.rfftfreq(len(y), 1/fs)
    return np.fft.irfft(np.fft.rfft(y) * ((f >= low) & (f <= high)), n=len(y))


def trace(y):
    palette = " .:-=+*#%@"
    return "".join(palette[k] for k in np.rint(9*(y-y.min()) / np.ptp(y)).astype(int))


eeg_t = np.arange(1024) / 512
emg_t = np.arange(4000) / 2000 + .016
event_delay = .016
brain = np.sin(2*np.pi*10*eeg_t) + .25*np.sin(2*np.pi*50*eeg_t)
forearm = np.sin(2*np.pi*85*(emg_t-event_delay))
clean = bandpass(brain, 512, .5, 30)
muscle = bandpass(forearm, 2000, 10, 250)
aligned = np.interp(eeg_t, emg_t-event_delay, muscle)
assert len(clean) == len(aligned) == 1024
assert np.allclose(clean, np.sin(2*np.pi*10*eeg_t))
assert np.max(abs(aligned - np.sin(2*np.pi*85*eeg_t))) < .01
for name, y in [("EEG", clean), ("sEMG", aligned)]:
    print(name, trace(y[:64]))
    print("RMS", round(float(np.sqrt(np.mean(y**2))), 4))
