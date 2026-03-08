from PIL import Image
import sys

def convert_img_to_pdf(img_path, pdf_path):
    try:
        image = Image.open(img_path)
        if image.mode == 'RGBA':
            image = image.convert('RGB')
        image.save(pdf_path, "PDF", resolution=100.0)
        print(f"Successfully converted {img_path} to {pdf_path}")
    except Exception as e:
        print(f"Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python script.py <img_path> <pdf_path>")
        sys.exit(1)
    convert_img_to_pdf(sys.argv[1], sys.argv[2])
