---
tags: [intuitively, implementation]
episode_id: INTU-10
---
# L06 · Local AI on a six-gigabyte laptop

[[Intuitively/Episodes/INTU-10|Episode delivery]]

## Website and terminal sources

[llmfit repository](https://github.com/AlexsJones/llmfit) · [v1.1.23 December feature](https://github.com/AlexsJones/llmfit/releases/tag/v1.1.23) · [7B card](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-GGUF) · [files](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-GGUF/tree/main) · [1.5B](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF) · [llama.cpp b13435](https://github.com/ggml-org/llama.cpp/releases/tag/b13435). [Capture URLs](file:///D:/Intuitively/Productions/INTU-10/Evidence/sites.json) · [File hashes and source records](file:///D:/Intuitively/Productions/INTU-10/Evidence/provenance.json) · [Source archive](file:///D:/Intuitively/Productions/INTU-10/Evidence).

Chrome captured actual dark desktop pages at 2880 × 3200. Frame and crop the relevant row with its surrounding context. The standalone README capture is unused. The terminal is the output from local llmfit v1.1.26. [ANSI capture](file:///D:/Intuitively/Productions/INTU-10/Evidence/tui.ansi) and raw command records were typeset as terminal cells. The default Q5_K_M recommendation is kept distinct from the pinned Q4_K_M test. Website fragments and logos are credited editorial excerpts for analysis. Underlying software licenses do not confer general rights to all page content. Model cards list Apache 2.0. No stock footage. Original environment, diagrams, sounds and cover design. [Manrope OFL](file:///D:/Intuitively/Productions/INTU-10/Source/Manrope-OFL.txt).

## The measurement

[Test procedure](file:///D:/Intuitively/Productions/INTU-10/Benchmark/Comparison.md) · [1.5B raw trials](file:///D:/Intuitively/Productions/INTU-10/Benchmark/1.5-warm.json) · [7B raw trials](file:///D:/Intuitively/Productions/INTU-10/Benchmark/7-warm.json) · [Validation](file:///D:/Intuitively/Productions/INTU-10/Source/validate.py) · [Data used by graphics](file:///D:/Intuitively/Productions/INTU-10/Source/results.js). Ryzen 7 5800H, RTX 3060 Laptop 6144 MiB. One local Vulkan slot, 2,048-token context, identical short and expanded prompt, temperature zero, 48-token cap. One warmup per length, three timed trials per length per model. Exclude the separate exploratory setup runs. Preserve the initial 33.15 s outlier in the exploratory log. No network model API. Local test servers stopped.

| Qwen2.5 Instruct Q4_K_M | llmfit GPU estimate | Short decode | Long decode | First text, 45 → 1,388 tokens | Whole GPU sampled peak |
|---|---:|---:|---:|---:|---:|
| 1.5B | 142.4 tok/s | 177.8 tok/s | 169.6 tok/s | 20 → 217 ms | 1,515 MiB |
| 7B | 33.2 tok/s | 51.2 tok/s | 50.3 tok/s | 65 → 752 ms | 4,903 MiB |

The rates and delays are warm medians. Time to first text includes the local client. Peaks include the desktop and other processes. llmfit detected CUDA and used an estimated GPU path. llama.cpp ran Vulkan. Treat the comparison as a planning check. Both models returned the correct conversion and lookup. The even-square sum was 20. The smaller model answered 10 and the larger answered 20. One code example cannot establish an accuracy ranking.
