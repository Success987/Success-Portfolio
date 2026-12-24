from PIL import Image

image = Image.open("images/social-preview.png")
image = image.convert("RGB")
image = image.resize((1200, 630), Image.Resampling.LANCZOS)

image.save(
    "images/social-preview.jpg",
    "JPEG",
    quality=85,
    optimize=True
)

print("Image resized successfully!")