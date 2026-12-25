"""EEG and sEMG cross-attention. Educational example prepared with AI assistance for the portfolio. All inputs are synthetic. This illustration is separate from the experimental software, recordings and trained models. Its outputs have no clinical meaning."""
import numpy as np


def softmax(scores):
    ex = np.exp(scores - scores.max(axis=-1, keepdims=True))
    return ex / ex.sum(axis=-1, keepdims=True)


def attention(q, k, v):
    weights = softmax(q @ k.T / np.sqrt(q.shape[-1]))
    return weights @ v, weights


rng = np.random.default_rng(18)
brain, muscle = rng.normal(size=(2, 32, 64))
queries, _ = attention(brain, brain, brain)
memory, _ = attention(muscle, muscle, muscle)
fused, weights = attention(queries, memory, memory)
readout = rng.normal(size=(64, 4))
probabilities = softmax(fused.mean(axis=0) @ readout)
assert fused.shape == (32, 64)
assert np.allclose(weights.sum(axis=1), 1)
assert np.isclose(probabilities.sum(), 1)
assert np.allclose(attention(np.zeros_like(queries), memory, memory)[0],
                   memory.mean(axis=0))
print("Fused token shape", fused.shape)
print("Four example scores", probabilities.round(4).tolist())
