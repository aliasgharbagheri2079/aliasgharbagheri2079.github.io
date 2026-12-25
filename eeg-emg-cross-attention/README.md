# EEG and sEMG cross-attention

Explore how an EEG query weights muscle tokens. Each stream contains 32 synthetic tokens with 64 features. Identity projections and a random readout isolate the attention step. The four scores demonstrate the interface only.

Educational example prepared with AI assistance for the portfolio. All inputs are synthetic. This illustration is separate from the experimental software, recordings and trained models. Its outputs have no clinical meaning.

## Processing steps

~~~text
EEG -> self-attention -> queries      ─┐
sEMG -> self-attention -> keys, values ┴─> attention -> readout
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
Fused token shape (32, 64)
Four example scores [0.1394, 0.7636, 0.0442, 0.0528]
~~~

## Related work

A. Bagheri Tirtashi and M. Jahed, “Robust EEG–sEMG Fusion for Hand Gesture Recognition Using Cross-Attention,” ICBME 2026, accepted.

[See the studies and limitations](https://aliasgharbagheri.com/projects.html)
