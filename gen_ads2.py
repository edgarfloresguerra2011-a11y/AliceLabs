import requests, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

OLLAMA = "http://localhost:11434"
MODEL = "llama3.2:1b"

def ask(prompt, timeout=200):
    r = requests.post(f"{OLLAMA}/api/generate",
        json={"model": MODEL, "prompt": prompt, "stream": False}, timeout=timeout)
    return r.json().get("response","").strip()

# Refinar copies con mas contexto
prompt = """Eres copywriter experto en Facebook Ads para ecommerce latino en USA.
Escribe exactamente 5 anuncios para DROPES.SHOP y 5 para EQUASTORE.COM.

DROPES.SHOP = tienda dropshipping general, envios desde USA en 3-7 dias, precios bajos.
EQUASTORE.COM = tienda tech, gadgets, cables, auriculares, smartwatches desde USA.

Formato ESTRICTO para cada uno:
TITULO: [maximo 40 caracteres, impactante]
TEXTO: [maximo 90 caracteres, beneficio claro]
CTA: [Comprar Ahora / Ver Ofertas / Descubrir / etc]

Escribe en espanol. Directo, sin explicaciones. Solo los anuncios."""

print("Generando con Ollama llama3.2:1b...")
result = ask(prompt, timeout=240)
print(result)

# Ahora generar HTML con los ads
html_prompt = f"""Genera codigo HTML completo para una pagina de anuncios de las tiendas dropes.shop y equastore.com.
La pagina debe tener:
- Header con logos de ambas tiendas
- Seccion de anuncios para dropes.shop (fondo blanco, cards coloridas)
- Seccion de anuncios para equastore.com (fondo gris claro, cards tech style)
- Botones de contacto: WhatsApp +593958917053
- Footer con AliceLabs LLC

Usa CSS inline, colores vibrantes, mobile-first.
Solo el codigo HTML, nada mas."""

print("\n\nGenerando HTML con Ollama...")
html = ask(html_prompt, timeout=240)

with open(r"D:\AliceLabs\ads_page.html", "w", encoding="utf-8") as f:
    f.write(html)
print("HTML guardado en D:\\AliceLabs\\ads_page.html")
print("Longitud:", len(html), "chars")
