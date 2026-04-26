import re

path = r"D:\AliceLabs\pitch\index.html"
with open(path, encoding='utf-8') as f:
    c = f.read()

# Agregar link de contacto al nav
c = c.replace(
    '<a href="#inversion">Inversión</a>\n  </div>',
    '<a href="#inversion">Inversión</a><a href="#contacto">Contacto</a>\n  </div>'
)

# Corregir el número total de slides en todos los slides (xx / 08 -> xx / 09)
c = c.replace('08 / 08', '08 / 09')

with open(path, 'w', encoding='utf-8') as f:
    f.write(c)
print("OK")
