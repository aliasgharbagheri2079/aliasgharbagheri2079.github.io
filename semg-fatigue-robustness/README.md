# Simulated sEMG degradation

Compare attenuation plus noise with spectral tilt. The noise scale is illustrative. A nearest-centroid classifier uses per-channel RMS features on held-out synthetic trials. It is a toy baseline, independent of the neural networks in the study.

Educational example prepared with AI assistance for the portfolio. All inputs are synthetic. This illustration is separate from the experimental software, recordings and trained models. Its outputs have no clinical meaning.

## Processing steps

~~~text
Synthetic trials -> train on three -> perturb fourth -> RMS -> predicted labels
~~~

## Quick start

Use Python 3.10 or newer. In this directory, run

~~~sh
python -m pip install -r requirements.txt
python example.py
~~~

Alternatively open example.ipynb in Jupyter with NumPy installed and run the cells. The notebook contains the full script. Each run checks the calculation using assertions.

## Expected output

~~~text
Clean 1.0
Amplitude reduction 0.1 1.0
Amplitude reduction 0.2 1.0
Amplitude reduction 0.5 0.725
Amplitude reduction 0.8 0.25
Cutoff in Hz 220 1.0
Cutoff in Hz 170 1.0
Cutoff in Hz 120 1.0
Cutoff in Hz 70 1.0
~~~

## Related work

A. Bagheri Tirtashi and M. Jahed, “Fatigue-Resistant s-EMG Hand Gesture Recognition with Lightweight Recurrent–Attention Networks,” ICEE 2026. [DOI](https://doi.org/10.1109/ICEE70628.2026.11710601).

[See the studies and limitations](https://aliasgharbagheri.com/projects.html)
