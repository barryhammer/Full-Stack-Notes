def chunk_words(text, size=100, overlap=20):
    """Return overlapping word chunks without repeating the terminal chunk."""
    if not 0 <= overlap < size:
        raise ValueError("Require 0 <= overlap < size")
    words = text.split()
    chunks = []
    for start in range(0, len(words), size - overlap):
        end = min(start + size, len(words))
        chunks.append(" ".join(words[start:end]))
        if end == len(words):
            break
    return chunks

def format_context(passages):
    return "\n\n".join(f"[P{number}] {text}" for number, text in passages)
