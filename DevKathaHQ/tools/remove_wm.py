import cv2
import numpy as np
import os
import sys
from pathlib import Path

# ================== WATERMARK SETTINGS ==================
WATERMARK_W = 75
WATERMARK_H = 70
MARGIN_RIGHT = 75
MARGIN_BOTTOM = 70
# ========================================================

def remove_watermark(img):
    h, w = img.shape[:2]
    
    x = w - MARGIN_RIGHT - WATERMARK_W
    y = h - MARGIN_BOTTOM - WATERMARK_H
    
    mask = np.zeros((h, w), np.uint8)
    mask[y:y+WATERMARK_H, x:x+WATERMARK_W] = 255
    
    result = cv2.inpaint(img, mask, inpaintRadius=5, flags=cv2.INPAINT_TELEA)
    return result

def main():
    if len(sys.argv) < 2:
        print("Usage: python remove_wm.py \"path\\to\\thumbnails\\folder\"")
        sys.exit(1)
    
    INPUT_DIR = sys.argv[1]
    
    if not os.path.isdir(INPUT_DIR):
        print(f"Error: Directory not found → {INPUT_DIR}")
        sys.exit(1)
    
    # Create 'clean' folder inside the input directory
    OUTPUT_DIR = os.path.join(INPUT_DIR, "clean")
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    valid_ext = {'.jpg', '.jpeg', '.png', '.webp', '.bmp'}
    files = [f for f in os.listdir(INPUT_DIR) 
             if Path(f).suffix.lower() in valid_ext 
             and not f.startswith('clean_')]   # skip already cleaned files
    
    print(f"Found {len(files)} images")
    print(f"Saving cleaned images to: {OUTPUT_DIR}\n")
    
    success = 0
    for i, filename in enumerate(files, 1):
        input_path = os.path.join(INPUT_DIR, filename)
        output_path = os.path.join(OUTPUT_DIR, filename)   # same name
        
        img = cv2.imread(input_path)
        if img is None:
            print(f"[{i}/{len(files)}] Failed to read: {filename}")
            continue
            
        cleaned = remove_watermark(img)
        cv2.imwrite(output_path, cleaned)
        print(f"[{i}/{len(files)}] {filename} → clean/{filename}")
        success += 1
    
    print(f"\nFinished. {success}/{len(files)} images cleaned.")
    print(f"Check the folder: {OUTPUT_DIR}")

if __name__ == "__main__":
    main()