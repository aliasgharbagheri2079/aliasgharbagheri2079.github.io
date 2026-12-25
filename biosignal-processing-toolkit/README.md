# Signal synchronization and feature extraction

Use event markers to align two simulated recording clocks. An ideal FFT bandpass removes out-of-band components before interpolation. This short offline exercise uses periodic signals and a text plot. Practical recordings require care at the edges and validated resampling filters.

Educational example prepared with AI assistance for the portfolio. All inputs are synthetic. This illustration is separate from the experimental software, recordings and trained models. Its outputs have no clinical meaning.

## Processing steps

~~~text
Two sample clocks -> bandpass -> marker alignment -> resampling -> RMS and text plot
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
EEG =+**##%%%@@@@@@@@%%%##**++==--::...        ...::--==++*###%%%@@@
RMS 0.7071
sEMG =@@+  =%@+. =%@+. =%@+. =%@+. =%@+. =%@+. =%@+. =%@+. -%@*. -%@*
RMS 0.7029
~~~

## Related work

A. Bagheri Tirtashi and M. Jahed, “Robust EEG–sEMG Fusion for Hand Gesture Recognition Using Cross-Attention,” ICBME 2026, accepted.

A. Bagheri Tirtashi and M. Jahed, “Fatigue-Resistant s-EMG Hand Gesture Recognition with Lightweight Recurrent–Attention Networks,” ICEE 2026. [DOI](https://doi.org/10.1109/ICEE70628.2026.11710601).

[See the studies and limitations](https://aliasgharbagheri.com/projects.html)
