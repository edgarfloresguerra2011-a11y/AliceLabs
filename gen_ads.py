import requests, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

OLLAMA = "http://localhost:11434"
MODEL = "llama3.2:1b"

def ask(prompt, timeout=180):
    r = requests.post(f"{OLLAMA}/api/generate",
        json={"model": MODEL, "prompt": prompt, "stream": False}, timeout=timeout)
    return r.json().get("response","").strip()

prompt_dropes = """Eres experto en marketing digital para ecommerce.
Genera 5 copies de anuncios Facebook/Instagram para dropes.shop.
Tienda dropshipping general, productos variados desde USA, precios bajos.
Audiencia: compradores latinos en USA buscando productos economicos.
Para cada anuncio escribe: Titulo | Descripcion | CTA
Sin emojis. Numerados del 1 al 5. Solo en espanol."""

prompt_equastore = """Eres experto en marketing digital para ecommerce.
Genera 5 copies de anuncios Facebook/Instagram para equastore.com.
Tienda de gadgets, electronica, cables, auriculares, smartwatches desde USA.
Audiencia: latinos en USA buscando tech a buen precio.
Para cada anuncio escribe: Titulo | Descripcion | CTA
Sin emojis. Numerados del 1 al 5. Solo en espanol."""

print("=== ADS DROPES.SHOP (via Ollama) ===")
r1 = ask(prompt_dropes)
print(r1)

print("\n=== ADS EQUASTORE.COM (via Ollama) ===")
r2 = ask(prompt_equastore)
print(r2)

with open(r"D:\AliceLabs\ads_ollama.txt", "w", encoding="utf-8") as f:
    f.write("=== ADS DROPES.SHOP ===\n\n" + r1)
    f.write("\n\n=== ADS EQUASTORE.COM ===\n\n" + r2)
print("\nGuardado en D:\\AliceLabs\\ads_ollama.txt")
