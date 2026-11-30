
from PIL import Image

source = "public/images/image.jpg"

# Open image with RGBA color mode
image = Image.open(source).convert("RGBA")

# Center crop to square
width, height = image.size
size = min(width, height)

left = (width - size) // 2
top = (height - size) // 2

image = image.crop((left, top, left + size, top + size))

# Save ICO with RGBA format
image.save(
    "src/app/favicon.ico",
    format="ICO",
    sizes=[
        (16, 16),
        (32, 32),
        (48, 48),
        (64, 64),
        (128, 128),
        (256, 256),
    ],
)

print("Favicon created successfully!")
